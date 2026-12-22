import { getNowItems, getSettings } from "@/lib/content";
import { Section } from "./Section";
import { Reveal } from "./ui";

export function Now() {
  const items = getNowItems();
  const { nowUpdated } = getSettings();
  return (
    <Section
      id="now"
      index="05"
      label="Now"
      title="What I'm focused on now"
      intro={`Updated ${nowUpdated}. Current training and preparation, stated at their honest stage.`}
    >
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.slug} delay={i * 60}>
            <article className="panel flex h-full flex-col p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-signal">{item.period}</p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
