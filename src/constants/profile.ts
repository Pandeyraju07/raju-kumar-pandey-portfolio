import type { Education, Stat } from "@/types";

export const PROFILE = {
  name: "Raju Kumar Pandey",
  firstName: "Raju",
  primaryRole: "Java Backend Engineer",
  secondaryRoles: "Spring Boot • Distributed Systems • REST APIs • Android",
  headline: "Java Backend Engineer building systems that scale.",
  supportingCopy:
    "1+ years building production-grade enterprise platforms with Java, Spring Boot, REST APIs, security, messaging, databases, and Android.",
  engineeringStory:
    "Java Backend Engineer building secure, scalable enterprise systems with Spring Boot, while also delivering production Android applications.",
  aboutHeading: "Engineering with a backend-first mindset.",
  summary:
    "I build secure backend services, business workflows, and API-driven enterprise platforms using Java 17 and Spring Boot. My experience spans multi-tenant architectures, asynchronous messaging with RabbitMQ, role-based security, and high-performance database access with MySQL and JPA/Hibernate.",
  aboutExtended:
    "Over the past year, I have engineered core systems across enterprise domains including Human Resource Management (HRMS), Prepaid Card Issuance & Lifecycle, Expense Management, Fleet Card Systems, Digital Wallets, and NBFC lending workflows. I pair strong backend systems knowledge with hands-on Android engineering using Kotlin, Jetpack Compose, MVVM, and Coroutines.",
  location: "Noida, Uttar Pradesh, India",
  availability: "Open to Java Backend Engineering Opportunities",
  domains: [
    {
      title: "Human Resource Management (HRMS)",
      description:
        "Centralized employee lifecycle, attendance check-in with shift context, leave regularizations, multi-tier approval workflows, and payroll configuration.",
      tag: "Enterprise HRMS",
    },
    {
      title: "Prepaid Card Lifecycle & Issuance",
      description:
        "Bulk lot generation, BIN management, card dispatch pipeline, customer KYC mapping, card status lifecycle, and personalized card issuance.",
      tag: "FinTech Platform",
    },
    {
      title: "Digital Wallets & Expense Control",
      description:
        "Double-entry transaction records, wallet credit/debit operations, real-time balance calculations, corporate expense policies, and audit logs.",
      tag: "Financial Operations",
    },
    {
      title: "Fleet Card & Merchant Management",
      description:
        "Merchant onboarding, business entity configurations, merchant terminal limits, and fuel/fleet card allocation rules.",
      tag: "Logistics & Fleet",
    },
    {
      title: "NBFC Lending & Admin Operations",
      description:
        "Borrower onboarding with OTP verification, dynamic loan eligibility engines, interactive EMI calculations, and RBAC-governed admin consoles.",
      tag: "Banking & NBFC",
    },
  ],
} as const;

export const ABOUT_STATS: Stat[] = [
  {
    label: "REST APIs Delivered",
    value: "100+",
    description: "Enterprise endpoints across HRMS, card, wallet & loan platforms",
  },
  {
    label: "Production Experience",
    value: "1+",
    description: "Years engineering enterprise backend platforms & Android apps",
  },
  {
    label: "DSA Problems Solved",
    value: "300+",
    description: "Solved across LeetCode & GeeksforGeeks with data structures focus",
  },
  {
    label: "Academic CGPA",
    value: "7.9",
    description: "B.Tech in Computer Science & Engineering (2021 — 2025)",
  },
];

export const EDUCATION: Education = {
  degree: "Bachelor of Technology (B.Tech.) in Computer Science & Engineering",
  institution: "Modern Institute of Technology & Research Centre",
  location: "Rajasthan, India",
  startDate: "2021",
  endDate: "2025",
  score: "CGPA: 7.9 / 10",
};
