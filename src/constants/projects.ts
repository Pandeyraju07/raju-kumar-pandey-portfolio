import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "hrms-platform",
    slug: "enterprise-hrms-platform",
    title: "Emerald HRMS Platform",
    summary:
      "Production Emerald HRMS Android app with attendance, leave, expense, and admin modules — backed by Spring Boot APIs.",
    description:
      "Engineered a centralized Human Resource Management System supporting employee onboarding, attendance, leave, payroll, shift scheduling, asset tracking, banking information, work history, and employee self-service workflows. The Android experience includes secure login with OTP verification, a role-aware dashboard, attendance check-in with location context, leave management, and expense control modules.",
    coverImage: "/images/projects/hrms/hrms-roles.png",
    gallery: [
      "/images/projects/hrms/hrms-roles.png",
      "/images/projects/hrms/hrms-departments.png",
      "/images/projects/hrms/hrms-bands.png",
      "/images/projects/hrms/hrms-leave-types.png",
      "/images/projects/hrms/hrms-regularization.png",
      "/images/projects/hrms/hrms-payroll.png",
    ],
    technologies: [
      "Java 17",
      "Spring Boot",
      "Kotlin",
      "MySQL",
      "JWT",
      "MVVM",
      "Retrofit",
      "Jetpack Compose",
      "Swagger/OpenAPI",
    ],
    featured: true,
    mediaLayout: "phone",
    caseStudy: {
      problem:
        "Enterprise teams needed a unified HR platform covering onboarding through payroll with secure access for multiple roles and mobile self-service.",
      solution:
        "Designed a secure multi-module backend with JWT authentication, role-based authorization, centralized exception handling, and reusable validation components, paired with Android modules for employee workflows.",
      architecture:
        "Multi-module Spring Boot services with standardized DTOs and API responses, Swagger/OpenAPI documentation, and Kotlin Android clients using MVVM, Retrofit, Coroutines, XML, and Jetpack Compose.",
      challenges: [
        "Keeping authorization consistent across HR modules and mobile clients",
        "Standardizing API contracts for frontend and Android consumers",
        "Maintaining reusable service layers without duplicating domain logic",
      ],
      role: "Backend & Android contributor — APIs, security, Android module integration",
      features: [
        "Secure login with OTP verification",
        "Role-aware dashboard with admin, expense, and leave modules",
        "Attendance check-in/out with shift, location, and history",
        "Role, department, and band management with status controls",
        "Leave types, regularization requests, and payroll configuration",
        "JWT + RBAC security model with Swagger/OpenAPI docs",
      ],
    },
  },
  {
    id: "prepaid-card-platform",
    slug: "enterprise-prepaid-card-platform",
    title: "Emerald Prepaid Card Platform",
    summary:
      "Emerald Prepaid App for wallet ops, card lot generation, dispatch, and lifecycle management — powered by Spring Boot and RabbitMQ.",
    description:
      "Built backend solutions supporting prepaid card issuance, wallet operations, merchant onboarding, product configuration, business entities, and complete card lifecycle management. The Android experience includes secure customer/corporate login with OTP, wallet balance overview, lot creation, dispatch requests, card assignment, and bulk lot generation workflows.",
    coverImage: "/images/projects/prepaid/prepaid-dashboard.png",
    gallery: [
      "/images/projects/prepaid/prepaid-splash.png",
      "/images/projects/prepaid/prepaid-login.png",
      "/images/projects/prepaid/prepaid-dashboard.png",
      "/images/projects/prepaid/prepaid-lot-request.png",
    ],
    technologies: [
      "Spring Boot",
      "RabbitMQ",
      "MySQL",
      "REST APIs",
      "JWT",
      "Kotlin",
      "Audit Logging",
    ],
    featured: true,
    mediaLayout: "phone",
    caseStudy: {
      problem:
        "Businesses required reliable prepaid card issuance, wallet loading, and lifecycle operations with asynchronous approvals and third-party provider integration.",
      solution:
        "Implemented modular Spring Boot services with RabbitMQ-driven workflows for notifications and approvals, plus secure integration with external prepaid card provider APIs and a Kotlin Android client for card operations.",
      architecture:
        "Event-driven backend with RabbitMQ for transaction notifications and approval pipelines, modular services for card lifecycle states, and centralized validation, authentication, and error handling.",
      challenges: [
        "Coordinating asynchronous approval and notification pipelines",
        "Integrating external prepaid provider APIs securely",
        "Supporting high-volume card and wallet transaction flows",
      ],
      role: "Backend engineer — card lifecycle APIs, messaging, and provider integrations",
      features: [
        "Secure login with OTP for customer and corporate users",
        "Wallet balance, credit, debit, and transaction overview",
        "Bulk card lot generation with BIN and product selection",
        "Dispatch requests, card assignment, and personalized card flows",
        "RabbitMQ event-driven processing",
        "Audit logging and centralized error handling",
      ],
    },
  },
  {
    id: "enterprise-android-apps",
    slug: "enterprise-android-applications",
    title: "Enterprise Android Applications",
    summary:
      "Emerald NBFC Loan Android app — OTP login, eligibility checks, EMI calculator, operations dashboard, and role management.",
    description:
      "Designed and developed Android applications for HRMS, Expense Management, Prepaid Card, and NBFC Loan platforms using modern Android architecture. The loan experience includes OTP-based login, eligibility forms, EMI planning, operations summary for administrators, and internal role/access management.",
    coverImage: "/images/projects/android/android-home.png",
    gallery: [
      "/images/projects/android/android-login.png",
      "/images/projects/android/android-home.png",
      "/images/projects/android/android-eligibility.png",
      "/images/projects/android/android-emi.png",
      "/images/projects/android/android-operations.png",
      "/images/projects/android/android-roles.png",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Retrofit",
      "Coroutines",
      "LiveData",
      "ViewModel",
      "Material Design 3",
    ],
    featured: true,
    mediaLayout: "phone",
    caseStudy: {
      problem:
        "Multiple enterprise domains needed consistent, reliable mobile experiences with secure API integration and maintainable UI architecture.",
      solution:
        "Built reusable Material Design 3 components and MVVM-based Android modules with Retrofit, Coroutines, session management, and offline validation.",
      architecture:
        "MVVM with Repository Pattern, ViewModel, LiveData, Coroutines, and Retrofit; reusable UI components shared across HRMS, Expense, Prepaid Card, and NBFC Loan modules.",
      challenges: [
        "Keeping UI consistency across multiple product modules",
        "Managing secure sessions and real-time synchronization",
        "Balancing responsiveness with clean architecture boundaries",
      ],
      role: "Android developer — UI systems, API integration, and architecture",
      features: [
        "OTP login and secure mobile onboarding",
        "Loan eligibility form and application tracking",
        "Interactive EMI calculator with principal/interest breakdown",
        "Operations summary dashboard for administrators",
        "Role management with module-level access controls",
        "MVVM + Repository Pattern with Material Design 3",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
