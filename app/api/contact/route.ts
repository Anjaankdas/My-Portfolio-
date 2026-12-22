import {
  countRecentMessages,
  storeContactMessage,
  MAX_MESSAGES_PER_HOUR,
} from "@/lib/contact-messages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: bots fill the hidden field — pretend success, store nothing.
  if (body.botcheck) return json({ ok: true });

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 1 || name.length > 80) {
    return json({ ok: false, error: "Please enter your name (up to 80 characters)." }, 400);
  }
  if (email.length > 120 || !EMAIL_RE.test(email)) {
    return json({ ok: false, error: "Please enter a valid email address." }, 400);
  }
  if (message.length < 1 || message.length > 2000) {
    return json({ ok: false, error: "Please write a message (up to 2000 characters)." }, 400);
  }

  const ip =
    req.headers.get("cf-connecting-ip") ||
    (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown";

  try {
    const recent = await countRecentMessages(ip);
    if (recent === null) {
      return json(
        { ok: false, error: "Messaging is unavailable right now. Please email me directly." },
        503
      );
    }
    if (recent >= MAX_MESSAGES_PER_HOUR) {
      return json(
        { ok: false, error: "Too many messages from this connection. Please try again later, or email me directly." },
        429
      );
    }
    const stored = await storeContactMessage({ name, email, message, ip });
    if (!stored) {
      return json(
        { ok: false, error: "Messaging is unavailable right now. Please email me directly." },
        503
      );
    }
  } catch {
    // D1 binding/table missing — public site stays up, form shows fallback.
    return json(
      { ok: false, error: "Messaging is unavailable right now. Please email me directly." },
      503
    );
  }

  return json({ ok: true });
}
