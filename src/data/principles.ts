import type { EngineeringPrinciple } from '../types/portfolio';

export const PRINCIPLES: EngineeringPrinciple[] = [
  {
    number: "01",
    title: "DESIGN",
    subtitle: "Clear boundaries & explicit contracts.",
    description: "Software complexity grows exponentially when modules leak internal state. I establish explicit DTO interfaces, strict domain boundaries, and declarative validation at system entry points.",
    keyPractices: [
      "Separation of concerns across Controller, Service, and Repository layers",
      "Explicit API schemas with semantic HTTP codes and RFC 7807 error formats",
      "Domain model isolation from external transport structures"
    ]
  },
  {
    number: "02",
    title: "SECURITY",
    subtitle: "Secure by default.",
    description: "Security is never an afterthought or a final checklist item. Every endpoint verifies identity, checks granular RBAC scopes, sanitizes payloads, and logs auditable events.",
    keyPractices: [
      "Stateless JWT validation filters before request hits business logic",
      "Salted BCrypt password hashing and sensitive data encryption at rest",
      "Zero-Trust model with method-level authorization constraints"
    ]
  },
  {
    number: "03",
    title: "RELIABILITY",
    subtitle: "Predictable behavior under failure.",
    description: "Distributed networks fail, services restart, and third-party APIs timeout. Backend architectures must be resilient through idempotency, transactional rollback, and dead-letter message queues.",
    keyPractices: [
      "Idempotency keys on financial debits, balance transfers, and state mutations",
      "RabbitMQ dead-letter queues with exponential backoff and alert routing",
      "Declarative transaction boundaries with strict isolation levels"
    ]
  },
  {
    number: "04",
    title: "OBSERVABILITY",
    subtitle: "Know what production is doing.",
    description: "When an incident happens in production, logs must explain the timeline clearly. I instrument structured JSON logging, execution timestamps, and centralized request correlation IDs.",
    keyPractices: [
      "Unique trace ID propagation across HTTP requests and message queues",
      "Performance metrics on database query execution times and external calls",
      "Immutable audit tables capturing all privileged administrative changes"
    ]
  },
  {
    number: "05",
    title: "MAINTAINABILITY",
    subtitle: "Code for the next engineer.",
    description: "Code is read ten times more often than it is written. Writing clean Java with SOLID principles, self-documenting method names, and comprehensive unit tests ensures long-term team velocity.",
    keyPractices: [
      "Rigorous adherence to SOLID principles and Clean Architecture",
      "Isolated unit and integration tests using JUnit 5 and Mockito",
      "Self-documenting method signatures and automated OpenAPI specifications"
    ]
  }
];
