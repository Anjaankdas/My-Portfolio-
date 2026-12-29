"use client";

import { useState } from "react";
import type {
  Achievement,
  Certification,
  ExperienceItem,
  NowItem,
  Profile,
  ProjectItem,
  Settings,
  SkillGroupItem,
} from "@/lib/content";
import {
  CheckField,
  ItemControls,
  LinesField,
  SectionForm,
  SelectField,
  TextAreaField,
  TextField,
  moveItem,
  slugify,
} from "./ui";

type EditorProps<T> = { initial: T; csrf: string; hasDraftChanges: boolean };

const card = "panel p-5";
const addBtn =
  "inline-flex min-h-11 items-center rounded-lg border border-dashed border-linestrong px-5 text-sm font-semibold text-ink hover:border-signal hover:text-signal";
const grid2 = "grid gap-4 sm:grid-cols-2";

// ------------------------------------------------------------------
export function ProfileEditor({ initial, csrf, hasDraftChanges }: EditorProps<Profile>) {
  const [p, setP] = useState(initial);
  const set = (patch: Partial<Profile>) => setP((prev) => ({ ...prev, ...patch }));
  return (
    <SectionForm section="profile" csrf={csrf} value={p} hasDraftChanges={hasDraftChanges}>
      <div className={`${card} space-y-4`}>
        <div className={grid2}>
          <TextField label="Name" value={p.name} onChange={(v) => set({ name: v })} />
          <TextField label="Short name" value={p.shortName} onChange={(v) => set({ shortName: v })} />
          <TextField label="Role" value={p.role} onChange={(v) => set({ role: v })} />
          <TextField label="Headline (one focused title)" value={p.headline} onChange={(v) => set({ headline: v })} />
          <TextField label="Specialization" value={p.specialization} onChange={(v) => set({ specialization: v })} />
          <TextField label="Status line" value={p.status} onChange={(v) => set({ status: v })} />
          <TextField label="Location" value={p.location} onChange={(v) => set({ location: v })} />
          <TextField label="Email" type="email" value={p.email} onChange={(v) => set({ email: v })} />
        </div>
        <TextAreaField label="Tagline" rows={2} value={p.tagline} onChange={(v) => set({ tagline: v })} />
        <LinesField label="Proof strip (hero highlights)" values={p.proofStrip} onChange={(v) => set({ proofStrip: v })} />
      </div>
      <div className={`${card} space-y-4`}>
        <h3 className="text-base font-semibold text-ink">Bio</h3>
        <TextAreaField
          label="About paragraphs"
          rows={8}
          hint="Separate paragraphs with a blank line. Plain text only."
          value={p.about.join("\n\n")}
          onChange={(v) => set({ about: v.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean) })}
        />
        <LinesField label="Languages" values={p.languages} onChange={(v) => set({ languages: v })} rows={3} />
      </div>
      <div className={`${card} space-y-4`}>
        <h3 className="text-base font-semibold text-ink">Education & links</h3>
        <div className={grid2}>
          <TextField label="Degree" value={p.education.degree} onChange={(v) => set({ education: { ...p.education, degree: v } })} />
          <TextField label="Institution" value={p.education.institution} onChange={(v) => set({ education: { ...p.education, institution: v } })} />
          <TextField label="Year" value={p.education.year} onChange={(v) => set({ education: { ...p.education, year: v } })} />
          <TextField label="Result" value={p.education.result} onChange={(v) => set({ education: { ...p.education, result: v } })} />
          <TextField label="LinkedIn URL" value={p.linkedin} onChange={(v) => set({ linkedin: v })} />
          <TextField label="GitHub URL" value={p.github} onChange={(v) => set({ github: v })} />
          <TextField label="Behance URL (optional)" value={p.behance} onChange={(v) => set({ behance: v })} />
          <TextField label="Static photo path (fallback)" value={p.photo} onChange={(v) => set({ photo: v })} />
        </div>
        <p className="text-sm text-muted">
          CV: {p.cvFileId ? "uploaded PDF (manage on the CV page)" : "static /cv.pdf (upload a new one on the CV page)"}
          <br />
          Photo: {p.photoFileId ? "uploaded photo (manage above)" : "static photo path above (upload a new one above)"}
        </p>
      </div>
    </SectionForm>
  );
}

// ------------------------------------------------------------------
export function ExperienceEditor({ initial, csrf, hasDraftChanges }: EditorProps<ExperienceItem[]>) {
  const [items, setItems] = useState(initial);
  const patch = (i: number, p: Partial<ExperienceItem>) =>
    setItems((prev) => prev.map((item, idx) => (idx === i ? { ...item, ...p } : item)));
  return (
    <SectionForm section="experience" csrf={csrf} value={items} hasDraftChanges={hasDraftChanges}>
      {items.map((item, i) => (
        <div key={item.slug} className={`${card} space-y-4`}>
          <ItemControls
            title={`${item.role} — ${item.company}`}
            visible={item.visible}
            onVisible={(v) => patch(i, { visible: v })}
            onMove={(dir) => setItems((prev) => moveItem(prev, i, dir))}
            onDelete={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
          />
          <div className={grid2}>
            <TextField label="Role" value={item.role} onChange={(v) => patch(i, { role: v })} />
            <TextField label="Company" value={item.company} onChange={(v) => patch(i, { company: v })} />
            <TextField label="Period" value={item.period} onChange={(v) => patch(i, { period: v })} />
            <TextField label="Type / mode" value={item.type} onChange={(v) => patch(i, { type: v })} />
          </div>
          <div className="flex flex-wrap gap-6">
            <CheckField label="Current role" checked={Boolean(item.current)} onChange={(v) => patch(i, { current: v })} />
            <CheckField label="Details confidential" checked={Boolean(item.confidential)} onChange={(v) => patch(i, { confidential: v })} />
          </div>
          <LinesField label="Points" values={item.points} onChange={(v) => patch(i, { points: v })} />
          <LinesField label="Tags" values={item.tags} onChange={(v) => patch(i, { tags: v })} rows={2} />
        </div>
      ))}
      <button
        type="button"
        className={addBtn}
        onClick={() =>
          setItems((prev) => [
            ...prev,
            {
              slug: `${slugify("new-role")}-${prev.length + 1}`,
              sortOrder: prev.length + 1,
              visible: true,
              role: "New role",
              company: "Company",
              period: "2026 — Present",
              type: "Full-time",
              points: [],
              tags: [],
            },
          ])
        }
      >
        + Add experience
      </button>
    </SectionForm>
  );
}

// ------------------------------------------------------------------
const PROJECT_CATEGORIES = ["Software", "AI", "IoT", "Robotics", "Blockchain & AI"];

export function ProjectsEditor({ initial, csrf, hasDraftChanges }: EditorProps<ProjectItem[]>) {
  const [items, setItems] = useState(initial);
  const patch = (i: number, p: Partial<ProjectItem>) =>
    setItems((prev) => prev.map((item, idx) => (idx === i ? { ...item, ...p } : item)));
  return (
    <SectionForm section="projects" csrf={csrf} value={items} hasDraftChanges={hasDraftChanges}>
      {items.map((item, i) => (
        <div key={item.slug} className={`${card} space-y-4`}>
          <ItemControls
            title={item.title}
            visible={item.visible}
            onVisible={(v) => patch(i, { visible: v })}
            onMove={(dir) => setItems((prev) => moveItem(prev, i, dir))}
            onDelete={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
          />
          <div className={grid2}>
            <TextField label="Title" value={item.title} onChange={(v) => patch(i, { title: v })} />
            <SelectField label="Category" value={item.category} options={PROJECT_CATEGORIES} onChange={(v) => patch(i, { category: v as ProjectItem["category"] })} />
            <TextField label="Status" value={item.status} onChange={(v) => patch(i, { status: v })} />
            <CheckField label="Featured" checked={Boolean(item.featured)} onChange={(v) => patch(i, { featured: v })} />
            <TextField label="GitHub URL (optional)" value={item.github ?? ""} onChange={(v) => patch(i, { github: v })} />
            <TextField label="Live demo URL (optional)" value={item.demo ?? ""} onChange={(v) => patch(i, { demo: v })} />
            <TextField label="Image path / uploaded file" value={item.image ?? ""} onChange={(v) => patch(i, { image: v || undefined })} />
            <TextField label="Image alt text" value={item.imageAlt ?? ""} onChange={(v) => patch(i, { imageAlt: v || undefined })} />
          </div>
          <TextAreaField label="Summary" rows={2} value={item.summary} onChange={(v) => patch(i, { summary: v })} />
          <TextAreaField label="Problem" rows={2} value={item.problem} onChange={(v) => patch(i, { problem: v })} />
          <TextAreaField label="What I built" rows={3} value={item.built} onChange={(v) => patch(i, { built: v })} />
          <TextAreaField label="Outcome (real results only)" rows={2} value={item.outcome ?? ""} onChange={(v) => patch(i, { outcome: v || undefined })} />
          <LinesField
            label="Specs"
            hint='One per line as "Label: value".'
            values={item.specs.map((s) => `${s.label}: ${s.value}`)}
            onChange={(lines) =>
              patch(i, {
                specs: lines.map((line) => {
                  const idx = line.indexOf(":");
                  return idx === -1
                    ? { label: line, value: "" }
                    : { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() };
                }).filter((s) => s.label && s.value),
              })
            }
          />
          <LinesField label="Highlights" values={item.highlights} onChange={(v) => patch(i, { highlights: v })} />
          <LinesField label="Tags" values={item.tags} onChange={(v) => patch(i, { tags: v })} rows={2} />
        </div>
      ))}
      <button
        type="button"
        className={addBtn}
        onClick={() =>
          setItems((prev) => [
            ...prev,
            {
              slug: `new-project-${prev.length + 1}`,
              sortOrder: prev.length + 1,
              visible: true,
              title: "New project",
              category: "Software",
              summary: "One-line summary.",
              problem: "The problem it solves.",
              built: "What you built.",
              specs: [],
              highlights: [],
              tags: [],
              github: "",
              demo: "",
              status: "In progress",
            },
          ])
        }
      >
        + Add project
      </button>
    </SectionForm>
  );
}

// ------------------------------------------------------------------
export function SkillsEditor({ initial, csrf, hasDraftChanges }: EditorProps<SkillGroupItem[]>) {
  const [items, setItems] = useState(initial);
  const patch = (i: number, p: Partial<SkillGroupItem>) =>
    setItems((prev) => prev.map((item, idx) => (idx === i ? { ...item, ...p } : item)));
  return (
    <SectionForm section="skills" csrf={csrf} value={items} hasDraftChanges={hasDraftChanges}>
      {items.map((group, i) => (
        <div key={group.slug} className={`${card} space-y-4`}>
          <ItemControls
            title={group.title}
            visible={group.visible}
            onVisible={(v) => patch(i, { visible: v })}
            onMove={(dir) => setItems((prev) => moveItem(prev, i, dir))}
            onDelete={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
          />
          <TextField label="Group title" value={group.title} onChange={(v) => patch(i, { title: v })} />
          <LinesField
            label="Skills"
            hint='One per line. Add " (learning)" after a skill you are still learning.'
            values={group.items.map((s) => s.name + (s.learning ? " (learning)" : ""))}
            onChange={(lines) =>
              patch(i, {
                items: lines.map((line) =>
                  line.toLowerCase().endsWith("(learning)")
                    ? { name: line.slice(0, -"(learning)".length).trim(), learning: true }
                    : { name: line }
                ),
              })
            }
          />
        </div>
      ))}
      <button
        type="button"
        className={addBtn}
        onClick={() =>
          setItems((prev) => [
            ...prev,
            {
              id: String(prev.length + 1).padStart(2, "0"),
              slug: `skill-group-${prev.length + 1}`,
              sortOrder: prev.length + 1,
              visible: true,
              title: "New group",
              items: [{ name: "Skill" }],
            },
          ])
        }
      >
        + Add skill group
      </button>
    </SectionForm>
  );
}

// ------------------------------------------------------------------
export function AchievementsEditor({ initial, csrf, hasDraftChanges }: EditorProps<Achievement[]>) {
  const [items, setItems] = useState(initial);
  const patch = (i: number, p: Partial<Achievement>) =>
    setItems((prev) => prev.map((item, idx) => (idx === i ? { ...item, ...p } : item)));
  return (
    <SectionForm section="achievements" csrf={csrf} value={items} hasDraftChanges={hasDraftChanges}>
      {items.map((item, i) => (
        <div key={item.slug} className={`${card} space-y-4`}>
          <ItemControls
            title={item.title}
            visible={item.visible}
            onVisible={(v) => patch(i, { visible: v })}
            onMove={(dir) => setItems((prev) => moveItem(prev, i, dir))}
            onDelete={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
          />
          <TextField label="Title" value={item.title} onChange={(v) => patch(i, { title: v })} />
          <div className={grid2}>
            <SelectField label="Category" value={item.category} options={["Competition", "Engineering"]} onChange={(v) => patch(i, { category: v as Achievement["category"] })} />
            <TextField label="Year (optional)" value={item.year ?? ""} onChange={(v) => patch(i, { year: v || undefined })} />
          </div>
          {item.id && <p className="text-xs text-muted">Anchor #{item.id} — CV links point here; do not rename.</p>}
        </div>
      ))}
      <button
        type="button"
        className={addBtn}
        onClick={() =>
          setItems((prev) => [
            ...prev,
            { slug: `achievement-${prev.length + 1}`, sortOrder: prev.length + 1, visible: true, title: "New achievement", category: "Engineering" },
          ])
        }
      >
        + Add achievement
      </button>
    </SectionForm>
  );
}

export function CertificationsEditor({ initial, csrf, hasDraftChanges }: EditorProps<Certification[]>) {
  const [items, setItems] = useState(initial);
  const patch = (i: number, p: Partial<Certification>) =>
    setItems((prev) => prev.map((item, idx) => (idx === i ? { ...item, ...p } : item)));
  return (
    <SectionForm section="certifications" csrf={csrf} value={items} hasDraftChanges={hasDraftChanges}>
      {items.map((item, i) => (
        <div key={item.slug} className={`${card} space-y-4`}>
          <ItemControls
            title={item.title}
            visible={item.visible}
            onVisible={(v) => patch(i, { visible: v })}
            onMove={(dir) => setItems((prev) => moveItem(prev, i, dir))}
            onDelete={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
          />
          <TextField label="Title" value={item.title} onChange={(v) => patch(i, { title: v })} />
          <div className={grid2}>
            <TextField label="Issuer" value={item.issuer} onChange={(v) => patch(i, { issuer: v })} />
            <SelectField label="Status" value={item.status} options={["Completed", "Ongoing"]} onChange={(v) => patch(i, { status: v as Certification["status"] })} />
            <TextField label="Credential URL (optional)" value={item.url ?? ""} onChange={(v) => patch(i, { url: v })} />
          </div>
          {item.id && <p className="text-xs text-muted">Anchor #{item.id} — CV links point here; do not rename.</p>}
        </div>
      ))}
      <button
        type="button"
        className={addBtn}
        onClick={() =>
          setItems((prev) => [
            ...prev,
            { slug: `certification-${prev.length + 1}`, sortOrder: prev.length + 1, visible: true, title: "New certification", issuer: "Issuer", status: "Ongoing", url: "" },
          ])
        }
      >
        + Add certification
      </button>
    </SectionForm>
  );
}

// ------------------------------------------------------------------
export function NowEditor({ initial, csrf, hasDraftChanges }: EditorProps<NowItem[]>) {
  const [items, setItems] = useState(initial);
  const patch = (i: number, p: Partial<NowItem>) =>
    setItems((prev) => prev.map((item, idx) => (idx === i ? { ...item, ...p } : item)));
  return (
    <SectionForm section="now" csrf={csrf} value={items} hasDraftChanges={hasDraftChanges}>
      {items.map((item, i) => (
        <div key={item.slug} className={`${card} space-y-4`}>
          <ItemControls
            title={item.title}
            visible={item.visible}
            onVisible={(v) => patch(i, { visible: v })}
            onMove={(dir) => setItems((prev) => moveItem(prev, i, dir))}
            onDelete={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
          />
          <div className={grid2}>
            <TextField label="Title" value={item.title} onChange={(v) => patch(i, { title: v })} />
            <TextField label="Period" value={item.period} onChange={(v) => patch(i, { period: v })} />
          </div>
          <TextAreaField label="Detail" rows={3} value={item.detail} onChange={(v) => patch(i, { detail: v })} />
        </div>
      ))}
      <button
        type="button"
        className={addBtn}
        onClick={() =>
          setItems((prev) => [
            ...prev,
            { slug: `now-${prev.length + 1}`, sortOrder: prev.length + 1, visible: true, title: "New focus", detail: "What you are working on.", period: "Since 2026" },
          ])
        }
      >
        + Add Now item
      </button>
    </SectionForm>
  );
}

// ------------------------------------------------------------------
export function SettingsEditor({ initial, csrf, hasDraftChanges }: EditorProps<Settings>) {
  const [s, setS] = useState(initial);
  return (
    <SectionForm section="settings" csrf={csrf} value={s} hasDraftChanges={hasDraftChanges}>
      <div className={`${card} space-y-4`}>
        <div className={grid2}>
          <TextField
            label="Site URL (canonical, for SEO)"
            value={s.siteUrl}
            onChange={(v) => setS({ ...s, siteUrl: v })}
            hint="The public address Google should index. When a custom domain is connected, set it here and publish — canonical, sitemap, and sharing links follow automatically."
          />
          <TextField label="Now section updated label" value={s.nowUpdated} onChange={(v) => setS({ ...s, nowUpdated: v })} />
        </div>
      </div>
      <div className={`${card} space-y-4`}>
        <h3 className="text-base font-semibold text-ink">Assistant (chatbot)</h3>
        <TextAreaField label="Greeting" rows={2} value={s.chatbot.greeting} onChange={(v) => setS({ ...s, chatbot: { ...s.chatbot, greeting: v } })} />
        <LinesField label="Suggested questions" values={s.chatbot.suggestions} onChange={(v) => setS({ ...s, chatbot: { ...s.chatbot, suggestions: v } })} />
        <TextAreaField
          label="Extra knowledge"
          rows={6}
          hint="Facts the assistant may use. Never add confidential project or client details."
          value={s.chatbot.extraInfo}
          onChange={(v) => setS({ ...s, chatbot: { ...s.chatbot, extraInfo: v } })}
        />
      </div>
    </SectionForm>
  );
}
