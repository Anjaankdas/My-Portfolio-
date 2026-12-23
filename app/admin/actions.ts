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
import {
  SECTION_NAMES,
  type Achievement,
  type Certification,
  type Profile,
  type ProjectItem,
  type SectionName,
} from "@/lib/content";
import { deleteContactMessage, setMessageRead } from "@/lib/contact-messages";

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

/**
 * The profile editor form does not manage uploaded-file ids (CV/photo are
 * handled by their own upload actions), and its client state can be stale
 * after an upload. Always keep the ids currently in the draft.
 */
async function preserveProfileFileIds(section: SectionName, value: unknown): Promise<unknown> {
  if (typeof value !== "object" || value === null) return value;
  if (section === "profile") {
    const state = await getSectionState("profile");
    const current = state.draft as Profile;
    return { ...(value as Profile), cvFileId: current.cvFileId, photoFileId: current.photoFileId ?? null };
  }
  // Certificate uploads are managed by their own action; the editors'
  // client state can be stale after an upload, so keep draft file ids.
  if ((section === "achievements" || section === "certifications") && Array.isArray(value)) {
    const state = await getSectionState(section);
    const current = state.draft as (Achievement | Certification)[];
    const fileIds = new Map(current.map((item) => [item.slug, item.certificateFileId ?? null]));
    return (value as (Achievement | Certification)[]).map((item) =>
      fileIds.has(item.slug) ? { ...item, certificateFileId: fileIds.get(item.slug) } : item
    );
  }
  return value;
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
  const error = await saveDraft(parsed.section, await preserveProfileFileIds(parsed.section, parsed.value));
  if (error) return { error };
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Draft saved. Visitors still see the published version — use Preview, then Publish." };
}

export async function publishAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const parsed = parseSection(formData);
  if ("error" in parsed) return { error: parsed.error };
  const saveError = await saveDraft(parsed.section, await preserveProfileFileIds(parsed.section, parsed.value));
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

const PHOTO_TYPES: Record<string, (b: Uint8Array) => boolean> = {
  "image/png": (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47,
  "image/jpeg": (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  "image/webp": (b) =>
    String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP",
};

/** Upload profile photo into the profile DRAFT; Publish makes it live. */
export async function uploadProfilePhotoAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const file = formData.get("photo");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose an image file first." };
  if (file.size > MAX_IMAGE_BYTES) return { error: "Photo must be 1 MB or smaller." };
  const check = PHOTO_TYPES[file.type];
  if (!check) return { error: "Use a PNG, JPEG, or WebP image." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!check(bytes)) return { error: "That file does not look like a valid image of its type." };
  const id = await storeFile("profile-photo", file.name || "profile-photo", file.type, bytes);
  const state = await getSectionState("profile");
  const profile = { ...(state.draft as Profile), photoFileId: id };
  const error = await saveDraft("profile", profile);
  if (error) return { error };
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Photo uploaded to the profile draft. Preview, then Publish to make it live." };
}

/** Remove uploaded photo from the profile DRAFT (reverts to static photo on publish). */
export async function removeProfilePhotoAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const state = await getSectionState("profile");
  const profile = { ...(state.draft as Profile), photoFileId: null };
  const error = await saveDraft("profile", profile);
  if (error) return { error };
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Uploaded photo removed from the draft. Publish to revert to the static photo." };
}

const CERTIFICATE_TYPES: Record<string, (b: Uint8Array) => boolean> = {
  "application/pdf": (b) => String.fromCharCode(...b.slice(0, 5)) === "%PDF-",
  ...PHOTO_TYPES,
};

type CertificateSection = "achievements" | "certifications";

function parseCertificateTarget(formData: FormData): { section: CertificateSection; slug: string } | null {
  const [section, slug] = str(formData, "target").split(":");
  if ((section !== "achievements" && section !== "certifications") || !slug) return null;
  return { section, slug };
}

async function setCertificateFileId(
  section: CertificateSection,
  slug: string,
  fileId: string | null
): Promise<string | null> {
  const state = await getSectionState(section);
  const items = state.draft as (Achievement | Certification)[];
  if (!items.some((item) => item.slug === slug)) return "Item not found. Reload the page and try again.";
  return saveDraft(
    section,
    items.map((item) => (item.slug === slug ? { ...item, certificateFileId: fileId } : item))
  );
}

/** Upload a certificate file (PDF/image) into the item's DRAFT; Publish makes it live. */
export async function uploadCertificateAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const target = parseCertificateTarget(formData);
  if (!target) return { error: "Choose which achievement or certification this certificate belongs to." };
  const file = formData.get("certificate");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a certificate file first." };
  if (file.size > MAX_CV_BYTES) return { error: "Certificate must be 2 MB or smaller." };
  const check = CERTIFICATE_TYPES[file.type];
  if (!check) return { error: "Use a PDF, PNG, JPEG, or WebP file." };
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!check(bytes)) return { error: "That file does not look like a valid file of its type." };
  const id = await storeFile("certificate", file.name || "certificate", file.type, bytes);
  const error = await setCertificateFileId(target.section, target.slug, id);
  if (error) return { error };
  revalidatePath("/admin", "layout");
  return {
    ok: true,
    message: "Certificate uploaded to the draft. Preview, then Publish that section to make the View certificate link live.",
  };
}

/** Remove an uploaded certificate from the item's DRAFT. */
export async function removeCertificateAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const denied = await guard(formData);
  if (denied) return { error: denied };
  const target = parseCertificateTarget(formData);
  if (!target) return { error: "Choose which certificate to remove." };
  const error = await setCertificateFileId(target.section, target.slug, null);
  if (error) return { error };
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Certificate removed from the draft. Publish that section to update the live site." };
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

// ------------------------------------------------------------------
// Contact inbox
// ------------------------------------------------------------------

export async function toggleMessageReadAction(formData: FormData): Promise<void> {
  const denied = await guard(formData);
  if (denied) redirect("/admin/messages?error=session");
  const id = Number(str(formData, "messageId"));
  const ok = Number.isInteger(id) && (await setMessageRead(id, str(formData, "read") === "1"));
  revalidatePath("/admin", "layout");
  redirect(ok ? "/admin/messages" : "/admin/messages?error=update");
}

export async function deleteMessageAction(formData: FormData): Promise<void> {
  const denied = await guard(formData);
  if (denied) redirect("/admin/messages?error=session");
  const id = Number(str(formData, "messageId"));
  const ok = Number.isInteger(id) && (await deleteContactMessage(id));
  revalidatePath("/admin", "layout");
  redirect(ok ? "/admin/messages" : "/admin/messages?error=delete");
}
