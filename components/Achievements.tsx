import { Award, Cpu, ExternalLink, Trophy } from "lucide-react";
import type { Achievement, Certification } from "@/lib/content";
import { Section } from "./Section";
import { Reveal } from "./ui";

export function Achievements({
  achievements,
  certifications,
}: {
  achievements: Achievement[];
  certifications: Certification[];
}) {
  const competitions = achievements.filter((a) => a.category === "Competition");
  const engineering = achievements.filter((a) => a.category === "Engineering");
  const completedCerts = certifications.filter((c) => c.status === "Completed");
  const ongoingLearning = certifications.filter((c) => c.status === "Ongoing");

  return (
    <Section id="achievements" index="06" label="Achievements" title="Milestones & certifications">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="panel flex h-full flex-col gap-6 p-5 sm:p-6">
            <div>
              <div className="eyebrow mb-3 flex items-center gap-2">
                <Trophy className="h-4 w-4" /> Competitions
              </div>
              <ul className="divide-y divide-[var(--line)]">
                {competitions.map((a) => (
                  <li key={a.slug} id={a.id} className="flex scroll-mt-24 items-start justify-between gap-4 py-2.5 text-[15px]">
                    <span>
                      {a.title}
                      {a.certificateFileId && (
                        <a
                          href={`/files/${a.certificateFileId}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 flex items-center gap-1 text-sm text-signal hover:underline"
                        >
                          View certificate <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </span>
                    {a.year && <span className="shrink-0 text-xs font-medium text-muted">{a.year}</span>}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="eyebrow mb-3 flex items-center gap-2">
                <Cpu className="h-4 w-4" /> Engineering &amp; Academic Activities
              </div>
              <ul className="divide-y divide-[var(--line)]">
                {engineering.map((a) => (
                  <li key={a.title} id={a.id} className="flex scroll-mt-24 items-start justify-between gap-4 py-2.5 text-[15px] text-muted">
                    <span className="text-ink">
                      {a.title}
                      {a.certificateFileId && (
                        <a
                          href={`/files/${a.certificateFileId}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 flex items-center gap-1 text-sm text-signal hover:underline"
                        >
                          View certificate <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </span>
                    {a.year && <span className="shrink-0 text-xs font-medium text-muted">{a.year}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="panel flex h-full flex-col gap-6 p-5 sm:p-6">
            <div>
              <div className="eyebrow mb-3 flex items-center gap-2">
                <Award className="h-4 w-4" /> Completed Certifications
              </div>
              <div className="space-y-3">
                {completedCerts.map((c) => (
                  <div key={c.slug} id={c.id} className="scroll-mt-24 rounded-lg border border-line bg-bg2/60 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-medium leading-snug">{c.title}</h3>
                      <span className="shrink-0 rounded bg-signalsoft px-2 py-0.5 text-[10px] font-semibold uppercase text-signal">
                        {c.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                    <div className="flex flex-wrap gap-x-4">
                      {c.certificateFileId && (
                        <a href={`/files/${c.certificateFileId}`} target="_blank" rel="noreferrer" className="mt-2.5 inline-flex items-center gap-1 text-sm text-signal hover:underline">
                          View certificate <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {c.url && (
                        <a href={c.url} target="_blank" rel="noreferrer" className="mt-2.5 inline-flex items-center gap-1 text-sm text-signal hover:underline">
                          {c.certificateFileId ? "Verify credential" : "View certificate"} <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {ongoingLearning.length > 0 && (
              <div>
                <div className="eyebrow mb-3 flex items-center gap-2">
                  <Award className="h-4 w-4" /> Ongoing Learning
                </div>
                <div className="space-y-3">
                  {ongoingLearning.map((c) => (
                    <div key={c.slug} id={c.id} className="scroll-mt-24 rounded-lg border border-line bg-bg2/60 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-medium leading-snug">{c.title}</h3>
                        <span className="shrink-0 rounded bg-ambersoft px-2 py-0.5 text-[10px] font-semibold uppercase text-amber">
                          {c.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
