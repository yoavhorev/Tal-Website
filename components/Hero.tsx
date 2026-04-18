import Image from "next/image";
import { site } from "@/content/site";

const portraitSrc = "/dr-koval-portrait.png";

export function Hero() {
  return (
    <section
      className="relative z-10 w-full border-b border-[var(--color-border)] bg-gradient-hero-continuous"
      aria-label={site.hero.ariaLabel}
    >
      <div className="relative flex min-h-[52vh] w-full flex-col items-center justify-center px-6 py-16 sm:min-h-[58vh]">
        {/* One soft layer so headline + portrait sit on the same merged gradient read */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_44%,rgba(255,255,255,0.38),rgba(255,255,255,0.06)_58%,transparent_74%)]" />
          <div className="absolute inset-6 rounded-[2.25rem] border border-white/30 bg-[linear-gradient(165deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0.06)_42%,rgba(255,255,255,0.12)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_32px_80px_-28px_rgba(70,110,140,0.22)] backdrop-blur-[14px] sm:inset-10" />
        </div>
        <div className="relative flex w-full max-w-3xl flex-col items-center gap-6 text-center">
          <p className="font-serif text-2xl font-medium leading-snug text-white drop-shadow-[0_1px_3px_rgba(27,42,50,0.22)] sm:text-3xl">
            {site.tagline}
          </p>
          {site.hero.photoCaption ? (
            <p className="text-xs font-medium tracking-wide text-white/90 drop-shadow-[0_1px_2px_rgba(27,42,50,0.18)]">
              {site.hero.photoCaption}
            </p>
          ) : null}
          <div className="flex w-full justify-center px-2">
            <div className="relative aspect-square w-[min(100%,17.5rem)] rounded-full bg-[color-mix(in_srgb,white_22%,transparent)] shadow-[0_22px_55px_-14px_rgba(55,95,125,0.35),inset_0_0_0_1px_rgba(255,255,255,0.55)] ring-[5px] ring-inset ring-white/70 sm:w-80">
              <div className="absolute inset-0 isolate overflow-hidden rounded-full [clip-path:circle(50%_at_50%_50%)]">
                <Image
                  src={portraitSrc}
                  alt={site.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 70vw, 320px"
                  className="origin-center object-cover object-[center_44%] scale-[1.24] [transform:translateZ(0)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
