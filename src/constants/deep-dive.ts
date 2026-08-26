export type DeepDiveTopic = {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  highlights: string[];
  codeSnippet?: {
    language: string;
    code: string;
    caption: string;
  };
  technologies: string[];
};

export const DEEP_DIVE_TOPICS: DeepDiveTopic[] = [
  {
    id: "auth-security",
    category: "Security & Access Control",
    title: "Stateless Authentication & Role-Based Access Control (RBAC)",
    subtitle:
      "Enterprise security architecture utilizing Spring Security 6, stateless JWT token filters, hierarchical roles, and Jakarta Bean Validation.",
    highlights: [
      "Stateless security filter chain intercepting incoming bearer tokens with custom OncePerRequestFilter",
      "Cryptographic verification of JWT signatures with secret rotation and custom claim extractors",
      "Granular method-level security with @PreAuthorize annotations matching fine-grained authorities",
      "Centralized GlobalExceptionHandler converting AccessDeniedException into standard RFC 7807 problem responses",
    ],
    technologies: ["Spring Security", "JWT", "BCrypt", "Bean Validation", "Java 17"],
  },
  {
    id: "api-design",
    category: "API Architecture & Contracts",
    title: "Contract-First REST API Architecture & DTO Separation",
    subtitle:
      "Design of resilient, forward-compatible RESTful endpoints with strict DTO boundaries, OpenAPI documentation, and unified response envelopes.",
    highlights: [
      "Strict separation of persistence entities from API contracts using MapStruct and immutable DTO records",
      "Standardized API response wrapper: ApiResponse<T> containing timestamp, status code, payload, and error metadata",
      "Automated request validation enforcing constraints on mobile and web payload inputs before service invocation",
      "Living Swagger / OpenAPI documentation enabling parallel development between backend and Android teams",
    ],
    technologies: ["REST APIs", "Spring MVC", "OpenAPI 3.0", "Swagger", "Jackson"],
  },
  {
    id: "database-optimization",
    category: "Data Persistence & Optimization",
    title: "High-Performance JPA/Hibernate & SQL Query Optimization",
    subtitle:
      "Eliminating query bottlenecks, managing database connection pools, and tuning JPA repository access patterns for high transaction volumes.",
    highlights: [
      "Detection and elimination of Hibernate N+1 query traps using JOIN FETCH and entity graphs",
      "Composite index design on frequently filtered columns (e.g. tenant_id, card_status, transaction_date)",
      "Declarative transaction management with @Transactional(readOnly = true) to optimize Hibernate dirty checking",
      "HikariCP connection pool configuration tuned for concurrent request throughput without thread starvation",
    ],
    technologies: ["MySQL", "Spring Data JPA", "Hibernate", "HikariCP", "SQL Tuning"],
  },
  {
    id: "async-messaging",
    category: "Distributed Systems & Messaging",
    title: "Asynchronous Workflows & Event Broker with RabbitMQ",
    subtitle:
      "Decoupling high-latency third-party integrations and batch workflows via durable RabbitMQ queues and topic exchanges.",
    highlights: [
      "Event publication for card lot approvals, push notifications, and audit records offloading request threads",
      "Durable queues, topic exchanges, and routing keys ensuring guaranteed message delivery across services",
      "Dead-Letter Exchange (DLX) implementation for retry mechanisms and poison pill message containment",
      "Asynchronous worker consumers running on dedicated thread pools with manual acknowledgment (ACK/NACK)",
    ],
    technologies: ["RabbitMQ", "Spring AMQP", "Event-Driven", "Docker", "JSON"],
  },
  {
    id: "testing-quality",
    category: "Quality Assurance & Testing",
    title: "Test-Driven Verification with JUnit 5, Mockito & Postman",
    subtitle:
      "Multi-layered testing strategy combining isolated unit tests for core domain logic and automated API regression suites.",
    highlights: [
      "Unit testing service business logic with JUnit 5, AssertJ, and Mockito for isolated dependency mocking",
      "Repository slice testing with @DataJpaTest and in-memory test fixtures validating custom SQL queries",
      "Automated Postman test suites validating HTTP response codes, headers, and payload schema invariants",
      "Load and stress testing with Apache JMeter to identify concurrency bottlenecks and maximum TPS limits",
    ],
    technologies: ["JUnit 5", "Mockito", "Postman", "JMeter", "AssertJ"],
  },
  {
    id: "observability-devops",
    category: "Observability & Infrastructure",
    title: "Production Observability, Docker Containerization & CI/CD",
    subtitle:
      "Structured logging with ELK Stack, containerized deployment pipelines, and environment isolation.",
    highlights: [
      "Structured JSON application logging integrated with Logstash and Elasticsearch for indexed querying",
      "MDC correlation IDs propagated through HTTP headers and asynchronous RabbitMQ messages",
      "Multi-stage Docker builds optimizing production container image sizes and caching build dependencies",
      "Git and Bitbucket CI/CD pipelines automating lint checks, test suite execution, and artifact generation",
    ],
    technologies: ["Docker", "ELK Stack", "Maven", "Git", "Bitbucket", "Linux"],
  },
];
