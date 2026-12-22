import { z } from "zod";
import { profile as staticProfile, navLinks as staticNavLinks } from "@/data/profile";
import { experience as staticExperience } from "@/data/experience";
import { projects as staticProjects } from "@/data/projects";
import { skills as staticSkills } from "@/data/skills";
import { achievements as staticAchievements, certifications as staticCertifications } from "@/data/achievements";
import { nowItems as staticNowItems, nowUpdated as staticNowUpdated } from "@/data/now";
import { greeting as staticGreeting, suggestions as staticSuggestions, extraInfo as staticExtraInfo } from "@/data/chatbot";

/**
 * Content layer (Phase 1).
 *
 * Today every getter reads the typed static data in `data/*.ts` and
 * validates it against the zod schemas below. In Phase 2 the admin
 * CMS (Cloudflare D1 + R2) will supply published content through the
 * same getters, with this static data as the fallback so the public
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
// Static source (fallback). Phase 2 replaces the internals of
// getContent() with a D1 read + this fallback on any failure.
// ------------------------------------------------------------------

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://anjan-portfolio.antudas954.workers.dev";

function visibleSorted<T extends { visible: boolean; sortOrder: number }>(items: T[]): T[] {
  return items.filter((i) => i.visible).sort((a, b) => a.sortOrder - b.sortOrder);
}

function parseStaticContent(): SiteContent {
  return {
    profile: profileSchema.parse(staticProfile),
    navLinks: z.array(navLinkSchema).parse(staticNavLinks),
    experience: visibleSorted(z.array(experienceSchema).parse(staticExperience)),
    projects: visibleSorted(z.array(projectSchema).parse(staticProjects)),
    skills: visibleSorted(z.array(skillGroupSchema).parse(staticSkills)),
    achievements: visibleSorted(z.array(achievementSchema).parse(staticAchievements)),
    certifications: visibleSorted(z.array(certificationSchema).parse(staticCertifications)),
    nowItems: visibleSorted(z.array(nowItemSchema).parse(staticNowItems)),
    settings: settingsSchema.parse({
      siteUrl: SITE_URL,
      nowUpdated: staticNowUpdated,
      chatbot: { greeting: staticGreeting, suggestions: staticSuggestions, extraInfo: staticExtraInfo },
    }),
  };
}

let cached: SiteContent | null = null;

export function getContent(): SiteContent {
  if (!cached) cached = parseStaticContent();
  return cached;
}

export const getProfile = () => getContent().profile;
export const getNavLinks = () => getContent().navLinks;
export const getExperience = () => getContent().experience;
export const getProjects = () => getContent().projects;
export const getSkills = () => getContent().skills;
export const getAchievements = () => getContent().achievements;
export const getCertifications = () => getContent().certifications;
export const getNowItems = () => getContent().nowItems;
export const getSettings = () => getContent().settings;
