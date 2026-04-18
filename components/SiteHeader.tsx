"use client";

import { navItems } from "@/lib/nav";
import { site } from "@/content/site";

const scrollOffset = 96;

const brandDoctorLine = "text-3xl leading-[1.15] tracking-tight sm:text-4xl";
const brandSubtitleLine = "text-lg leading-snug tracking-tight sm:text-xl";

export function SiteHeader() {
  const handleNavigate = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - scrollOffset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const linkClassName =
    "shrink-0 rounded-full border border-transparent px-3 py-2 text-sm font-medium text-white/90 whitespace-nowrap transition hover:border-white/35 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[color-mix(in_srgb,var(--color-sky)_65%,var(--color-mint)))] md:border-0 md:px-4";

  return (
    <header
      className="sticky top-0 z-30 w-full bg-gradient-hero-continuous"
    >
      <div className="mx-auto max-w-6xl px-4 pt-3 pb-2 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="shrink-0 rounded-lg text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[color-mix(in_srgb,var(--color-sky)_65%,var(--color-mint)))]"
          >
            <span
              className={`font-serif block font-semibold text-white drop-shadow-[0_1px_2px_rgba(27,42,50,0.12)] ${brandDoctorLine}`}
            >
              {site.doctorTitle} {site.doctorName}
            </span>
            <span
              className={`mt-1 block font-sans font-medium text-white/92 drop-shadow-[0_1px_2px_rgba(27,42,50,0.1)] ${brandSubtitleLine}`}
            >
              {site.doctorSubtitle}
            </span>
          </a>
          <nav
            className="-mx-1 flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-end md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
            aria-label="ניווט ראשי"
          >
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  {item.label}
                  <span className="sr-only"> — נפתח בלשונית חדשה באתר חיצוני</span>
                </a>
              ) : (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  className={linkClassName}
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
