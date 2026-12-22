import { requireAdmin } from "@/lib/auth";
import { listContactMessages } from "@/lib/contact-messages";
import { deleteMessageAction, toggleMessageReadAction } from "../actions";

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await requireAdmin();
  const { error } = await searchParams;
  const messages = await listContactMessages();
  const unread = messages?.filter((m) => !m.is_read).length ?? 0;
  const btn =
    "inline-flex min-h-11 items-center rounded-lg border border-linestrong px-4 text-sm font-semibold text-ink hover:border-signal hover:text-signal";

  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Messages</h1>
        <p className="mt-1 text-sm text-muted">
          Contact-form submissions from the portfolio.
          {messages ? ` ${messages.length} total, ${unread} unread.` : ""}
        </p>
      </div>
      {error && (
        <p role="alert" className="rounded-lg border border-red-400/50 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          Something went wrong ({error}). Reload and try again.
        </p>
      )}
      {messages === null ? (
        <section className="panel p-5">
          <p className="text-sm text-muted">
            The inbox table is not available yet. Apply migration{" "}
            <code className="text-ink">migrations/0002_contact_messages.sql</code> to the D1 database
            (dashboard SQL console or wrangler), then reload.
          </p>
        </section>
      ) : messages.length === 0 ? (
        <section className="panel p-5">
          <p className="text-sm text-muted">No messages yet. New contact-form submissions will appear here.</p>
        </section>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <article key={m.id} className={`panel p-5 ${m.is_read ? "" : "border-signal/60"}`}>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-semibold text-ink">{m.name}</h2>
                <a href={`mailto:${m.email}`} className="text-sm text-signal hover:underline">
                  {m.email}
                </a>
                {!m.is_read && (
                  <span className="rounded-full bg-signalsoft px-2.5 py-1 text-xs font-semibold text-signal">
                    Unread
                  </span>
                )}
                <span className="ml-auto text-xs text-muted">{new Date(m.created_at).toLocaleString()}</span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-ink">{m.message}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your portfolio message")}`} className={btn}>
                  Reply by email
                </a>
                <form action={toggleMessageReadAction}>
                  <input type="hidden" name="csrf" value={session.csrf} />
                  <input type="hidden" name="messageId" value={m.id} />
                  <input type="hidden" name="read" value={m.is_read ? "0" : "1"} />
                  <button type="submit" className={btn}>
                    {m.is_read ? "Mark unread" : "Mark read"}
                  </button>
                </form>
                <form action={deleteMessageAction}>
                  <input type="hidden" name="csrf" value={session.csrf} />
                  <input type="hidden" name="messageId" value={m.id} />
                  <button type="submit" className={`${btn} hover:border-red-400 hover:text-red-300`}>
                    Delete
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
