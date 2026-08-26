export type EngineeringPrinciple = {
  number: string;
  title: string;
  shortSummary: string;
  rationale: string;
  practicalExample: string;
};

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    number: "01",
    title: "Design for maintainability",
    shortSummary: "Clear domain boundaries and explicit contracts outlive clever shortcuts.",
    rationale:
      "Enterprise systems evolve continuously. I structure code into strict layered architectures (Controller → Service → Repository) with decoupled DTOs, ensuring business logic stays isolated from database schemas and transport protocols.",
    practicalExample:
      "Refactored monolithic entity mappings into immutable request/response DTOs with MapStruct, preventing schema leakage and breaking API changes.",
  },
  {
    number: "02",
    title: "Secure by default",
    shortSummary: "Authentication, RBAC, input validation, and audit trails must be baseline requirements.",
    rationale:
      "Security is never an afterthought or an add-on. Every endpoint enforces stateless JWT validation, fine-grained role-based access control, Jakarta Bean Validation, and parameterized queries to eliminate injection risks.",
    practicalExample:
      "Implemented a centralized Spring Security filter chain with custom role evaluators and comprehensive audit logging for sensitive card lifecycle operations.",
  },
  {
    number: "03",
    title: "APIs before abstractions",
    shortSummary: "Strict, predictable API contracts enable independent client velocity.",
    rationale:
      "Whether powering web dashboards or Kotlin Android apps, backends succeed through consistent API design. I standardize RFC 7807 problem details, predictable pagination, and OpenAPI/Swagger documentation.",
    practicalExample:
      "Standardized response envelope schemas across 100+ endpoints, drastically reducing integration defects between backend and Android teams.",
  },
  {
    number: "04",
    title: "Measure before optimizing",
    shortSummary: "Profile query plans and JVM bottlenecks before adding premature complexity.",
    rationale:
      "Performance issues are usually caused by inefficient query access patterns or missing indexes rather than framework overhead. I analyze SQL explain plans, eliminate Hibernate N+1 query traps, and batch database writes.",
    practicalExample:
      "Replaced eager fetch relationships with explicit JOIN FETCH queries and indexed foreign keys on high-volume transaction tables, eliminating latency spikes.",
  },
  {
    number: "05",
    title: "Ship with observability",
    shortSummary: "If a production service cannot be debugged through logs and metrics, it is not ready to ship.",
    rationale:
      "Reliable backend systems require structured JSON logging, MDC correlation IDs, health checks, and graceful error handling so issues can be isolated in seconds without guesswork.",
    practicalExample:
      "Configured ELK stack structured logging with trace IDs across Spring Boot microservices and RabbitMQ message headers for end-to-end request tracking.",
  },
];
