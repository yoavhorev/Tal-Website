import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  title: string;
  children: ReactNode;
  kicker?: string;
};

export function SectionShell({ id, title, kicker, children }: SectionShellProps) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-[var(--color-border)] bg-[var(--color-surface)]/85 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-3xl">
        {kicker ? (
          <p className="text-sm font-semibold text-[var(--color-accent-purple)]">
            {kicker}
          </p>
        ) : null}
        <h2 className="font-serif mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          {title}
        </h2>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--color-ink-muted)]">
          {children}
        </div>
      </div>
    </section>
  );
}
