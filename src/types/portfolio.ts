export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  role: string;
  duration: string;
  category: string;
  tagline: string;
  stack: string[];
  metrics: ProjectMetric[];
  previewType: 'browser' | 'mobile' | 'system' | 'highlights';
  highlights?: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
  problem: string;
  approach: string;
  architecture: string;
  security: string;
  engineeringChallenges: string;
  outcomes: string;
  tags: string[];
}

export interface ExperienceModule {
  number?: string;
  title: string;
  description: string;
  details?: string[];
  tags: string[];
}

export interface ExperienceRole {
  company: string;
  role: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  bullets: string[];
  stack: string[];
  modules: ExperienceModule[];
}

export interface CapabilitySkill {
  name: string;
  level?: string;
  role?: string;
}

export interface CapabilityCategory {
  category: string;
  description: string;
  skills: CapabilitySkill[];
}

export interface Profile {
  name: string;
  initials?: string;
  title: string;
  headline: string;
  subheadline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  socials: {
    github: string;
    linkedin: string;
    leetcode: string;
    resumeUrl: string;
  };
  metrics: {
    label: string;
    value: string;
    detail: string;
  }[];
  education: {
    degree: string;
    institution: string;
    period: string;
    cgpa: string;
  };
}

export interface RepoHighlight {
  name: string;
  description: string;
  url: string;
  language: string;
  tags: string[];
}

export type RepoItem = RepoHighlight;

export interface ArchitectureNode {
  id: string;
  name?: string;
  label?: string;
  sublabel?: string;
  category?: string;
  tech?: string | string[];
  metrics?: string | Record<string, string>;
  x?: number;
  y?: number;
  role?: string;
  type?: 'client' | 'gateway' | 'security' | 'service' | 'storage' | 'queue';
  technology?: string[];
  description?: string;
  keyResponsibilities?: string[];
  telemetry?: {
    avgLatency: string;
    throughput: string;
    status: 'ACTIVE' | 'SCALING' | 'IDLE';
  };
}

export interface EngineeringPrinciple {
  number: string;
  title: string;
  subtitle?: string;
  tagline?: string;
  description: string;
  practices?: string[];
  keyPractices?: string[];
}
