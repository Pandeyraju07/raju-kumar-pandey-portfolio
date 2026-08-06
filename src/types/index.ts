export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  ariaLabel: string;
};

export type SkillCategory =
  | "languages"
  | "backend"
  | "databases"
  | "messaging"
  | "android"
  | "testing"
  | "devops"
  | "concepts";

export type Skill = {
  name: string;
  category: SkillCategory;
  highlight?: boolean;
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  technologies: string[];
  achievements: string[];
};

export type ProjectCaseStudy = {
  problem: string;
  solution: string;
  architecture: string;
  challenges: string[];
  role: string;
  features: string[];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  coverImage: string;
  gallery: string[];
  technologies: string[];
  featured: boolean;
  mediaLayout?: "phone" | "wide";
  githubUrl?: string;
  liveUrl?: string;
  caseStudy: ProjectCaseStudy;
};

export type Achievement = {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  description: string;
};

export type Education = {
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  score: string;
};

export type Stat = {
  label: string;
  value: string;
  description: string;
};

export type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
