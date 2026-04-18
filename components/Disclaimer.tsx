import { site } from "@/content/site";

export function Disclaimer() {
  return (
    <aside className="relative z-10 border-t border-[var(--color-border)] bg-[var(--color-mint)]/25 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-serif text-lg font-semibold text-[var(--color-ink)]">
          {site.disclaimer.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
          {site.disclaimer.text}
        </p>
      </div>
    </aside>
  );
}
