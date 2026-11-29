import HeroSection from "@/components/hero/HeroSection";
import { ExperienceSection } from "@/components/sections/Experience";
import { OpenSourceSection } from "@/components/sections/OpenSource";
import { ProjectsSection } from "@/components/sections/Projects";
import { SkillsSection } from "@/components/sections/Skills";
import { OpenSourcePRsSection } from "@/components/sections/OpenSourcePRs";
import { QuoteAndVisitor } from "@/components/sections/QuoteAndVisitor";
import { Presence } from "@/components/sections/Presence";
import { Section } from "@/components/ui/Section";
import { Footer } from "@/footer/Footer";

export default function HomePage() {
  return (
    <main id="main-content" className="content-rail">
      <div className="relative">
        <Section id="intro" className="portfolio-section--intro" animate={false}>
          <HeroSection />
          <Presence />
          <div id="contributions" className="intro-contributions">
            <OpenSourceSection />
          </div>
        </Section>

        <Section id="projects">
          <ProjectsSection />
        </Section>

        <Section id="experience">
          <ExperienceSection />
        </Section>

        <Section id="open-source">
          <OpenSourcePRsSection />
        </Section>

        <Section id="skills">
          <SkillsSection />
        </Section>

        <Section>
          <QuoteAndVisitor />
        </Section>

        <Footer />
      </div>
    </main>
  );
}
