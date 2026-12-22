import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/lib/content";
import { Section } from "./Section";
import { Reveal } from "./ui";
import { GithubIcon } from "./icons";

export function Projects({ projects }: { projects: ProjectItem[] }) {
  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      title="Selected projects"
      intro="Backend and cloud work first, then my thesis and earlier embedded systems projects. Each entry states the problem, what I built, and the outcome where one is known."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 60}>
            <article className="panel group flex h-full flex-col overflow-hidden transition-colors hover:border-[var(--signal)]">
              {p.image ? (
                <div className="relative aspect-video overflow-hidden border-b border-line bg-bg2">
                  <Image
                    src={p.image}
                    alt={p.imageAlt ?? `${p.title} illustration`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    // Admin-uploaded images come from D1 via /files/<id>,
                    // which the image optimizer cannot fetch on Cloudflare.
                    unoptimized={p.image.startsWith("/files/")}
                  />
                  <span className="absolute left-3 top-3 rounded bg-bg/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-signal backdrop-blur">
                    {p.category}
                  </span>
                  <span className="absolute right-3 top-3 rounded bg-bg/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted backdrop-blur">
                    {p.status}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2 border-b border-line bg-bg2 px-5 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-signal">{p.category}</span>
                  <span className="rounded border border-line px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                    {p.status}
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.summary}</p>

                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-signal">Problem</dt>
                    <dd className="mt-1 text-muted">{p.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-signal">What I built</dt>
                    <dd className="mt-1 text-muted">{p.built}</dd>
                  </div>
                  {p.outcome && (
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-signal">Outcome</dt>
                      <dd className="mt-1 text-ink">{p.outcome}</dd>
                    </div>
                  )}
                </dl>

                {p.specs.length > 0 && (
                  <dl className="mt-4 divide-y divide-[var(--line)] rounded-lg border border-line bg-bg2/60 text-xs">
                    {p.specs.map((s) => (
                      <div key={s.label} className="grid grid-cols-[110px_1fr] gap-3 px-3 py-2">
                        <dt className="font-medium text-muted">{s.label}</dt>
                        <dd className="text-ink">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded border border-line px-2 py-0.5 text-[11px] font-medium text-muted">
                      {t}
                    </span>
                  ))}
                </div>

                {(p.github || p.demo) && (
                  <div className="mt-auto flex gap-5 pt-5">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-signal hover:underline"
                      >
                        <GithubIcon className="h-4 w-4" /> GitHub Repo
                      </a>
                    )}
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-signal hover:underline"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden /> Live Site
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
