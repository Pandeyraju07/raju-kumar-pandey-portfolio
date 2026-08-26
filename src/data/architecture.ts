import type { ArchitectureNode } from '../types/portfolio';

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'client',
    label: 'Client Layer',
    sublabel: 'Android (Kotlin/Compose) & Web Admin',
    category: 'client',
    description: 'Native Android client built with Jetpack Compose & MVVM alongside web dashboards. Communicates over HTTPS using Retrofit 2 and JSON payloads with JWT authorization headers.',
    tech: ['Kotlin', 'Jetpack Compose', 'Retrofit 2', 'OkHttp', 'Coroutines'],
    metrics: 'TLS 1.3 • HTTP/2 • GZIP Compressed',
    x: 10,
    y: 50
  },
  {
    id: 'security',
    label: 'Spring Security Filter',
    sublabel: 'JWT & RBAC Gatekeeper',
    category: 'security',
    description: 'Intercepts incoming requests, validates HMAC-SHA256 bearer tokens, verifies user permissions against Role-Based Access Control (RBAC) definitions, and prevents unauthorized endpoint access.',
    tech: ['Spring Security', 'JWT (jjwt)', 'BCrypt', 'CORS / CSRF'],
    metrics: '<1.2ms verification • Stateless token inspection',
    x: 35,
    y: 50
  },
  {
    id: 'controllers',
    label: 'REST API Controllers',
    sublabel: 'Spring MVC & DTO Validation',
    category: 'gateway',
    description: 'Exposes 100+ strongly-typed RESTful endpoints. Performs request payload validation using Jakarta Bean Validation (@Valid), handles content negotiation, and maps DTOs to internal command objects.',
    tech: ['Spring MVC', 'Jakarta Validation', 'Jackson', 'OpenAPI 3.0'],
    metrics: '100+ Endpoints • Strict RFC 7807 error responses',
    x: 60,
    y: 30
  },
  {
    id: 'services',
    label: 'Domain Services & Logic',
    sublabel: 'Business Rules & Transactions',
    category: 'service',
    description: 'Orchestrates enterprise workflows including payroll math, card lot allocation, loan underwriting rules, and multi-tier approval chains with declarative @Transactional boundary management.',
    tech: ['Java 17', 'Clean Architecture', 'Domain-Driven Design', 'Spring Context'],
    metrics: 'Zero business logic leakage • Full test isolation',
    x: 60,
    y: 70
  },
  {
    id: 'data',
    label: 'Persistence & MySQL',
    sublabel: 'Spring Data JPA & Hibernate',
    category: 'data',
    description: 'Manages relational schemas, ACID transactions, optimistic locks, and database indexing. Employs HikariCP connection pooling and custom JPQL projection queries for low latency reads.',
    tech: ['MySQL 8.0', 'Hibernate 6', 'Spring Data JPA', 'HikariCP'],
    metrics: 'Indexed lookups • <12ms query execution • Connection pooling',
    x: 88,
    y: 30
  },
  {
    id: 'messaging',
    label: 'RabbitMQ Broker',
    sublabel: 'Async Events & Task Workers',
    category: 'messaging',
    description: 'Decouples heavy background tasks such as batch card lot issuance, email notifications, and audit logging. Features durable queues, dead-letter exchanges (DLX), and manual acknowledgment.',
    tech: ['RabbitMQ', 'AMQP Protocol', 'Spring AMQP', 'Dead Letter Queues'],
    metrics: '10,000 msgs/min • At-least-once delivery • DLQ retry',
    x: 88,
    y: 70
  }
];

export const ARCHITECTURE_CONNECTIONS = [
  { from: 'client', to: 'security', label: 'HTTPS / REST (Bearer JWT)', active: true },
  { from: 'security', to: 'controllers', label: 'Authenticated Context', active: true },
  { from: 'controllers', to: 'services', label: 'Domain Commands & DTOs', active: true },
  { from: 'services', to: 'data', label: 'JPA / SQL Transactions', active: true },
  { from: 'services', to: 'messaging', label: 'AMQP Events (Batch Lots)', active: true }
];
