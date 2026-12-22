import { getDb, nowIso } from "./db";

/**
 * Contact-form inbox stored in D1 (migration 0002).
 * Every reader degrades gracefully when the table is missing
 * (migration not yet applied) so the public site never breaks.
 */

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  message: string;
  ip: string;
  is_read: number;
  created_at: string;
};

export const MAX_MESSAGES_PER_HOUR = 5;

export async function countRecentMessages(ip: string): Promise<number | null> {
  const db = await getDb();
  if (!db) return null;
  const since = new Date(Date.now() - 60 * 60_000).toISOString();
  const row = await db
    .prepare("SELECT COUNT(*) AS n FROM contact_messages WHERE ip = ? AND created_at >= ?")
    .bind(ip, since)
    .first<{ n: number }>();
  return row?.n ?? 0;
}

export async function storeContactMessage(input: {
  name: string;
  email: string;
  message: string;
  ip: string;
}): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  await db
    .prepare(
      "INSERT INTO contact_messages (name, email, message, ip, is_read, created_at) VALUES (?, ?, ?, ?, 0, ?)"
    )
    .bind(input.name, input.email, input.message, input.ip, nowIso())
    .run();
  return true;
}

export async function listContactMessages(limit = 100): Promise<ContactMessage[] | null> {
  const db = await getDb();
  if (!db) return null;
  try {
    const { results } = await db
      .prepare(
        "SELECT id, name, email, message, ip, is_read, created_at FROM contact_messages ORDER BY created_at DESC, id DESC LIMIT ?"
      )
      .bind(limit)
      .all<ContactMessage>();
    return results;
  } catch {
    return null; // table not migrated yet
  }
}

export async function countUnreadMessages(): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  try {
    const row = await db
      .prepare("SELECT COUNT(*) AS n FROM contact_messages WHERE is_read = 0")
      .first<{ n: number }>();
    return row?.n ?? 0;
  } catch {
    return 0;
  }
}

export async function setMessageRead(id: number, read: boolean): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.prepare("UPDATE contact_messages SET is_read = ? WHERE id = ?").bind(read ? 1 : 0, id).run();
    return true;
  } catch {
    return false;
  }
}

export async function deleteContactMessage(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.prepare("DELETE FROM contact_messages WHERE id = ?").bind(id).run();
    return true;
  } catch {
    return false;
  }
}
