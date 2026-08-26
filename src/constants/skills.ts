export type SkillTier = 1 | 2 | 3;

export type SkillItem = {
  name: string;
  tier: SkillTier;
  badge?: string;
  description?: string;
};

export type SkillCapabilityArea = {
  id: string;
  title: string;
  shortDescription: string;
  skills: SkillItem[];
};

export const SKILL_CAPABILITIES: SkillCapabilityArea[] = [
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    shortDescription: "Enterprise Java & Spring ecosystem for secure, transactional platforms.",
    skills: [
      { name: "Java 17", tier: 1, badge: "Primary" },
      { name: "Spring Boot", tier: 1, badge: "Primary" },
      { name: "Spring Security", tier: 1, badge: "Core" },
      { name: "Spring Data JPA", tier: 1, badge: "Core" },
      { name: "Hibernate ORM", tier: 1, badge: "Core" },
      { name: "REST API Architecture", tier: 1, badge: "Core" },
      { name: "Spring MVC", tier: 2 },
      { name: "Microservices", tier: 1, badge: "Core" },
      { name: "JWT & RBAC", tier: 1, badge: "Core" },
      { name: "Jakarta Bean Validation", tier: 2 },
    ],
  },
  {
    id: "data-persistence",
    title: "Data & Storage",
    shortDescription: "Relational modeling, transaction isolation, query tuning, and caching.",
    skills: [
      { name: "MySQL", tier: 1, badge: "Primary" },
      { name: "SQL Query Optimization", tier: 1, badge: "Core" },
      { name: "Redis Caching", tier: 2 },
      { name: "MongoDB", tier: 2 },
      { name: "Database Indexing", tier: 2 },
      { name: "HikariCP Connection Pool", tier: 2 },
    ],
  },
  {
    id: "distributed-systems",
    title: "Distributed Systems & Messaging",
    shortDescription: "Asynchronous processing, message queues, and enterprise third-party APIs.",
    skills: [
      { name: "RabbitMQ", tier: 1, badge: "Core" },
      { name: "Event-Driven Architecture", tier: 1, badge: "Core" },
      { name: "Third-Party API Integration", tier: 1, badge: "Core" },
      { name: "Dead-Letter Exchanges (DLX)", tier: 2 },
      { name: "Asynchronous Task Workers", tier: 2 },
    ],
  },
  {
    id: "android-engineering",
    title: "Android Engineering",
    shortDescription: "Native Android apps consuming Spring Boot APIs with MVVM & Coroutines.",
    skills: [
      { name: "Kotlin", tier: 1, badge: "Core" },
      { name: "Jetpack Compose", tier: 1, badge: "Core" },
      { name: "MVVM Architecture", tier: 1, badge: "Core" },
      { name: "Retrofit & OkHttp", tier: 1, badge: "Core" },
      { name: "Kotlin Coroutines", tier: 2 },
      { name: "LiveData & Flow", tier: 2 },
      { name: "Android ViewModel", tier: 2 },
      { name: "Material Design 3", tier: 2 },
    ],
  },
  {
    id: "devops-tooling",
    title: "DevOps & Tooling",
    shortDescription: "Containerization, version control, build tools, and production logging.",
    skills: [
      { name: "Docker", tier: 1, badge: "Core" },
      { name: "Git & GitHub", tier: 1, badge: "Core" },
      { name: "Bitbucket", tier: 2 },
      { name: "Maven", tier: 2 },
      { name: "Gradle", tier: 2 },
      { name: "ELK Stack (Elasticsearch/Logstash/Kibana)", tier: 2 },
      { name: "CI/CD Pipelines", tier: 2 },
    ],
  },
  {
    id: "testing-quality",
    title: "Testing & Quality Assurance",
    shortDescription: "Automated unit testing, service mocking, and API performance validation.",
    skills: [
      { name: "JUnit 5", tier: 1, badge: "Core" },
      { name: "Mockito", tier: 1, badge: "Core" },
      { name: "Postman Automation", tier: 2 },
      { name: "Apache JMeter", tier: 2 },
      { name: "AssertJ", tier: 2 },
    ],
  },
  {
    id: "core-fundamentals",
    title: "Architecture & Fundamentals",
    shortDescription: "Software engineering foundations ensuring long-term code quality.",
    skills: [
      { name: "Object-Oriented Programming (OOP)", tier: 1, badge: "Foundation" },
      { name: "SOLID Principles", tier: 1, badge: "Foundation" },
      { name: "Clean Architecture", tier: 1, badge: "Foundation" },
      { name: "Design Patterns (GoF)", tier: 2 },
      { name: "Agile / Scrum Methodology", tier: 2 },
    ],
  },
];

// Flat export for backwards compatibility
export const SKILLS = SKILL_CAPABILITIES.flatMap((cap) =>
  cap.skills.map((s) => ({
    name: s.name,
    category: cap.id,
    highlight: s.tier === 1,
  }))
);
