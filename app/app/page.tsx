import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { ValuesSection } from "@/components/landing/ValuesSection";
import { LearningPathsSection } from "@/components/landing/LearningPathsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ValuesSection />
        <LearningPathsSection />
      </main>
    </div>
  );
}
