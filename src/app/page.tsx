import dynamic from "next/dynamic";
import { HeroSection } from "@/features/hero";
import { AboutSection } from "@/features/about";
import { Footer } from "@/features/footer";

const SkillsSection = dynamic(() =>
  import("@/features/skills").then((mod) => mod.SkillsSection),
);
const ExperienceSection = dynamic(() =>
  import("@/features/experience").then((mod) => mod.ExperienceSection),
);
const ProjectsSection = dynamic(() =>
  import("@/features/projects").then((mod) => mod.ProjectsSection),
);
const AchievementsSection = dynamic(() =>
  import("@/features/achievements").then((mod) => mod.AchievementsSection),
);
const GithubSection = dynamic(
  () => import("@/features/github").then((mod) => mod.GithubSection),
  {
    loading: () => (
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-3xl border border-white/8 bg-surface/40" />
      </div>
    ),
  },
);
const ContactSection = dynamic(() =>
  import("@/features/contact").then((mod) => mod.ContactSection),
);

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <AchievementsSection />
      <GithubSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
