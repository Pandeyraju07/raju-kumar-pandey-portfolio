import dynamic from "next/dynamic";
import { HeroSection } from "@/features/hero";
import { AboutSection } from "@/features/about";
import { HowIEngineerSection } from "@/features/philosophy";
import { ExperienceSection } from "@/features/experience";
import { ProjectsSection } from "@/features/projects";
import { EngineeringDeepDiveSection } from "@/features/deep-dive";
import { SkillsSection } from "@/features/skills";
import { AchievementsSection } from "@/features/achievements";
import { ContactSection } from "@/features/contact";
import { Footer } from "@/features/footer";

const GithubSection = dynamic(
  () => import("@/features/github").then((mod) => mod.GithubSection),
  {
    loading: () => (
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-2xl border border-border bg-surface/50" />
      </div>
    ),
  }
);

export default function HomePage() {
  return (
    <main>
      {/* 1. Hero with Interactive Backend Visualizer & Verified Credibility Strip */}
      <HeroSection />

      {/* 2. Engineering Identity & Enterprise Domains */}
      <AboutSection />

      {/* 3. "How I Engineer" 5 Core Principles */}
      <HowIEngineerSection />

      {/* 4. Production Experience with STAR & Tech Ribbon */}
      <ExperienceSection />

      {/* 5. Star Section: Editorial Project Case Studies */}
      <ProjectsSection />

      {/* 6. "Engineering Beyond the UI" Deep Dive */}
      <EngineeringDeepDiveSection />

      {/* 7. Grouped Capability Skills Matrix */}
      <SkillsSection />

      {/* 8. Open Source & GitHub Rhythm */}
      <GithubSection />

      {/* 9. Verified Credentials & Academic Background */}
      <AchievementsSection />

      {/* 10. Contact & Direct Connection Channels */}
      <ContactSection />

      {/* 11. Minimalist Engineering Footer */}
      <Footer />
    </main>
  );
}
