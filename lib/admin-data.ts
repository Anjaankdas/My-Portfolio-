import { getDb, nowIso, type D1Like } from "./db";
import {
  SECTION_NAMES,
  getStaticSections,
  sectionSchemas,
  type SectionName,
} from "./content";
import { randomToken } from "./crypto-auth";

/**
 * Draft / publish / revision / file operations against D1.
 * All content writes are zod-validated before they touch the DB.
 */

export type SectionState = {
  section: SectionName;
  draft: unknown;
  published: unknown;
  hasDraftChanges: boolean;
  updatedAt: string | null;
};

function parseSectionJson(section: SectionName, raw: string | null): unknown | null {
  if (!raw) return null;
  try {
    const parsed = sectionSchemas[section].safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function validateSection(section: SectionName, value: unknown): { ok: true; data: unknown } | { ok: false; error: string } {
  const result = sectionSchemas[section].safeParse(value);
  if (result.success) return { ok: true, data: result.data };
  const issues = result.error.issues
    .slice(0, 5)
    .map((i) => `${i.path.join(".") || section}: ${i.message}`)
    .join("; ");
  return { ok: false, error: `Invalid ${section}: ${issues}` };
}

async function requireDb(): Promise<D1Like> {
  const db = await getDb();
  if (!db) throw new Error("Database is not available.");
  return db;
}

export async function getSectionState(section: SectionName): Promise<SectionState> {
  const statik = getStaticSections()[section];
  const db = await getDb();
  if (!db) return { section, draft: statik, published: statik, hasDraftChanges: false, updatedAt: null };
  const row = await db
    .prepare("SELECT draft_json, published_json, updated_at FROM content_sections WHERE section = ?")
    .bind(section)
    .first<{ draft_json: string | null; published_json: string | null; updated_at: string | null }>();
  const published = parseSectionJson(section, row?.published_json ?? null) ?? statik;
  const draft = parseSectionJson(section, row?.draft_json ?? null) ?? published;
  return {
    section,
    draft,
    published,
    hasDraftChanges: JSON.stringify(draft) !== JSON.stringify(published),
    updatedAt: row?.updated_at ?? null,
  };
}

export async function getAllSectionStates(): Promise<SectionState[]> {
  return Promise.all(SECTION_NAMES.map((s) => getSectionState(s)));
}

export async function saveDraft(section: SectionName, value: unknown): Promise<string | null> {
  const valid = validateSection(section, value);
  if (!valid.ok) return valid.error;
  const db = await requireDb();
  await db
    .prepare(
      `INSERT INTO content_sections (section, draft_json, published_json, updated_at)
       VALUES (?, ?, NULL, ?)
       ON CONFLICT(section) DO UPDATE SET draft_json = excluded.draft_json, updated_at = excluded.updated_at`
    )
    .bind(section, JSON.stringify(valid.data), nowIso())
    .run();
  return null;
}

/** Publish the current draft; snapshot the previous published version. */
export async function publishSection(section: SectionName): Promise<string | null> {
  const db = await requireDb();
  const state = await getSectionState(section);
  const valid = validateSection(section, state.draft);
  if (!valid.ok) return valid.error;
  const statements = [
    db
      .prepare("INSERT INTO revisions (section, published_json, created_at) VALUES (?, ?, ?)")
      .bind(section, JSON.stringify(state.published), nowIso()),
    db
      .prepare(
        `INSERT INTO content_sections (section, draft_json, published_json, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(section) DO UPDATE SET published_json = excluded.published_json, updated_at = excluded.updated_at`
      )
      .bind(section, JSON.stringify(valid.data), JSON.stringify(valid.data), nowIso()),
  ];
  await db.batch(statements);
  return null;
}

export type Revision = { id: number; section: string; created_at: string };

export async function listRevisions(limit = 30): Promise<Revision[]> {
  const db = await getDb();
  if (!db) return [];
  const { results } = await db
    .prepare("SELECT id, section, created_at FROM revisions ORDER BY id DESC LIMIT ?")
    .bind(limit)
    .all<Revision>();
  return results;
}

/** Restore a revision as both draft and published (snapshots current first). */
export async function restoreRevision(id: number): Promise<string | null> {
  const db = await requireDb();
  const row = await db
    .prepare("SELECT section, published_json FROM revisions WHERE id = ?")
    .bind(id)
    .first<{ section: string; published_json: string }>();
  if (!row || !(SECTION_NAMES as readonly string[]).includes(row.section)) return "Revision not found.";
  const section = row.section as SectionName;
  const restored = parseSectionJson(section, row.published_json);
  if (!restored) return "Revision content is invalid.";
  const state = await getSectionState(section);
  await db.batch([
    db
      .prepare("INSERT INTO revisions (section, published_json, created_at) VALUES (?, ?, ?)")
      .bind(section, JSON.stringify(state.published), nowIso()),
    db
      .prepare(
        `INSERT INTO content_sections (section, draft_json, published_json, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(section) DO UPDATE SET draft_json = excluded.draft_json, published_json = excluded.published_json, updated_at = excluded.updated_at`
      )
      .bind(section, JSON.stringify(restored), JSON.stringify(restored), nowIso()),
  ]);
  return null;
}

/** Seed every empty section with static content (first setup). */
export async function seedIfEmpty(): Promise<void> {
  const db = await getDb();
  if (!db) return;
  const statik = getStaticSections();
  const statements = SECTION_NAMES.map((section) =>
    db
      .prepare(
        "INSERT OR IGNORE INTO content_sections (section, draft_json, published_json, updated_at) VALUES (?, ?, ?, ?)"
      )
      .bind(section, JSON.stringify(statik[section]), JSON.stringify(statik[section]), nowIso())
  );
  await db.batch(statements);
}

export async function exportAllContent(): Promise<Record<string, unknown>> {
  const states = await getAllSectionStates();
  return {
    exportedAt: nowIso(),
    sections: Object.fromEntries(states.map((s) => [s.section, { draft: s.draft, published: s.published }])),
  };
}

// ------------------------------------------------------------------
// Files (CV PDF, project images) stored as D1 BLOBs
// ------------------------------------------------------------------

export type StoredFile = {
  id: string;
  kind: string;
  filename: string;
  content_type: string;
  size: number;
  created_at: string;
};

export async function storeFile(
  kind: "cv" | "image" | "profile-photo" | "certificate",
  filename: string,
  contentType: string,
  data: Uint8Array
): Promise<string> {
  const db = await requireDb();
  const id = randomToken(16);
  await db
    .prepare("INSERT INTO files (id, kind, filename, content_type, size, data, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(id, kind, filename, contentType, data.byteLength, data, nowIso())
    .run();
  return id;
}

export async function listFiles(kind?: string): Promise<StoredFile[]> {
  const db = await getDb();
  if (!db) return [];
  const stmt = kind
    ? db.prepare("SELECT id, kind, filename, content_type, size, created_at FROM files WHERE kind = ? ORDER BY created_at DESC").bind(kind)
    : db.prepare("SELECT id, kind, filename, content_type, size, created_at FROM files ORDER BY created_at DESC");
  const { results } = await stmt.all<StoredFile>();
  return results;
}

export async function getFile(id: string): Promise<(StoredFile & { data: ArrayBuffer | Uint8Array }) | null> {
  const db = await getDb();
  if (!db) return null;
  return db
    .prepare("SELECT id, kind, filename, content_type, size, data, created_at FROM files WHERE id = ?")
    .bind(id)
    .first<StoredFile & { data: ArrayBuffer | Uint8Array }>();
}
