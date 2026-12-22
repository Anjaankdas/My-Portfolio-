import Image from "next/image";
import { GraduationCap, Languages } from "lucide-react";
import type { Profile } from "@/lib/content";
import { Section } from "./Section";
import { Reveal } from "./ui";

export function About({ profile }: { profile: Profile }) {
  const e = profile.education;
  return (
    <Section id="about" index="01" label="About" title="Engineering reliable software from research to production.">
      <div className="grid gap-8 md:grid-cols-[260px_1fr] md:gap-12">
        <Reveal>
          <div className="panel mx-auto max-w-[260px] overflow-hidden">
            <div className="relative aspect-[301/324] w-full bg-bg2">
              <Image src={profile.photo} alt={`Portrait of ${profile.name}`} fill sizes="260px" className="object-cover" priority={false} />
            </div>
            <div className="border-t border-line px-4 py-3">
              <p className="font-display font-semibold">{profile.name}</p>
              <p className="mt-0.5 text-xs font-medium text-signal">{profile.headline}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="space-y-4 text-base leading-relaxed text-muted sm:text-[17px]">
            {profile.about.map((p, i) => (
              <p key={i} className={i === 0 ? "text-ink" : ""}>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="panel p-5">
              <div className="mb-2.5 flex items-center gap-2 eyebrow">
                <GraduationCap className="h-4 w-4" /> Education
              </div>
              <p className="font-medium text-ink">{e.degree}</p>
              <p className="mt-0.5 text-sm text-muted">{e.institution}</p>
              <p className="mt-2 text-xs text-muted">
                {e.year} · <span className="text-ink">{e.result}</span>
              </p>
            </div>
            <div className="panel p-5">
              <div className="mb-2.5 flex items-center gap-2 eyebrow">
                <Languages className="h-4 w-4" /> Languages
              </div>
              <ul className="space-y-1.5 text-sm text-ink">
                {profile.languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
