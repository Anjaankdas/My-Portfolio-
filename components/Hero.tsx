import Image from "next/image";
import { Download, Mail, MapPin } from "lucide-react";
import type { Profile } from "@/lib/content";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="top" className="relative mx-auto max-w-6xl px-4 pb-14 pt-28 sm:px-6 md:pt-32">
      <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="eyebrow">{profile.status}</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-xl font-semibold text-signal sm:text-2xl">{profile.headline}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.tagline}</p>
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="h-4 w-4 text-signal" aria-hidden /> {profile.location}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={profile.cv}
              download="Anjan-Kumar-Das-Resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-signalstrong px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" aria-hidden /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-linestrong px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--signal)] hover:text-signal"
            >
              <Mail className="h-4 w-4" aria-hidden /> Contact
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium" aria-label="Profile links">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-muted transition-colors hover:text-signal">
                <GithubIcon className="h-4.5 w-4.5" /> GitHub
              </a>
            </li>
            {profile.linkedin && (
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-muted transition-colors hover:text-signal">
                  <LinkedinIcon className="h-4.5 w-4.5" /> LinkedIn
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex min-h-10 items-center gap-2 text-muted transition-colors hover:text-signal">
                <Mail className="h-4.5 w-4.5" aria-hidden /> Email
              </a>
            </li>
          </ul>
        </div>

        <div className="panel mx-auto w-full max-w-[300px] overflow-hidden lg:mx-0 lg:justify-self-end">
          <div className="relative aspect-[301/324] w-full bg-bg2">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="300px"
              className="object-cover"
              priority
              // Uploaded photos are served from D1 via /files/<id>; the
              // Next image optimizer cannot fetch those on Cloudflare,
              // so serve them directly. Static photo stays optimized.
              unoptimized={profile.photo.startsWith("/files/")}
            />
          </div>
          <div className="border-t border-line px-4 py-3">
            <p className="font-display font-semibold">{profile.name}</p>
            <p className="mt-0.5 text-xs font-medium text-signal">{profile.headline}</p>
          </div>
        </div>
      </div>

      <ul
        className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-[var(--line)] md:grid-cols-3 xl:grid-cols-6"
        aria-label="Profile highlights"
      >
        {profile.proofStrip.map((item) => (
          <li key={item} className="bg-panel px-4 py-3.5 text-center text-[13px] font-medium leading-snug">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
