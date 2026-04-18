import { site } from "@/content/site";
import { SectionShell } from "./SectionShell";

export function AboutSection() {
  return (
    <SectionShell id="about" title={site.about.title} kicker={site.about.kicker}>
      {site.about.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </SectionShell>
  );
}
