import { Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { RnDPipeline } from "./RnDPipeline";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl items-center px-4 pb-16 pt-28 sm:px-6">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-panel px-3.5 py-1.5 font-mono text-xs text-muted">
            <span className="led" aria-hidden />
            {profile.status}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-xl font-semibold text-signal sm:text-2xl">{profile.role}</p>
          <p className="mt-1.5 font-mono text-xs tracking-wide text-muted sm:text-sm">{profile.specialization}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" /> Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-linestrong px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--signal)] hover:text-signal"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-muted">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs">
              <MapPin className="h-3.5 w-3.5 text-signal" /> {profile.location}
            </span>
            <span className="h-4 w-px bg-[var(--line-strong)]" aria-hidden />
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-signal">
              <GithubIcon />
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-signal">
                <LinkedinIcon />
              </a>
            )}
          </div>
        </div>

        <RnDPipeline />
      </div>
    </section>
  );
}
