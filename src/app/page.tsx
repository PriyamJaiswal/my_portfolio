import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ScrollVisualFX } from "@/components/layout/ScrollVisualFX";
import { MagneticCursor } from "@/components/layout/MagneticCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { GithubActivitySection } from "@/components/sections/GithubActivitySection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ContactSection } from "@/components/sections/ContactSection";

/**
 * Portfolio landing page ordered strictly:
 * Preloader > Hero > About > Skills > Projects > GitHub Contributions > Achievements > Experience & Journey > Contact > Footer
 * (Education is hosted on its own dedicated `/education` route.)
 */
export default function HomePage() {
  return (
    <>
      <div aria-hidden="true" className="noise-overlay" />
      <ScrollVisualFX />
      <Preloader />
      <ScrollProgress />
      <MagneticCursor />
      <Navbar />

      <main id="main-content" className="relative z-10 overflow-x-hidden">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <GithubActivitySection />
        <AchievementsSection />
        <JourneySection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
