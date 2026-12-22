import type { Metadata } from "next";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { logoutAction } from "./actions";
import { countUnreadMessages } from "@/lib/contact-messages";

export const metadata: Metadata = {
  title: "Admin — Anjan Kumar Das",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/profile", label: "Profile & Bio" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/achievements", label: "Achievements" },
  { href: "/admin/now", label: "Now" },
  { href: "/admin/cv", label: "CV" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const unread = session ? await countUnreadMessages() : 0;
  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      <header className="mb-8 flex flex-wrap items-center gap-3">
        <Link href="/admin" className="text-lg font-bold text-ink">
          Portfolio Admin
        </Link>
        {session && (
          <>
            <nav className="flex flex-wrap gap-1" aria-label="Admin">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-muted hover:bg-panel2 hover:text-ink"
                >
                  {item.label}
                  {item.href === "/admin/messages" && unread > 0 && (
                    <span className="ml-1.5 rounded-full bg-signalstrong px-2 py-0.5 text-xs font-bold text-white">
                      {unread}
                    </span>
                  )}
                </Link>
              ))}
            </nav>
            <form action={logoutAction} className="ml-auto">
              <input type="hidden" name="csrf" value={session.csrf} />
              <button
                type="submit"
                className="inline-flex min-h-11 items-center rounded-lg border border-linestrong px-4 text-sm font-semibold text-ink hover:border-signal hover:text-signal"
              >
                Sign out
              </button>
            </form>
          </>
        )}
      </header>
      {children}
    </div>
  );
}
