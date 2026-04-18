import { newsSection } from "@/content/news";
import { SectionShell } from "./SectionShell";

export function NewsSection() {
  return (
    <SectionShell id="news" title={newsSection.title} kicker={newsSection.kicker}>
      <p>{newsSection.intro}</p>
      <ul className="mt-4 space-y-6">
        {newsSection.items.map((item, i) => (
          <li
            key={i}
            className="rounded-2xl border border-[var(--color-border)] bg-white/60 p-5 shadow-sm"
          >
            <h3 className="font-serif text-xl font-semibold text-[var(--color-ink)]">
              {item.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {item.excerpt}
            </p>
            <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
              {item.source} · {item.date}
            </p>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-accent-blue)] underline-offset-4 hover:underline"
            >
              לכתבה המלאה
              <span className="sr-only"> — נפתח בלשונית חדשה באתר {item.source}</span>
            </a>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
