import { site } from "@/content/site";
import { SectionShell } from "./SectionShell";

export function ProceduresSection() {
  return (
    <SectionShell
      id="procedures"
      title={site.procedures.title}
      kicker={site.procedures.kicker}
    >
      <p>{site.procedures.intro}</p>
      <ul className="space-y-8 pt-2">
        {site.procedures.items.map((item) => (
          <li
            key={item.title}
            className="border-s-2 border-[var(--color-accent-green)] ps-5"
          >
            <h3 className="font-serif text-xl font-semibold text-[var(--color-ink)]">
              {item.title}
            </h3>
            <p className="mt-2">{item.description}</p>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
