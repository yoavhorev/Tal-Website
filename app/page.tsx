import { GentleEyeBackdrop } from "@/components/GentleEyeBackdrop";
import { Hero } from "@/components/Hero";
import { SiteHeader } from "@/components/SiteHeader";
import { Disclaimer } from "@/components/Disclaimer";
import { AboutSection } from "@/components/sections/AboutSection";
import { AboutTalSection } from "@/components/sections/AboutTalSection";
import { ArticlesSection } from "@/components/sections/ArticlesSection";
import { BookSection } from "@/components/sections/BookSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { ProceduresSection } from "@/components/sections/ProceduresSection";

export default function Home() {
  return (
    <div id="top" className="relative min-h-full">
      <GentleEyeBackdrop />
      <div className="relative z-10 flex min-h-full flex-col">
        <SiteHeader />
        <Hero />
        <main className="flex-1">
          <AboutSection />
          <ProceduresSection />
          <AboutTalSection />
          <ArticlesSection />
          <NewsSection />
          <BookSection />
        </main>
        <Disclaimer />
      </div>
    </div>
  );
}
