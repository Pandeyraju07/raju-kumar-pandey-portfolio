import type { Education, Stat } from "@/types";

export const PROFILE = {
  name: "Raju Kumar Pandey",
  firstName: "Raju",
  roles: [
    "Java Backend Developer",
    "Spring Boot Developer",
    "Android Developer",
  ] as const,
  headline:
    "Building scalable enterprise backends and modern Android experiences.",
  motto:
    "Clean architecture, secure APIs, and polished product delivery — every sprint.",
  summary:
    "Java Backend Developer with over one year of experience building scalable enterprise applications using Java 17, Spring Boot, Spring Security, Hibernate, Spring Data JPA, REST APIs, RabbitMQ, and MySQL. Experienced in developing secure backend services, designing business modules, integrating third-party APIs, and optimizing application performance.",
  aboutExtended:
    "Contributed to enterprise platforms including Human Resource Management Systems (HRMS), Prepaid Card Management, Expense Management, Fleet Card Management, Wallet Management, and Android applications. Strong understanding of Object-Oriented Programming (OOP), SOLID Principles, Design Patterns, Microservices, Clean Architecture, JWT Authentication, and Agile software development. Additionally experienced in Android application development using Kotlin, Jetpack Compose, XML, MVVM Architecture, Retrofit, and Coroutines with secure backend integration.",
  location: "Noida, Uttar Pradesh, India",
  availability: "Open to Backend & Android opportunities",
} as const;

export const ABOUT_STATS: Stat[] = [
  {
    label: "REST APIs",
    value: "100+",
    description: "Enterprise APIs delivered across HRMS and card platforms",
  },
  {
    label: "DSA Problems",
    value: "300+",
    description: "Solved across LeetCode and GeeksforGeeks",
  },
  {
    label: "CGPA",
    value: "7.9",
    description: "B.Tech CSE academic performance",
  },
  {
    label: "Experience",
    value: "1+",
    description: "Year building production enterprise systems",
  },
];

export const CAREER_HIGHLIGHTS = [
  "Designed secure JWT + RBAC authentication for enterprise modules",
  "Built event-driven workflows with RabbitMQ across card & HR platforms",
  "Partnered with Android teams to ship Kotlin apps on Spring Boot APIs",
  "Improved SQL/JPA performance for high-volume transaction paths",
] as const;

export const EDUCATION: Education = {
  degree: "Bachelor of Technology (B.Tech.) in Computer Science & Engineering",
  institution: "Modern Institute of Technology & Research Centre",
  location: "Rajasthan",
  startDate: "Nov 2021",
  endDate: "Sept 2025",
  score: "CGPA: 7.9/10",
};
