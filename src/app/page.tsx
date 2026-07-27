import { IndexSidebar } from "@/components/nav/IndexSidebar";
import { HeroCover } from "@/components/hero/HeroCover";
import HeroSection from "@/components/hero/HeroSection";
import { ExperienceSection } from "@/components/sections/Experience";
import { ProjectsSection } from "@/components/sections/Projects";
import { OpenSourceSection } from "@/components/sections/OpenSource";
import { SkillsSection } from "@/components/sections/Skills";
import { BlogsSection } from "@/components/sections/Blogs";
import { LogsSection } from "@/components/sections/Logs";
import { QuoteAndVisitor } from "@/components/sections/QuoteAndVisitor";
import { Section } from "@/components/ui/Section";

import { Footer } from "@/footer/Footer";

export default function HomePage() {
  return (
    <>
      <IndexSidebar />

      <main id="main-content" className="content-rail">
        <HeroCover />

        <div className="relative">
          <HeroSection />

          <Section id="experience">
            <ExperienceSection />
          </Section>

          <Section id="projects">
            <ProjectsSection limit={3} />
          </Section>

          <Section id="open-source">
            <OpenSourceSection />
          </Section>

          <Section id="skills">
            <SkillsSection />
          </Section>

          <Section id="blogs">
            <BlogsSection />
          </Section>

          <Section id="logs" className="scroll-mt-24">
            <LogsSection />
          </Section>

          <Section>
            <QuoteAndVisitor />
          </Section>

          <Footer />
        </div>
      </main>
    </>
  );
}
