import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getAllSectionStates } from "@/lib/admin-data";
import { publishAllAction } from "./actions";
import { countUnreadMessages } from "@/lib/contact-messages";

const SECTION_LINKS: Record<string, { href: string; label: string }> = {
  profile: { href: "/admin/profile", label: "Profile & Bio" },
  experience: { href: "/admin/experience", label: "Experience" },
  projects: { href: "/admin/projects", label: "Projects" },
  skills: { href: "/admin/skills", label: "Skills" },
  achievements: { href: "/admin/achievements", label: "Achievements" },
  certifications: { href: "/admin/achievements", label: "Certifications" },
  now: { href: "/admin/now", label: "Now" },
  settings: { href: "/admin/settings", label: "Settings & Assistant" },
};

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<{ published?: string; error?: string }>;
}) {
  const session = await requireAdmin();
  const { published, error } = await searchParams;
  const states = await getAllSectionStates();
  const dirty = states.filter((s) => s.hasDraftChanges);
  const unread = await countUnreadMessages();
  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          Signed in as {session.email}. Edit a section, save a draft, preview it, then publish — the live site and
          assistant update together.
        </p>
      </div>
      {published && (
        <p role="status" className="rounded-lg border border-signal/50 bg-signalsoft px-4 py-3 text-sm text-ink">
          All drafts published.
        </p>
      )}
      {error && (
        <p role="alert" className="rounded-lg border border-red-400/50 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          Something went wrong ({error}). Reload and try again.
        </p>
      )}
      <Link href="/admin/messages" className="panel block p-5 hover:border-signal">
        <span className="flex items-center justify-between gap-3">
          <span className="font-semibold text-ink">Messages inbox</span>
          {unread > 0 ? (
            <span className="rounded-full bg-signalstrong px-2.5 py-1 text-xs font-bold text-white">
              {unread} unread
            </span>
          ) : (
            <span className="rounded-full bg-signalsoft px-2.5 py-1 text-xs font-semibold text-signal">
              No unread
            </span>
          )}
        </span>
        <span className="mt-2 block text-xs text-muted">Contact-form submissions, newest first.</span>
      </Link>
      <div className="grid gap-4 sm:grid-cols-2">
        {states.map((state) => {
          const link = SECTION_LINKS[state.section];
          return (
            <Link key={state.section} href={link.href} className="panel block p-5 hover:border-signal">
              <span className="flex items-center justify-between gap-3">
                <span className="font-semibold text-ink">{link.label}</span>
                {state.hasDraftChanges ? (
                  <span className="rounded-full bg-ambersoft px-2.5 py-1 text-xs font-semibold text-amber">Draft changes</span>
                ) : (
                  <span className="rounded-full bg-signalsoft px-2.5 py-1 text-xs font-semibold text-signal">Published</span>
                )}
              </span>
              <span className="mt-2 block text-xs text-muted">
                {state.updatedAt ? `Updated ${new Date(state.updatedAt).toLocaleString()}` : "Static fallback (not yet saved)"}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href="/?preview=1"
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center rounded-lg border border-linestrong px-5 text-sm font-semibold text-ink hover:border-signal hover:text-signal"
        >
          Preview draft site
        </a>
        {dirty.length > 0 && (
          <form action={publishAllAction}>
            <input type="hidden" name="csrf" value={session.csrf} />
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-lg bg-signalstrong px-5 text-sm font-semibold text-white hover:opacity-90"
            >
              Publish all drafts ({dirty.length})
            </button>
          </form>
        )}
        <a
          href="/admin/export"
          className="inline-flex min-h-11 items-center rounded-lg border border-linestrong px-5 text-sm font-semibold text-ink hover:border-signal hover:text-signal"
        >
          Export JSON backup
        </a>
      </div>
    </main>
  );
}
