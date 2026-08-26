import type { CapabilityCategory } from '../types/portfolio';

export const CAPABILITIES_DATA: CapabilityCategory[] = [
  {
    category: 'Backend Development',
    description: 'Enterprise server-side architecture, Spring ecosystem, and secure RESTful services.',
    skills: [
      { name: 'Java 17', level: 'Core Enterprise', role: 'Object-Oriented Programming, Multithreading, Streams API, BigDecimal computations' },
      { name: 'Spring Boot 3', level: 'Production Core', role: 'Microservices architecture, auto-configuration, multi-module enterprise services' },
      { name: 'Spring Security', level: 'Security Core', role: 'Stateless JWT authentication filters, Role-Based Access Control (RBAC), BCrypt' },
      { name: 'Spring Data JPA', level: 'Persistence', role: 'Declarative queries, dynamic Specifications, composite database indexing' },
      { name: 'Hibernate ORM', level: 'ORM', role: 'Entity lifecycle, second-level caching, transaction management, relationship mapping' },
      { name: 'RESTful APIs', level: 'API Design', role: '100+ production endpoints, OpenAPI 3.0/Swagger documentation, RFC-7807 error envelopes' },
      { name: 'Microservices', level: 'Architecture', role: 'Decoupled service boundaries, independent scaling, centralized configuration' },
      { name: 'Bean Validation', level: 'Data Integrity', role: 'Strict Jakarta bean validation annotations, payload sanitization' },
    ]
  },
  {
    category: 'Databases & Persistence',
    description: 'Relational data modeling, SQL query optimization, and memory caching.',
    skills: [
      { name: 'MySQL 8', level: 'Relational DB', role: 'ACID transaction isolation, complex relational schemas, schema indexing' },
      { name: 'SQL Query Optimization', level: 'Performance', role: 'Execution plan analysis, index tuning, eliminating slow queries & N+1 bottlenecks' },
      { name: 'MongoDB', level: 'NoSQL', role: 'Document storage for unstructured event logs and dynamic schema configurations' },
      { name: 'Redis', level: 'Caching', role: 'In-memory caching for session tokens and high-frequency read entities' },
    ]
  },
  {
    category: 'Messaging & Integration',
    description: 'Asynchronous event brokering, decoupled queues, and third-party APIs.',
    skills: [
      { name: 'RabbitMQ (AMQP 0-9-1)', level: 'Event Broker', role: 'Direct exchanges, Dead Letter Queues (DLQ), consumer retry policies, async batch lots' },
      { name: 'REST API Integration', level: 'System Integration', role: 'Enterprise webhooks, payment gateways, external card provider APIs' },
      { name: 'Third-Party Enterprise APIs', level: 'Integration', role: 'Reusable service clients with circuit breaker fallbacks and payload verification' },
      { name: 'JSON Protocol', level: 'Serialization', role: 'Jackson custom serializers/deserializers, strict DTO typing' },
    ]
  },
  {
    category: 'Android Mobile Engineering',
    description: 'Modern native Android architecture, Jetpack Compose, and cloud synchronization.',
    skills: [
      { name: 'Kotlin', level: 'Native Mobile', role: 'Idiomatic functional programming, type safety, Coroutines, Flow' },
      { name: 'Jetpack Compose', level: 'Declarative UI', role: 'Modern stateful UI development, Material Design 3 components' },
      { name: 'MVVM Architecture', level: 'Clean Pattern', role: 'Repository pattern, separation of concerns, testable UI layers' },
      { name: 'Retrofit 2 & Coroutines', level: 'Network & Async', role: 'Type-safe HTTP networking, non-blocking background workers' },
      { name: 'LiveData & ViewModel', level: 'State Management', role: 'Lifecycle-aware UI state management across configuration changes' },
      { name: 'XML & Material Design 3', level: 'UI Design', role: 'Enterprise UI layouts, theme tokens, accessible touch targets' },
    ]
  },
  {
    category: 'Testing & Quality Assurance',
    description: 'Automated test coverage, mock assertions, and concurrency load testing.',
    skills: [
      { name: 'JUnit 5', level: 'Unit Testing', role: 'Parameterized tests, lifecycle hooks, asserting business rule boundaries' },
      { name: 'Mockito', level: 'Mocking Framework', role: 'Mocking JPA repositories, external HTTP clients, verifying service interactions' },
      { name: 'Postman', level: 'API Testing', role: 'Automated collection test scripts, environment tokens, integration test suites' },
      { name: 'Apache JMeter', level: 'Load Testing', role: 'Simulating concurrent users, verifying P99 response latencies and database pool throughput' },
    ]
  },
  {
    category: 'DevOps, Build & Tooling',
    description: 'Containerization, version control, build tools, and CI/CD pipelines.',
    skills: [
      { name: 'Docker', level: 'Containers', role: 'Multi-stage Dockerfiles for Spring Boot microservices and localized database containers' },
      { name: 'Git & GitHub', level: 'Version Control', role: 'GitFlow, pull request reviews, feature branching, merge strategies' },
      { name: 'Bitbucket', level: 'Enterprise VCS', role: 'Enterprise repository management, code reviews, deployment pipelines' },
      { name: 'Apache Maven & Gradle', level: 'Build Automation', role: 'Multi-module dependency management, plugin pipelines, build profiles' },
      { name: 'CI/CD Pipelines', level: 'Automation', role: 'Automated build, test, and container packaging triggers' },
      { name: 'ELK Stack', level: 'Observability', role: 'Centralized log aggregation, log analysis, error tracking' },
      { name: 'IntelliJ IDEA & Android Studio', level: 'IDE', role: 'Advanced profiling, debugging, Spring tools, APK analysis' },
    ]
  },
  {
    category: 'Engineering Concepts & Practices',
    description: 'Foundational principles and industry methodologies.',
    skills: [
      { name: 'Object-Oriented Programming (OOP)', level: 'Core', role: 'Encapsulation, inheritance, polymorphism, abstraction' },
      { name: 'SOLID Principles', level: 'Software Craft', role: 'Single responsibility, open-closed, Liskov substitution, interface segregation, dependency inversion' },
      { name: 'Design Patterns', level: 'Architecture', role: 'Factory, Singleton, Builder, Observer, Strategy, Repository Pattern' },
      { name: 'Clean Architecture', level: 'System Design', role: 'Decoupled domain layers, independent business logic, testability' },
      { name: 'Agile / Scrum', level: 'Methodology', role: 'Sprint planning, daily standups, backlog refinement, collaborative delivery' },
    ]
  }
];
