import { site } from "@/content/site";
import { SectionShell } from "./SectionShell";

export function BookSection() {
  return (
    <SectionShell id="book" title={site.book.title} kicker={site.book.kicker}>
      <p>{site.book.lead}</p>
      <p className="text-sm">{site.book.note}</p>
      <div className="pt-4">
        <button
          type="button"
          disabled
          className="inline-flex cursor-not-allowed items-center justify-center rounded-full border border-[var(--color-border)] bg-white/80 px-8 py-3 text-sm font-semibold text-[var(--color-ink-muted)] shadow-sm"
        >
          {site.book.buttonLabel}
        </button>
      </div>
    </SectionShell>
  );
}
