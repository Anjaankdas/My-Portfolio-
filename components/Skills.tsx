import { skills } from "@/data/skills";
import { Section } from "./Section";
import { Reveal } from "./ui";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      label="Technical Skills"
      title="Core stack & capabilities"
      intro="Technologies and tools I use across backend development, AI integration, full-stack web apps, and supporting disciplines."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.id} delay={(i % 4) * 50}>
            <div className="panel flex h-full flex-col p-5">
              <div className="mb-4 flex items-baseline justify-between gap-2 border-b border-line pb-3">
                <h3 className="font-display text-base font-semibold leading-snug">{g.title}</h3>
                <span className="font-mono text-[11px] text-muted">{g.id}</span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s.name} className="chip px-2.5 py-1 font-mono text-xs transition-colors">
                    {s.name}
                    {s.learning && <span className="ml-1.5 text-[10px] uppercase text-amber">· learning</span>}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
