export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  type: string;
  summary: string;
  technologies: string[];
  achievements: {
    action: string;
    technology: string;
    problem: string;
    impact: string;
    fullText: string;
  }[];
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "emerald-backend",
    role: "Java Backend Developer",
    company: "Emerald Business Ventures Pvt. Ltd.",
    location: "Noida, Uttar Pradesh, India",
    startDate: "May 2025",
    endDate: "Present",
    current: true,
    type: "Full-Time",
    summary:
      "Core backend engineer architecting scalable REST APIs, security models, and event-driven pipelines across enterprise FinTech and HRMS platforms.",
    technologies: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "Hibernate",
      "Spring Data JPA",
      "RabbitMQ",
      "MySQL",
      "Docker",
      "JWT",
      "JUnit 5",
      "Mockito",
      "Bitbucket",
      "ELK Stack",
    ],
    achievements: [
      {
        action: "Architected and delivered",
        technology: "Java 17 & Spring Boot",
        problem: "Multi-module enterprise services requiring cohesive business workflows",
        impact: "Shipped 100+ production REST APIs across HRMS, expense, prepaid card, fleet card, wallet, and merchant entity modules.",
        fullText:
          "Developed and maintained 100+ REST APIs across HRMS, expense, prepaid card, fleet card, wallet, and business entity modules, standardizing request/response DTOs and OpenAPI documentation.",
      },
      {
        action: "Engineered stateless security infrastructure",
        technology: "Spring Security & JWT",
        problem: "Need for granular multi-tenant access control and protection against unauthorized data access",
        impact: "Implemented JWT authentication, Role-Based Access Control (RBAC), Jakarta Bean Validation, audit logging, and centralized RFC 7807 exception handling for enterprise services.",
        fullText:
          "Implemented JWT-based authentication, RBAC, request validation, audit logging, and centralized exception handling for enterprise services, securing critical card lifecycle and HR workflows.",
      },
      {
        action: "Designed asynchronous event processing",
        technology: "RabbitMQ & Spring AMQP",
        problem: "Blocking API requests during third-party card provider communication and multi-tier approval pipelines",
        impact: "Decoupled transaction events, approval workflows, and notification dispatch using durable queues and Dead-Letter Exchanges.",
        fullText:
          "Integrated RabbitMQ for asynchronous event-driven workflows, decoupling high-latency provider integrations, multi-tier approvals, and transaction notification pipelines.",
      },
      {
        action: "Optimized database access and query execution",
        technology: "Spring Data JPA, Hibernate & MySQL",
        problem: "Query latency and Hibernate N+1 overhead under heavy concurrent transactions",
        impact: "Refined JPA repository mappings with JOIN FETCH queries and added strategic composite indexes on high-traffic transaction tables.",
        fullText:
          "Optimized JPA/SQL access patterns for high-volume transaction paths by eliminating N+1 queries, tuning HikariCP connection pools, and indexing filtered columns.",
      },
      {
        action: "Built full-lifecycle card & HR domain engines",
        technology: "Spring Boot, MySQL & REST APIs",
        problem: "Complex multi-state business rules across card issuance and employee management",
        impact: "Delivered backend logic for bulk card lot generation, BIN assignment, merchant onboarding, shift regularization, and payroll computation.",
        fullText:
          "Built backend workflows for employee management, payroll, attendance, leave regularization, card lifecycle operations, merchant onboarding, and business configuration.",
      },
      {
        action: "Established testing and quality pipelines",
        technology: "JUnit 5, Mockito & Postman",
        problem: "Preventing regressions across interconnected enterprise modules",
        impact: "Authored isolated unit and integration test suites, validated edge cases in Postman, and participated in rigorous code reviews.",
        fullText:
          "Authored automated unit tests with JUnit 5 and Mockito, executed API contract tests in Postman, and monitored production logs using the ELK Stack to maintain system stability.",
      },
    ],
  },
];
