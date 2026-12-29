import { z } from "zod";
import { profile as staticProfile, navLinks as staticNavLinks } from "@/data/profile";
import { experience as staticExperience } from "@/data/experience";
import { projects as staticProjects } from "@/data/projects";
import { skills as staticSkills } from "@/data/skills";
import { achievements as staticAchievements, certifications as staticCertifications } from "@/data/achievements";
import { nowItems as staticNowItems, nowUpdated as staticNowUpdated } from "@/data/now";
import { greeting as staticGreeting, suggestions as staticSuggestions, extraInfo as staticExtraInfo } from "@/data/chatbot";

/**
 * Content layer.
 *
 * Published content lives in Cloudflare D1 (edited via /admin) as one
 * JSON document per section. Every section is zod-validated on read;
 * any missing/invalid section — or no D1 binding at all (local build)
 * — falls back to the typed static data in `data/*.ts`, so the public
 * site can never break from a bad edit or a database outage.
 *
 * Page components, metadata, and the chatbot knowledge builder all
 * consume this layer, so the page and the assistant never disagree.
 */

// ------------------------------------------------------------------
// Schemas
// ------------------------------------------------------------------

const slug = z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be kebab-case");

export const profileSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  role: z.string().min(1),
  headline: z.string().min(1),
  specialization: z.string().min(1),
  tagline: z.string().min(1),
  status: z.string().min(1),
  proofStrip: z.array(z.string().min(1)).min(1),
  location: z.string().min(1),
  email: z.string().email(),
  linkedin: z.string().url().or(z.literal("")),
  github: z.string().url().or(z.literal("")),
  behance: z.string().url().or(z.literal("")),
  photo: z.string().min(1),
  cv: z.string().min(1),
  // Set when a CV PDF is uploaded via /admin; cv then resolves to /files/<id>.
  cvFileId: z.string().min(1).optional(),
  // Set when a profile photo is uploaded via /admin; photo then resolves
  // to /files/<id>. Null/absent = static photo path above.
  photoFileId: z.string().min(1).nullable().optional(),
  about: z.array(z.string().min(1)).min(1),
  education: z.object({
    degree: z.string().min(1),
    institution: z.string().min(1),
    year: z.string().min(1),
    result: z.string().min(1),
  }),
  languages: z.array(z.string().min(1)).min(1),
});

export const navLinkSchema = z.object({ href: z.string().min(1), label: z.string().min(1) });

export const experienceSchema = z.object({
  slug,
  sortOrder: z.number().int(),
  visible: z.boolean(),
  role: z.string().min(1),
  company: z.string().min(1),
  period: z.string().min(1),
  type: z.string().min(1),
  current: z.boolean().optional(),
  confidential: z.boolean().optional(),
  points: z.array(z.string().min(1)),
  tags: z.array(z.string().min(1)),
});

export const projectSchema = z.object({
  slug,
  sortOrder: z.number().int(),
  visible: z.boolean(),
  featured: z.boolean().optional(),
  title: z.string().min(1),
  category: z.enum(["Blockchain & AI", "IoT", "Robotics", "AI", "Software"]),
  summary: z.string().min(1),
  problem: z.string().min(1),
  built: z.string().min(1),
  outcome: z.string().min(1).optional(),
  image: z.string().min(1).optional(),
  imageAlt: z.string().min(1).optional(),
  specs: z.array(z.object({ label: z.string().min(1), value: z.string().min(1) })),
  highlights: z.array(z.string().min(1)),
  tags: z.array(z.string().min(1)),
  github: z.string().url().or(z.literal("")).optional(),
  demo: z.string().url().or(z.literal("")).optional(),
  status: z.string().min(1),
});

export const skillGroupSchema = z.object({
  id: z.string().min(1),
  slug,
  sortOrder: z.number().int(),
  visible: z.boolean(),
  title: z.string().min(1),
  items: z.array(z.object({ name: z.string().min(1), learning: z.boolean().optional() })).min(1),
});

export const achievementSchema = z.object({
  // Stable anchor id (CV links point here) — never rename existing ids.
  id: slug.optional(),
  slug,
  sortOrder: z.number().int(),
  visible: z.boolean(),
  title: z.string().min(1),
  category: z.enum(["Competition", "Engineering"]),
  year: z.string().min(1).optional(),
  // Uploaded certificate file (D1 files id); served at /files/<id>.
  certificateFileId: z.string().min(1).nullable().optional(),
});

export const certificationSchema = z.object({
  id: slug.optional(),
  slug,
  sortOrder: z.number().int(),
  visible: z.boolean(),
  title: z.string().min(1),
  issuer: z.string().min(1),
  status: z.enum(["Completed", "Ongoing"]),
  url: z.string().url().or(z.literal("")).optional(),
  // Uploaded certificate file (D1 files id); served at /files/<id>.
  certificateFileId: z.string().min(1).nullable().optional(),
});

export const nowItemSchema = z.object({
  slug,
  title: z.string().min(1),
  detail: z.string().min(1),
  period: z.string().min(1),
  sortOrder: z.number().int(),
  visible: z.boolean(),
});

export const settingsSchema = z.object({
  siteUrl: z.string().url(),
  nowUpdated: z.string().min(1),
  chatbot: z.object({
    greeting: z.string().min(1),
    suggestions: z.array(z.string().min(1)),
    extraInfo: z.string(),
  }),
});

export type Profile = z.infer<typeof profileSchema>;
export type NavLink = z.infer<typeof navLinkSchema>;
export type ExperienceItem = z.infer<typeof experienceSchema>;
export type ProjectItem = z.infer<typeof projectSchema>;
export type SkillGroupItem = z.infer<typeof skillGroupSchema>;
export type Achievement = z.infer<typeof achievementSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type NowItem = z.infer<typeof nowItemSchema>;
export type Settings = z.infer<typeof settingsSchema>;

export type SiteContent = {
  profile: Profile;
  navLinks: NavLink[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroupItem[];
  achievements: Achievement[];
  certifications: Certification[];
  nowItems: NowItem[];
  settings: Settings;
};

// ------------------------------------------------------------------
// Sections (one JSON document each in D1 `content_sections`)
// ------------------------------------------------------------------

export const SECTION_NAMES = [
  "profile",
  "experience",
  "projects",
  "skills",
  "achievements",
  "certifications",
  "now",
  "settings",
] as const;
export type SectionName = (typeof SECTION_NAMES)[number];

export const sectionSchemas: Record<SectionName, z.ZodTypeAny> = {
  profile: profileSchema,
  experience: z.array(experienceSchema),
  projects: z.array(projectSchema),
  skills: z.array(skillGroupSchema),
  achievements: z.array(achievementSchema),
  certifications: z.array(certificationSchema),
  now: z.array(nowItemSchema),
  settings: settingsSchema,
};

export const SITE_URL = "https://anjan-portfolio.anjan-kumar-das.workers.dev";

/**
 * Canonical site URL for SEO (canonical link, sitemap, robots, JSON-LD).
 *
 * Precedence: an explicitly configured NEXT_PUBLIC_SITE_URL build variable
 * wins; otherwise the admin Settings "Site URL" (D1, editable without a
 * redeploy) is used, so connecting a custom domain later only needs that
 * one setting updated + published for every canonical/OG/sitemap URL to
 * follow. Falls back to the workers.dev URL above.
 */
// Previous workers.dev subdomains; a stored setting/env still pointing at
// one of these is stale (those URLs no longer resolve) and must not win
// over the current canonical URL.
const STALE_SITE_HOSTS = new Set([
  "anjan-portfolio.antudas954.workers.dev",
  "anjan-portfolio.anjankumardas.workers.dev",
]);

function safeHostname(value: string): string {
  try {
    return new URL(value).hostname;
  } catch {
    return "";
  }
}

export function resolveSiteUrl(settings?: Settings): string {
  const candidate = process.env.NEXT_PUBLIC_SITE_URL || settings?.siteUrl || SITE_URL;
  try {
    const url = new URL(candidate);
    if (url.protocol !== "https:" && url.protocol !== "http:") return SITE_URL;
    if (STALE_SITE_HOSTS.has(url.hostname)) return SITE_URL;
    return url.origin;
  } catch {
    return SITE_URL;
  }
}

/** Raw static sections (unfiltered) — fallback and first-setup seed. */
export function getStaticSections(): Record<SectionName, unknown> {
  return {
    profile: staticProfile,
    experience: staticExperience,
    projects: staticProjects,
    skills: staticSkills,
    achievements: staticAchievements,
    certifications: staticCertifications,
    now: staticNowItems,
    settings: {
      siteUrl: SITE_URL,
      nowUpdated: staticNowUpdated,
      chatbot: { greeting: staticGreeting, suggestions: staticSuggestions, extraInfo: staticExtraInfo },
    },
  };
}

function visibleSorted<T extends { visible: boolean; sortOrder: number }>(items: T[]): T[] {
  return items.filter((i) => i.visible).sort((a, b) => a.sortOrder - b.sortOrder);
}


// Privacy guard: IELTS exam/prep plans are personal and must never be
// disclosed publicly — not on the page, not by the chatbot. D1 content
// seeded before this rule may still contain them, so filter at assembly
// time regardless of source (static, published, or draft preview).
const PRIVATE_PLAN_RE = /\bielts\b/i;
function mentionsPrivatePlan(...parts: (string | undefined)[]): boolean {
  return parts.some((part) => part !== undefined && PRIVATE_PLAN_RE.test(part));
}
function stripPrivatePlanText(text: string): string {
  return text
    .split("\n")
    .map((line) => {
      if (!PRIVATE_PLAN_RE.test(line)) return line;
      // Drop just the IELTS clause when the rest of the line is public.
      const cleaned = line
        .replace(/\s*,?\s*(?:and\s+)?preparing for (?:the )?IELTS[^.\n]*/i, "")
        .replace(/\s*,?\s*(?:and\s+)?IELTS[^.\n]*/i, "")
        .trim();
      return PRIVATE_PLAN_RE.test(cleaned) ? "" : cleaned;
    })
    .filter((line) => line.replace(/^[-*•\s]+$/, "").trim().length > 0)
    .join("\n");
}

function assemble(sections: Record<SectionName, unknown>): SiteContent {
  const statik = getStaticSections();
  const parse = <T,>(name: SectionName): T => {
    const fromDb = sectionSchemas[name].safeParse(sections[name]);
    if (fromDb.success) return fromDb.data as T;
    return sectionSchemas[name].parse(statik[name]) as T;
  };
  const profile = parse<Profile>("profile");
  const settings = parse<Settings>("settings");
  // Migration-free voice update: if the published settings still carry the
  // old assistant-voice defaults (seeded before the first-person change),
  // serve the new defaults. Admin-edited greetings are respected as-is.
  const OLD_GREETING =
    "Hi! I'm Anjan's portfolio assistant. Ask me about his software engineering work, projects, or skills — in English or বাংলা.";
  if (settings.chatbot.greeting === OLD_GREETING) settings.chatbot.greeting = staticGreeting;
  const OLD_SUGGESTIONS = [
    "What does Anjan specialize in?",
    "Tell me about his engineering projects",
    "What is his tech stack?",
    "What is he currently learning?",
    "How can I contact him?",
  ];
  if (JSON.stringify(settings.chatbot.suggestions) === JSON.stringify(OLD_SUGGESTIONS)) {
    settings.chatbot.suggestions = staticSuggestions;
  }
  settings.chatbot.extraInfo = stripPrivatePlanText(settings.chatbot.extraInfo);
  settings.chatbot.suggestions = settings.chatbot.suggestions.filter(
    (suggestion) => !mentionsPrivatePlan(suggestion)
  );
  if (profile.cvFileId) profile.cv = `/files/${profile.cvFileId}`;
  if (profile.photoFileId) profile.photo = `/files/${profile.photoFileId}`;
  return {
    profile,
    navLinks: z.array(navLinkSchema).parse(staticNavLinks),
    experience: visibleSorted(parse<ExperienceItem[]>("experience")),
    projects: visibleSorted(parse<ProjectItem[]>("projects")).map((project) =>
      project.demo && STALE_SITE_HOSTS.has(safeHostname(project.demo))
        ? { ...project, demo: `${SITE_URL}/` }
        : project
    ),
    skills: visibleSorted(parse<SkillGroupItem[]>("skills")),
    achievements: visibleSorted(parse<Achievement[]>("achievements")).filter(
      (a) => !mentionsPrivatePlan(a.slug, a.title)
    ),
    certifications: visibleSorted(parse<Certification[]>("certifications")).filter(
      (c) => !mentionsPrivatePlan(c.slug, c.title, c.issuer)
    ),
    nowItems: visibleSorted(parse<NowItem[]>("now")).filter(
      (n) => !mentionsPrivatePlan(n.slug, n.title, n.detail, n.period)
    ),
    settings,
  };
}

/** Static-only content (OG image, build-time metadata fallback). */
export function getStaticContent(): SiteContent {
  return assemble(getStaticSections());
}

/**
 * Published content from D1 with per-section static fallback.
 * With `preview: true` (admin session only — enforced by the caller)
 * draft JSON is read instead, falling back to published, then static.
 */
export async function getContent(opts?: { preview?: boolean }): Promise<SiteContent> {
  try {
    const { getDb } = await import("./db");
    const db = await getDb();
    if (!db) return getStaticContent();
    const { results } = await db
      .prepare("SELECT section, draft_json, published_json FROM content_sections")
      .all<{ section: string; draft_json: string | null; published_json: string | null }>();
    const sections = getStaticSections();
    for (const row of results) {
      if (!(SECTION_NAMES as readonly string[]).includes(row.section)) continue;
      const raw = opts?.preview ? row.draft_json ?? row.published_json : row.published_json;
      if (!raw) continue;
      try {
        sections[row.section as SectionName] = JSON.parse(raw);
      } catch {
        /* invalid JSON -> static fallback for that section */
      }
    }
    return assemble(sections);
  } catch {
    return getStaticContent();
  }
}
