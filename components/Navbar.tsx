"use client";

import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, Download } from "lucide-react";
import type { NavLink, Profile } from "@/lib/content";

export function Navbar({ navLinks, profile }: { navLinks: NavLink[]; profile: Profile }) {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");

    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ids = navLinks.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main">
        <a href="#top" className="flex min-h-10 items-center gap-2.5 text-sm font-semibold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-signalstrong text-white">AK</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:gap-1 md:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`inline-flex min-h-10 items-center rounded-md px-2 py-2 text-[13px] font-medium transition-colors lg:px-3 ${
                    isActive ? "text-signal" : "text-muted hover:text-ink"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-10 w-10 place-items-center rounded-md border border-line text-muted transition-colors hover:border-[var(--signal)] hover:text-signal"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href={profile.cv}
            download="Anjan-Kumar-Das-Resume.pdf"
            className="hidden min-h-10 items-center gap-2 rounded-md bg-signalstrong px-3.5 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" /> Resume
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-md border border-line md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-[var(--bg)] md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center py-3 text-sm font-medium text-muted hover:text-signal"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.cv} download="Anjan-Kumar-Das-Resume.pdf" className="mt-2 inline-flex min-h-11 items-center gap-2 py-3 text-sm font-semibold text-signal">
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}

      {/* scroll progress */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden>
        <div className="h-full bg-signal" style={{ width: `${progress}%` }} />
      </div>
    </header>
  );
}
