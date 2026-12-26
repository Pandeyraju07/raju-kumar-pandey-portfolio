import type { ProjectCaseStudy } from '../types/portfolio';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    "id": "aeps-dmt-upi",
    "number": "01",
    "title": "AePS, DMT and UPI to Cash Platform",
    "subtitle": "Assisted banking and payments for retail partners",
    "role": "Sole Android Developer, Backend Contributor",
    "duration": "Sep 2026 – Present",
    "category": "Fintech & Payments",
    "tagline": "A payments platform for cash withdrawal, deposits, money transfer and UPI to cash. I built the Android app from scratch and contributed to the Spring Boot backend.",
    "stack": [
      "Java",
      "Spring Boot",
      "MySQL",
      "OpenAPI",
      "Kotlin",
      "Jetpack Compose",
      "Hilt",
      "Retrofit",
      "Coroutines"
    ],
    "metrics": [
      {
        "label": "REST endpoints integrated",
        "value": "400+"
      },
      {
        "label": "Automated tests",
        "value": "200+"
      },
      {
        "label": "Gradle modules",
        "value": "19"
      },
      {
        "label": "Onboarding flow",
        "value": "5 steps"
      }
    ],
    "previewType": "highlights",
    "highlights": [
      "AePS withdrawal, deposit, balance and mini statement",
      "UPI to Cash with QR and live payment status",
      "DMT over IMPS and NEFT with OTP confirmation",
      "Fingerprint and two-factor login"
    ],
    "problem": "Retail partners need one app for AePS, money transfer and UPI cash withdrawal, and payments can be pending, duplicated or timed out.",
    "approach": "Built the Android app in Kotlin with MVVM and Hilt, and wrote the OpenAPI specification for the UPI QR and payment status APIs.",
    "architecture": "A 19-module Gradle project in Kotlin with Jetpack Compose, working with Spring Boot services and MySQL.",
    "security": "Fingerprint and two-factor login, role-based access to payment screens and automatic session timeout.",
    "engineeringChallenges": "Extended the API sandbox to simulate pending, duplicate and timed-out payments so failures can be tested safely.",
    "outcomes": "Delivered AePS, DMT and UPI cash withdrawal flows with history, receipts and reports, covered by 200+ automated tests.",
    "tags": [
      "AePS",
      "DMT",
      "UPI",
      "Android",
      "Spring Boot"
    ]
  },
  {
    "id": "veylo-hrms",
    "number": "02",
    "title": "Veylo HRMS",
    "subtitle": "Multi-tenant HRMS, backend and Android app",
    "role": "Sole Creator",
    "duration": "Nov 2026 – Present",
    "category": "HRMS & Microservices",
    "tagline": "A multi-tenant HRMS I designed and built from scratch for employees, attendance, leave, shifts, payroll and expenses.",
    "stack": [
      "Java 21",
      "Spring Boot 3",
      "Spring Cloud",
      "MySQL",
      "RabbitMQ",
      "Flyway",
      "Docker",
      "Kotlin",
      "Jetpack Compose"
    ],
    "metrics": [
      {
        "label": "Domain microservices",
        "value": "17"
      },
      {
        "label": "REST endpoints",
        "value": "270+"
      },
      {
        "label": "Backend tests",
        "value": "500+"
      },
      {
        "label": "Databases",
        "value": "One per service"
      }
    ],
    "previewType": "highlights",
    "highlights": [
      "Spring Cloud Gateway and Eureka",
      "Transactional outbox and dead-letter queues",
      "Face check-in with on-device liveness detection",
      "GPS geofencing for attendance"
    ],
    "problem": "An HRMS must keep each company’s data separate while attendance, leave, shifts and payroll stay in step.",
    "approach": "Split the product into domain microservices, each with its own MySQL database, communicating through RabbitMQ events.",
    "architecture": "17 domain microservices behind Spring Cloud Gateway and Eureka, with Flyway migrations and Docker.",
    "security": "AES-256-GCM encrypted face templates, on-device liveness detection and GPS geofencing for check-in.",
    "engineeringChallenges": "Prevented lost or duplicate events using a transactional outbox, idempotent consumers and dead-letter queues.",
    "outcomes": "270+ REST endpoints and 500+ backend tests, with builds, tests, secret scanning and vulnerability checks in GitHub Actions.",
    "tags": [
      "HRMS",
      "Microservices",
      "RabbitMQ",
      "Android",
      "Spring Cloud"
    ]
  },
  {
    id: 'emerald-hrms',
    number: '03',
    title: 'Enterprise HRMS Platform',
    subtitle: 'Centralized Human Resource & Enterprise Workforce Management Platform',
    role: 'Backend & Android Developer',
    duration: '2025 – Present',
    category: 'Workforce & Enterprise Software',
    tagline: 'Engineered a centralized Human Resource Management System supporting employee onboarding, attendance, leave, payroll, shift scheduling, asset tracking, banking information, work history, and employee self-service workflows.',
    stack: ['Java 17', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'MySQL', 'JWT Authentication', 'Bean Validation', 'Kotlin', 'Jetpack Compose', 'MVVM', 'Retrofit 2', 'Swagger/OpenAPI'],
    metrics: [
      { label: 'API Endpoints', value: '100+' },
      { label: 'Modules Delivered', value: '8 Core' },
      { label: 'Authentication', value: 'JWT + RBAC' },
      { label: 'Architecture', value: 'Clean Multi-Module' },
    ],
    previewType: 'browser',
    problem: 'Enterprise workforce management required a unified, tamper-proof backend capable of orchestrating multi-tier approvals, dynamic salary structures, attendance logging, and shift schedules with strict role separation between employees, managers, and system administrators.',
    approach: 'Engineered a secure multi-module Spring Boot backend architecture implementing stateless JWT authentication, role-based authorization, centralized exception handling, reusable validation components, DTO mapping, and standardized API response envelopes.',
    architecture: 'Clean multi-module Spring Boot architecture utilizing Spring Security filter chains, Spring Data JPA with dynamic Specifications for composite search queries, and HikariCP connection pooling connected to MySQL 8 with indexed relational tables.',
    security: 'HMAC-SHA512 stateless JWT token authentication with method-level `@PreAuthorize` access control. Granular permission checks across employee self-service and executive payroll tiers with BCrypt password hashing and audit logging.',
    engineeringChallenges: 'Ensured accurate payroll ledger computations with complex deduction structures and attendance shift overlays without transaction deadlocks through `@Transactional(isolation = Isolation.READ_COMMITTED)` and indexed database constraints.',
    outcomes: 'Delivered 100+ fully documented OpenAPI/Swagger endpoints seamlessly integrated with both web administrative dashboards and native Kotlin Android mobile applications.',
    tags: ['HRMS', 'Payroll', 'Attendance', 'Leave Management', 'Employee Onboarding', 'Shift Scheduling', 'Asset Tracking', 'Banking Info']
  },
  {
    id: 'emerald-prepaid-card',
    number: '04',
    title: 'Enterprise Prepaid Card Management Platform',
    subtitle: 'Card Issuance, Lifecycle Management & Asynchronous Event Processing',
    role: 'Java Backend Developer',
    duration: '2025 – Present',
    category: 'Fintech & Card Infrastructure',
    tagline: 'Built backend solutions supporting prepaid card issuance, wallet operations, merchant onboarding, product configuration, business entities, and complete card lifecycle management with RabbitMQ event-driven processing.',
    stack: ['Java 17', 'Spring Boot', 'RabbitMQ', 'Spring Data JPA', 'Hibernate', 'MySQL', 'REST APIs', 'JWT', 'Audit Logging', 'Docker'],
    metrics: [
      { label: 'Card Lifecycle', value: '100% Automated' },
      { label: 'Message Broker', value: 'RabbitMQ' },
      { label: 'Data Integrity', value: 'ACID Verified' },
      { label: 'Ledger Model', value: 'Double-Entry' },
    ],
    previewType: 'system',
    problem: 'Prepaid card issuance and transaction processing require strict audit trails, real-time balance authorizations, third-party provider API integrations, and non-blocking asynchronous batch card provisioning for enterprise card lots.',
    approach: 'Designed event-driven processing using RabbitMQ for transaction notifications, approval workflows, and asynchronous communication between enterprise services. Integrated external prepaid card provider APIs with secure authentication and centralized error handling.',
    architecture: 'Spring Boot REST backend communicating via RabbitMQ direct exchanges and Dead Letter Queues (DLQ). Background worker listeners consume card lot provisioning tasks and persist state changes to MySQL with strict transaction rollback boundaries.',
    security: 'Full payload signature validation, encrypted API credential storage, tokenized card identifier masking, and immutable append-only audit logging for all wallet balance mutations.',
    engineeringChallenges: 'Handled high-volume concurrent card lot generation requests without thread exhaustion by offloading batch operations to RabbitMQ consumers with manual acknowledgment (ACK/NACK) protocols.',
    outcomes: 'Optimized business workflows for card activation, replacement, blocking, cancellation, wallet loading, and transaction processing through modular service design and scalable REST APIs.',
    tags: ['Prepaid Card', 'RabbitMQ', 'Card Issuance', 'Card Lifecycle', 'Merchant Onboarding', 'Wallet Operations', 'Audit Logging', 'Third-Party Integration']
  },
  {
    id: 'enterprise-android-apps',
    number: '05',
    title: 'Enterprise Android Applications',
    subtitle: 'Native Mobile Client Suite for HRMS, Expense & Financial Platforms',
    role: 'Android Developer',
    duration: '2025 – Present',
    category: 'Native Mobile Engineering',
    tagline: 'Designed and developed Android applications for HRMS, Expense Management, Prepaid Card, and NBFC Loan platforms using modern Android architecture, Kotlin, Jetpack Compose, and MVVM.',
    stack: ['Kotlin', 'Jetpack Compose', 'MVVM Architecture', 'Retrofit 2', 'Coroutines', 'LiveData', 'ViewModel', 'XML', 'Material Design 3', 'Android SDK'],
    metrics: [
      { label: 'Architecture', value: 'MVVM + Clean' },
      { label: 'UI Toolkit', value: 'Compose + XML' },
      { label: 'Async Engine', value: 'Coroutines' },
      { label: 'Design System', value: 'Material 3' },
    ],
    previewType: 'mobile',
    problem: 'Mobile field employees and executives required high-performance, offline-resilient mobile applications for attendance check-ins, leave requests, expense receipt uploads, and real-time wallet tracking.',
    approach: 'Built reusable UI components following Material Design 3 guidelines. Integrated secure REST APIs, implemented offline validation, session management, and real-time data synchronization using Kotlin Coroutines and Retrofit 2.',
    architecture: 'MVVM architecture with Repository Pattern, ViewModel, LiveData, StateFlow, Coroutines, and Retrofit with OkHttp interceptors for automatic JWT token refresh and error handling.',
    security: 'EncryptedSharedPreferences for secure JWT storage, biometric authentication hooks, and strict SSL pinning against backend Spring Boot API gateways.',
    engineeringChallenges: 'Maintained smooth 60fps rendering across heterogeneous Android devices while handling large multipart expense receipt uploads using background Coroutine dispatchers.',
    outcomes: 'Delivered intuitive, responsive Android applications with unified design consistency across HRMS, Expense, and Card management modules.',
    tags: ['Android', 'Kotlin', 'Jetpack Compose', 'MVVM', 'Retrofit', 'Coroutines', 'Material 3', 'Mobile Backend Integration']
  },
  {
    id: 'nbfc-digital-lending',
    number: '06',
    title: 'NBFC Digital Lending & Admin Platform',
    subtitle: 'Loan Application, KYC Verification & Credit Underwriting Platform',
    role: 'Backend & Android Developer',
    duration: '2025 – Present',
    category: 'Fintech & Lending Systems',
    tagline: 'Digital loan underwriting and administrative platform featuring OTP verification, credit eligibility calculation, EMI amortization schedules, and loan disbursement tracking.',
    stack: ['Java 17', 'Spring Boot', 'Kotlin', 'MySQL', 'Spring Security', 'REST APIs', 'Bean Validation', 'MVVM', 'Jetpack Compose'],
    metrics: [
      { label: 'Workflow', value: 'Automated' },
      { label: 'Underwriting', value: 'Rule-Based' },
      { label: 'Disbursement', value: 'Multi-Stage' },
      { label: 'Role Scopes', value: 'Multi-Tier RBAC' },
    ],
    previewType: 'browser',
    problem: 'Lending workflows required rapid credit scoring, automated EMI calculations, Aadhaar/PAN KYC validation, and administrative oversight to prevent unauthorized loan disbursements.',
    approach: 'Engineered backend business logic for rule-based credit score assessments and mathematical EMI schedule generation, paired with an administrative dashboard and mobile client.',
    architecture: 'Decoupled Spring Boot microservices handling loan eligibility evaluation, document verification, and repayment ledger logging against MySQL 8.',
    security: 'Multi-factor authentication (MFA/OTP), role-based administrative authorization for loan approvals, and strict data masking for applicant financial identifiers.',
    engineeringChallenges: 'Ensured precision rounding and amortization ledger consistency across multi-year repayment terms using Java `BigDecimal` mathematical models.',
    outcomes: 'Streamlined loan applications from customer intake to sanction letter generation with full audit traceability.',
    tags: ['Digital Lending', 'NBFC', 'EMI Calculation', 'KYC Verification', 'Credit Scoring', 'Admin Operations', 'Spring Boot', 'Kotlin']
  }
];
