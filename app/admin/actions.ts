"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  attemptLogin,
  changePassword,
  clearSessionCookie,
  createAdmin,
  getSession,
  isSetupAvailable,
  requireAdmin,
  verifyCsrf,
} from "@/lib/auth";
import {
  getSectionState,
  publishSection,
  restoreRevision,
  saveDraft,
  seedIfEmpty,
  storeFile,
} from "@/lib/admin-data";
import { SECTION_NAMES, type Profile, type ProjectItem, type SectionName } from "@/lib/content";

export type ActionState = { ok?: boolean; error?: string; message?: string };

const MAX_CV_BYTES = 2 * 1024 * 1024;
const MAX_IMAGE_BYTES = 1 * 1024 * 1024;
const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];

function str(formData: FormData, name: string): string {
  const v = formData.get(name);
  return typeof v === "string" ? v : "";
}

async function guard(formData: FormData): Promise<string | null> {
  const session = await requireAdmin();
  if (!(await verifyCsrf(formData, session))) return "Session check failed. Reload the page and try again.";
  return null;
}

function parseSection(formData: FormData): { section: SectionName; value: unknown } | { error: string } {
  const section = str(formData, "section");
  if (!(SECTION_NAMES as readonly string[]).includes(section)) return { error: "Unknown section." };
  try {
    return { section: section as SectionName, value: JSON.parse(str(formData, "json")) };
  } catch {
    return { error: "Form data could not be read. Reload and try again." };
  }
}

function revalidateSite() {
  revalidatePath("/", "layout");
}

// ------------------------------------------------------------------
// Auth
// ------------------------------------------------------------------

export async function setupAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await isSetupAvailable())) return { error: "Setup is not available." };
  const email = str(formData, "email").trim();
  const password = str(formData, "password");
  const confirm = str(formData, "confirm");
  const setupCode = str(formData, "setupCode").trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Enter a valid email address." };
  if (password.length < 12) return { error: "Password must be at least 12 characters." };
  if (password !== confirm) return { error: "Passwords do not match." };
  const error = await createAdmin(email, password, setupCode);
  if (error) return { error };
  await seedIfEmpty();
  redirect("/admin/login?setup=done");
}

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const error = await attemptLogin(str(formData, "email"), str(formData, "password"));
  if (error) return { error };
  redirect("/admin");
}

export async function logoutAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (session && (await verifyCsrf(formData, session))) await clearSessionCookie();
  redirect("/admin/login");
}

// ------------------------------------------------------------------
// Content
// ------------------------------------------------------------------

export async function saveDraftAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const parsed = parseSection(formData);
  if ("error" in parsed) return { error: parsed.error };
  const error = await saveDraft(parsed.section, parsed.value);
  if (error) return { error };
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Draft saved. Visitors still see the published version — use Preview, then Publish." };
}

export async function publishAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const parsed = parseSection(formData);
  if ("error" in parsed) return { error: parsed.error };
  const saveError = await saveDraft(parsed.section, parsed.value);
  if (saveError) return { error: saveError };
  const error = await publishSection(parsed.section);
  if (error) return { error };
  revalidateSite();
  return { ok: true, message: "Published. The live site and assistant now use this version." };
}

/** Publish every section's current draft (dashboard button). */
export async function publishAllAction(formData: FormData): Promise<void> {
  const denied = await guard(formData);
  if (denied) redirect("/admin?error=session");
  for (const section of SECTION_NAMES) await publishSection(section);
  revalidateSite();
  redirect("/admin?published=all");
}

export async function restoreRevisionAction(formData: FormData): Promise<void> {
  const denied = await guard(formData);
  if (denied) redirect("/admin/settings?error=session");
  const id = Number(str(formData, "revisionId"));
  const error = Number.isInteger(id) ? await restoreRevision(id) : "Invalid revision.";
  revalidateSite();
  redirect(error ? `/admin/settings?error=${encodeURIComponent(error)}` : "/admin/settings?restored=1");
}

// ------------------------------------------------------------------
// Uploads
// ------------------------------------------------------------------

export async function uploadCvAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const file = formData.get("cv");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a PDF file first." };
  if (file.size > MAX_CV_BYTES) return { error: "CV must be 2 MB or smaller." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const magic = String.fromCharCode(...bytes.slice(0, 5));
  if (magic !== "%PDF-") return { error: "That file is not a PDF." };
  const id = await storeFile("cv", file.name || "cv.pdf", "application/pdf", bytes);
  const state = await getSectionState("profile");
  const profile = { ...(state.draft as Profile), cvFileId: id };
  const saveError = await saveDraft("profile", profile);
  if (saveError) return { error: saveError };
  const publishError = await publishSection("profile");
  if (publishError) return { error: publishError };
  revalidateSite();
  return { ok: true, message: "CV uploaded and published. Download CV now serves the new file." };
}

export async function uploadProjectImageAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const slug = str(formData, "slug");
  const alt = str(formData, "alt").trim();
  const file = formData.get("image");
  if (!alt) return { error: "Alt text is required for project images." };
  if (!(file instanceof File) || file.size === 0) return { error: "Choose an image file first." };
  if (file.size > MAX_IMAGE_BYTES) return { error: "Image must be 1 MB or smaller." };
  if (!IMAGE_TYPES.includes(file.type)) return { error: "Use a PNG, JPEG, WebP, or GIF image." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const id = await storeFile("image", file.name || "image", file.type, bytes);
  const state = await getSectionState("projects");
  const projects = (state.draft as ProjectItem[]).map((p) =>
    p.slug === slug ? { ...p, image: `/files/${id}`, imageAlt: alt } : p
  );
  if (!projects.some((p) => p.slug === slug)) return { error: "Project not found." };
  const error = await saveDraft("projects", projects);
  if (error) return { error };
  return { ok: true, message: "Image uploaded into the projects draft. Preview, then Publish from the Projects page." };
}

// ------------------------------------------------------------------
// Settings
// ------------------------------------------------------------------

export async function changePasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const next = str(formData, "next");
  if (next.length < 12) return { error: "New password must be at least 12 characters." };
  if (next !== str(formData, "confirm")) return { error: "New passwords do not match." };
  const error = await changePassword(str(formData, "current"), next);
  if (error) return { error };
  return { ok: true, message: "Password changed. Other sessions have been signed out." };
}
