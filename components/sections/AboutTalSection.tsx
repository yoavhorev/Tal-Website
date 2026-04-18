import { site } from "@/content/site";
import { SectionShell } from "./SectionShell";

function ListBlock({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="font-serif text-lg font-semibold text-[var(--color-ink)]">{title}</h3>
      <ul className="mt-3 list-disc space-y-2 ps-5 text-[var(--color-ink-muted)] marker:text-[var(--color-accent-green)]">
        {items.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </div>
  );
}

export function AboutTalSection() {
  const { intro, education, clinical, academic, quote } = site.aboutTal;

  return (
    <SectionShell id="about-tal" title={site.aboutTal.title} kicker={site.aboutTal.kicker}>
      <p>{intro}</p>
      <div className="space-y-8">
        <ListBlock title={education.title} items={education.items} />
        <ListBlock title={clinical.title} items={clinical.items} />
        <ListBlock title={academic.title} items={academic.items} />
      </div>
      <blockquote className="rounded-2xl border border-[var(--color-border)] bg-white/60 p-5 font-serif text-[var(--color-ink)] shadow-sm">
        {quote}
      </blockquote>
    </SectionShell>
  );
}
