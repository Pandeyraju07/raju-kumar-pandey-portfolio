export type ProjectCaseStudy = {
  domain: string;
  role: string;
  problem: string;
  solution: string;
  architectureSummary: string;
  architectureNodes: {
    name: string;
    type: "client" | "gateway" | "backend" | "messaging" | "database" | "external";
    technology: string;
    description: string;
  }[];
  engineeringDecisions: {
    decision: string;
    reason: string;
    impact: string;
  }[];
  keyFeatures: string[];
  challenges: string[];
  outcome: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  domain: string;
  subtitle: string;
  summary: string;
  description: string;
  coverImage: string;
  gallery: string[];
  technologies: string[];
  featured: boolean;
  mediaLayout: "phone" | "wide";
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: ProjectCaseStudy;
};

export const PROJECTS: Project[] = [
  {
    id: "hrms-platform",
    slug: "enterprise-hrms-platform",
    title: "Emerald HRMS Platform",
    domain: "Enterprise Human Resource Management",
    subtitle: "Enterprise HR Management Platform",
    summary:
      "Enterprise HR management platform powering employee lifecycle, attendance, leave regularization, and payroll configuration with Spring Boot REST APIs and a companion Kotlin Android app.",
    description:
      "Engineered the core backend services and mobile application workflows for an enterprise Human Resource Management System. The platform unifies employee onboarding, attendance tracking with shift and location context, leave applications, payroll rules, asset allocations, and role-governed administrative controls.",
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
      "Spring Security",
      "Spring Data JPA",
      "MySQL",
      "JWT",
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Retrofit",
      "Swagger/OpenAPI",
    ],
    featured: true,
    mediaLayout: "phone",
    liveUrl: "/demos/hrms",
    caseStudy: {
      domain: "Enterprise Human Resource Management",
      role: "Backend & Android Engineer (APIs, Security, Android Integration)",
      problem:
        "Enterprise organizations struggled with fragmented HR workflows spread across spreadsheets, legacy payroll tools, and disjointed attendance records, leading to payroll errors, security vulnerabilities, and slow employee approvals.",
      solution:
        "Architected a centralized, modular Spring Boot platform with stateless JWT authentication, fine-grained RBAC, and standardized REST endpoints. Delivered an accompanying Android app built with Kotlin, MVVM, and Jetpack Compose for seamless employee self-service.",
      architectureSummary:
        "Client (Kotlin Android App) → REST APIs with OpenAPI Specs → Spring Security (JWT / RBAC Filter) → Multi-Module Controller & Service Layer → Spring Data JPA / Hibernate → MySQL Relational Database.",
      architectureNodes: [
        {
          name: "Android Mobile Client",
          type: "client",
          technology: "Kotlin / Jetpack Compose / MVVM",
          description: "Employee self-service UI for attendance, leave submission, and profile management.",
        },
        {
          name: "API Gateway & Security",
          type: "gateway",
          technology: "Spring Security 6 / JWT",
          description: "Stateless token verification, role evaluator filters, and request validation.",
        },
        {
          name: "HRMS Business Services",
          type: "backend",
          technology: "Java 17 / Spring Boot",
          description: "Modules for employee profiles, shifts, leave calculation, and payroll processing.",
        },
        {
          name: "Relational Persistence",
          type: "database",
          technology: "MySQL / Spring Data JPA",
          description: "Transactional schema with normalized employee, attendance, and payroll records.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Stateless JWT with Role Hierarchy",
          reason: "Needed secure, scalable authorization across web admins and mobile users without server session state.",
          impact: "Eliminated session memory overhead on the server and enabled instant permission validation.",
        },
        {
          decision: "Strict DTO Boundaries with Jakarta Validation",
          reason: "Direct entity binding in controllers risked exposing private columns and accepting invalid payroll data.",
          impact: "Zero schema leakage and automated rejection of malformed payroll/attendance payloads.",
        },
        {
          decision: "MVVM with StateFlow & Retrofit on Android",
          reason: "Separating UI rendering from network operations ensured predictable screen state during network drops.",
          impact: "Fluid user experience with offline feedback and robust retry handling.",
        },
      ],
      keyFeatures: [
        "Secure mobile login with OTP verification and biometric-ready token handling",
        "Role-aware dashboard supporting Employee, Manager, and HR Admin access levels",
        "Attendance check-in/out capturing shift timing, geolocation, and history",
        "Department, designation, band, and role management with status toggles",
        "Leave entitlement calculation, regularization requests, and multi-tier approval chains",
        "Comprehensive payroll configuration, salary components, and audit logging",
      ],
      challenges: [
        "Enforcing consistent role authorizations across 40+ HR endpoints without code duplication",
        "Calculating complex shift regularization rules across differing employee tiers",
        "Synchronizing Android client UI state during intermittent connectivity in field environments",
      ],
      outcome:
        "Shipped a unified enterprise platform successfully replacing legacy spreadsheets with structured, auditable HR and payroll operations.",
    },
  },
  {
    id: "prepaid-card-platform",
    slug: "enterprise-prepaid-card-platform",
    title: "Emerald Prepaid Card Platform",
    domain: "FinTech & Card Issuance",
    subtitle: "Enterprise Prepaid Card & FinTech Platform",
    summary:
      "High-throughput prepaid card management engine supporting bulk lot generation, card lifecycle operations, wallet double-entry accounting, and asynchronous RabbitMQ event pipelines.",
    description:
      "Engineered backend solutions for prepaid card issuance, wallet balance operations, merchant onboarding, product BIN configurations, and complete card lifecycle management. Integrated asynchronous message queues with RabbitMQ for event processing and third-party card provider communication.",
    coverImage: "/images/projects/prepaid/prepaid-dashboard.png",
    gallery: [
      "/images/projects/prepaid/prepaid-splash.png",
      "/images/projects/prepaid/prepaid-login.png",
      "/images/projects/prepaid/prepaid-dashboard.png",
      "/images/projects/prepaid/prepaid-lot-request.png",
    ],
    technologies: [
      "Java 17",
      "Spring Boot",
      "RabbitMQ",
      "MySQL",
      "Spring Data JPA",
      "REST APIs",
      "JWT",
      "Docker",
      "Audit Logging",
      "Kotlin",
    ],
    featured: true,
    mediaLayout: "phone",
    liveUrl: "/demos/prepaid",
    caseStudy: {
      domain: "FinTech & Card Issuance",
      role: "Java Backend Engineer (Card Lifecycle, Messaging, Security, Integrations)",
      problem:
        "Managing bulk corporate card issuance, dynamic limit allocations, and third-party issuer sync required guaranteed transaction consistency and non-blocking asynchronous event processing.",
      solution:
        "Designed a decoupled Spring Boot backend with RabbitMQ event queues for card lot approvals and notification dispatches, atomic database transactions for wallet operations, and secure third-party provider integrations.",
      architectureSummary:
        "Client App → Secured REST API → Spring Boot Core Services → RabbitMQ Topic Exchange (Async approvals/notifications) → MySQL Relational DB + External Card Network APIs.",
      architectureNodes: [
        {
          name: "Cardholder & Corporate App",
          type: "client",
          technology: "Kotlin / Retrofit",
          description: "Mobile interface for wallet balances, lot request tracking, and card activations.",
        },
        {
          name: "Card Management Service",
          type: "backend",
          technology: "Spring Boot / Java 17",
          description: "Core business logic for BIN allocations, lot lifecycle, and limit management.",
        },
        {
          name: "RabbitMQ Event Broker",
          type: "messaging",
          technology: "RabbitMQ / AMQP",
          description: "Asynchronous queues for card creation events, webhook notifications, and approvals.",
        },
        {
          name: "Transactional Database",
          type: "database",
          technology: "MySQL 8.0 / JPA",
          description: "ACID-compliant storage for card inventory, wallet ledger, and audit history.",
        },
        {
          name: "External Card Provider",
          type: "external",
          technology: "REST APIs / Webhooks",
          description: "Third-party payment processor for physical/virtual card printing and network routing.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "RabbitMQ for Asynchronous Approval Workflows",
          reason: "Card lot generation involves thousands of records and external API calls that would timeout synchronous HTTP requests.",
          impact: "Zero HTTP gateway timeouts and guaranteed delivery with retry and Dead-Letter Exchange (DLX) policies.",
        },
        {
          decision: "Optimistic Locking on Wallet Ledgers",
          reason: "Concurrent balance top-ups and deductions risked race conditions and dirty reads.",
          impact: "Guaranteed balance integrity under concurrent transactions without heavy table-level database locks.",
        },
        {
          decision: "Comprehensive Audit Log Interceptors",
          reason: "Financial compliance required immutable tracing of every status transition and limit change.",
          impact: "Full auditability of every card state change with actor identity and timestamp.",
        },
      ],
      keyFeatures: [
        "Secure customer & corporate authentication with OTP and session protection",
        "Real-time wallet balance overview with debit, credit, and transaction history",
        "Bulk card lot generation with BIN allocation, product tiering, and batch tracking",
        "End-to-end card lifecycle state machine (Generated → Dispatched → Assigned → Active → Blocked)",
        "Asynchronous event dispatching via RabbitMQ for notifications and status synchronization",
        "Granular audit trails and centralized exception logging for operational reliability",
      ],
      challenges: [
        "Coordinating multi-tier approvals without stalling client UI responsiveness",
        "Handling edge cases and transient network failures when communicating with external card issuer APIs",
        "Maintaining high-throughput database operations during bulk card lot inserts",
      ],
      outcome:
        "Delivered a robust, high-reliability card management engine capable of processing high-volume card lot operations and wallet transactions seamlessly.",
    },
  },
  {
    id: "emerald-loans-app",
    slug: "emerald-loans-app",
    title: "Emerald Loans",
    domain: "Digital Lending & NBFC",
    subtitle: "NBFC Digital Lending Client App",
    summary:
      "Borrower-facing Android client featuring secure OTP onboarding, dynamic loan eligibility assessment, real-time application tracking, and an interactive EMI calculator.",
    description:
      "Designed and developed the Emerald Loans Android application for retail and SME borrowers. Engineered using modern Android development practices (Kotlin, Jetpack Compose, MVVM, Coroutines, and Material Design 3) integrated with secured Spring Boot lending APIs.",
    coverImage: "/images/projects/android/android-home.png",
    gallery: [
      "/images/projects/android/android-login.png",
      "/images/projects/android/android-home.png",
      "/images/projects/android/android-eligibility.png",
      "/images/projects/android/android-emi.png",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM Architecture",
      "Retrofit 2",
      "Kotlin Coroutines",
      "LiveData / StateFlow",
      "Material Design 3",
      "REST APIs",
    ],
    featured: true,
    mediaLayout: "phone",
    liveUrl: "/demos/emerald-loans",
    caseStudy: {
      domain: "Digital Lending & NBFC",
      role: "Android Engineer (Mobile Architecture, UI/UX, API Integration)",
      problem:
        "Borrowers often faced cumbersome, opaque loan applications requiring excessive manual documentation, resulting in high application abandonment rates.",
      solution:
        "Engineered an intuitive Material 3 Android app with frictionless OTP authentication, dynamic eligibility self-checks, and an interactive principal-versus-interest EMI simulator.",
      architectureSummary:
        "Jetpack Compose UI → ViewModel with StateFlow → Repository Layer → Retrofit OkHttp Client → Spring Boot NBFC Lending REST APIs.",
      architectureNodes: [
        {
          name: "Compose Presentation Layer",
          type: "client",
          technology: "Jetpack Compose / Material 3",
          description: "Declarative, reactive UI screens for login, eligibility, and EMI simulation.",
        },
        {
          name: "ViewModel & Business State",
          type: "client",
          technology: "Android Architecture Components",
          description: "Manages UI state, form validations, and asynchronous Coroutine dispatches.",
        },
        {
          name: "Network & Repository",
          type: "client",
          technology: "Retrofit 2 / OkHttp / Moshi",
          description: "Handles JWT token attachment, API error mapping, and network retries.",
        },
        {
          name: "Lending Backend Services",
          type: "backend",
          technology: "Spring Boot / MySQL",
          description: "Underwriting evaluation APIs, loan ledger, and KYC validation engines.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Repository Pattern with Clean Separation",
          reason: "Decoupled data access from UI screens, enabling isolated unit testing of ViewModel logic.",
          impact: "High code maintainability and testability with zero network code in Composables.",
        },
        {
          decision: "Interactive Client-Side EMI Engine with Server Sync",
          reason: "Users needed real-time feedback while adjusting sliders without firing network requests on every tick.",
          impact: "Sub-millisecond interactive calculations with server-side validation upon final submission.",
        },
      ],
      keyFeatures: [
        "OTP-based authentication with auto-fill and countdown timer management",
        "Dynamic loan eligibility form with instant pre-qualification feedback",
        "Interactive EMI calculator breaking down principal, interest, and amortized schedule",
        "Real-time application status tracker with milestone progression indicators",
        "Material 3 design system adhering to accessibility and dark/light contrast guidelines",
      ],
      challenges: [
        "Maintaining accurate financial calculations between client-side sliders and backend rounding rules",
        "Ensuring smooth 60fps animations across complex EMI charts on budget Android devices",
      ],
      outcome:
        "Shipped a polished, production-ready borrower mobile app simplifying loan applications and empowering users with transparent EMI planning.",
    },
  },
  {
    id: "nbfc-admin-app",
    slug: "nbfc-admin-app",
    title: "NBFC Admin",
    domain: "Financial Operations & RBAC",
    subtitle: "NBFC Operations & RBAC Console",
    summary:
      "Admin Android console enabling operations teams to review loan portfolios, approve disbursements, manage user privileges, and enforce role-based access control on mobile.",
    description:
      "Engineered the NBFC Admin mobile application for credit officers, branch managers, and system administrators. Provides role-governed operations summaries, disbursement approval queues, and module-level permission controls.",
    coverImage: "/images/projects/android/android-operations.png",
    gallery: [
      "/images/projects/android/android-operations.png",
      "/images/projects/android/android-roles.png",
      "/images/projects/android/android-home.png",
      "/images/projects/android/android-login.png",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Retrofit",
      "Coroutines",
      "RBAC",
      "Material Design 3",
      "Spring Boot APIs",
    ],
    featured: true,
    mediaLayout: "phone",
    liveUrl: "/demos/nbfc-admin",
    caseStudy: {
      domain: "Financial Operations & RBAC",
      role: "Android Engineer (Admin UI, Security, RBAC Integration)",
      problem:
        "Branch managers and credit officers frequently needed to authorize high-priority loan disbursements while away from their desks without compromising security or audit requirements.",
      solution:
        "Developed a dedicated, highly secure NBFC Admin Android console with strict RBAC enforcement matching backend authorization scopes, operational metric summaries, and approval controls.",
      architectureSummary:
        "Admin Client (Jetpack Compose) → Authenticated Gateway → Role-Specific Backend APIs → Spring Security Authority Evaluators → MySQL Audit DB.",
      architectureNodes: [
        {
          name: "Admin Mobile Interface",
          type: "client",
          technology: "Kotlin / Jetpack Compose",
          description: "Dense operational summaries, role privilege matrices, and approval buttons.",
        },
        {
          name: "Role Evaluator & Auth Interceptor",
          type: "gateway",
          technology: "Retrofit Authenticator / JWT",
          description: "Enforces role claims and auto-clears sessions upon authorization expiry.",
        },
        {
          name: "Admin Backend Services",
          type: "backend",
          technology: "Spring Boot / Java 17",
          description: "Portfolio management APIs, disbursement triggers, and role management.",
        },
      ],
      engineeringDecisions: [
        {
          decision: "Dynamic UI Composition Based on Role Claims",
          reason: "Different roles (Credit Officer vs Admin) require completely different module visibility.",
          impact: "Zero accidental exposure of privileged actions and unified binary for all operational tiers.",
        },
        {
          decision: "Mandatory Reason Prompts for Disapproval/Overrides",
          reason: "Regulatory compliance required clear justification on rejected loan applications.",
          impact: "Full operational accountability with audit trail recorded directly in backend databases.",
        },
      ],
      keyFeatures: [
        "Executive operations dashboard showing total disbursed capital and pending review queues",
        "Role management module with module-level toggle controls (View, Edit, Approve)",
        "Secure admin login with credential encryption and session auto-invalidation",
        "Disbursement authorization workflow with confirmation modal and pin security",
        "Material Design 3 dark/light responsive interface optimized for readability",
      ],
      challenges: [
        "Presenting complex financial data tables cleanly on compact mobile viewports",
        "Aligning mobile permission matrices with backend Spring Security method-level authorities",
      ],
      outcome:
        "Delivered a secure administrative mobile console that accelerated loan review turnaround times while maintaining strict compliance.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
