import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { MagneticCursor } from "@/components/layout/MagneticCursor";
import { ScrollVisualFX } from "@/components/layout/ScrollVisualFX";
import { EducationView } from "@/components/sections/EducationView";

export const metadata: Metadata = {
  title: "Education | Priyam Jaiswal — Software Developer",
  description:
    "Academic background of Priyam Jaiswal (Software Developer): B.Tech in Information Technology at Veer Bahadur Singh Purvanchal University, Core CS coursework, and technical workshops.",
};

export default function EducationPage() {
  return (
    <>
      <div aria-hidden="true" className="noise-overlay" />
      <ScrollVisualFX />
      <ScrollProgress />
      <MagneticCursor />
      <Navbar />

      <main id="main-content" className="relative z-10 overflow-x-hidden">
        <EducationView />
      </main>

      <Footer />
    </>
  );
}
