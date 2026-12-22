import { requireAdmin } from "@/lib/auth";
import { getSectionState, listRevisions } from "@/lib/admin-data";
import { SettingsEditor } from "@/components/admin/editors";
import { ChangePasswordForm } from "@/components/admin/forms";
import { restoreRevisionAction } from "../actions";
import type { Settings } from "@/lib/content";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ restored?: string; error?: string }>;
}) {
  const session = await requireAdmin();
  const { restored, error } = await searchParams;
  const state = await getSectionState("settings");
  const revisions = await listRevisions();
  return (
    <main className="space-y-10">
      <section className="space-y-6">
        <h1 className="text-2xl font-bold text-ink">Settings & Assistant</h1>
        <SettingsEditor initial={state.draft as Settings} csrf={session.csrf} hasDraftChanges={state.hasDraftChanges} />
      </section>
      <section className="panel p-5">
        <h2 className="mb-4 text-lg font-semibold text-ink">Change password</h2>
        <ChangePasswordForm csrf={session.csrf} />
      </section>
      <section className="panel p-5">
        <h2 className="mb-1 text-lg font-semibold text-ink">Backup & revisions</h2>
        <p className="mb-4 text-sm text-muted">
          Every publish snapshots the previous version. Restoring replaces both draft and published for that section.
        </p>
        {restored && (
          <p role="status" className="mb-4 rounded-lg border border-signal/50 bg-signalsoft px-4 py-3 text-sm text-ink">
            Revision restored and published.
          </p>
        )}
        {error && (
          <p role="alert" className="mb-4 rounded-lg border border-red-400/50 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </p>
        )}
        <a
          href="/admin/export"
          className="mb-5 inline-flex min-h-11 items-center rounded-lg border border-linestrong px-5 text-sm font-semibold text-ink hover:border-signal hover:text-signal"
        >
          Export JSON backup
        </a>
        {revisions.length === 0 ? (
          <p className="text-sm text-muted">No revisions yet — they appear after your first publish.</p>
        ) : (
          <ul className="divide-y divide-line">
            {revisions.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-3 py-3">
                <span className="text-sm text-ink">
                  <span className="font-semibold capitalize">{r.section}</span> ·{" "}
                  {new Date(r.created_at).toLocaleString()}
                </span>
                <form action={restoreRevisionAction} className="ml-auto">
                  <input type="hidden" name="csrf" value={session.csrf} />
                  <input type="hidden" name="revisionId" value={r.id} />
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center rounded-lg border border-linestrong px-4 text-sm font-semibold text-ink hover:border-signal hover:text-signal"
                  >
                    Restore
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
