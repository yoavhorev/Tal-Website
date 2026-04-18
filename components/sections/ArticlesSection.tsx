import { scholarPublications } from "@/content/articles";
import { SectionShell } from "./SectionShell";

export function ArticlesSection() {
  return (
    <SectionShell
      id="articles"
      title={scholarPublications.title}
      kicker={scholarPublications.kicker}
    >
      <p>{scholarPublications.intro}</p>
      <ol className="mt-2 list-decimal space-y-5 ps-5 text-[var(--color-ink-muted)] marker:font-medium marker:text-[var(--color-accent-blue)]">
        {scholarPublications.items.map((item, i) => (
          <li key={i} className="ps-1">
            <span className="font-medium text-[var(--color-ink)]">{item.title}</span>
            <span className="mt-1 block text-sm leading-relaxed">{item.citation}</span>
          </li>
        ))}
      </ol>
      <div className="mt-10 border-t border-[var(--color-border)] pt-6">
        <p className="text-sm font-medium text-[var(--color-ink)]">
          כתובת החיפוש ב-Google Scholar (להעתקה בלבד, ללא מעבר מהאתר)
        </p>
        <p
          className="mt-2 break-all rounded-lg bg-white/70 px-3 py-2 font-mono text-xs leading-relaxed text-[var(--color-ink-muted)] select-all"
          dir="ltr"
        >
          {scholarPublications.scholarSearchUrl}
        </p>
      </div>
    </SectionShell>
  );
}
