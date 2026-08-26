import type { RepoItem } from '../types/portfolio';

export const REPOS: RepoItem[] = [
  {
    name: "emerald-backend-services",
    description: "Enterprise Spring Boot microservices backend featuring JWT authentication, RBAC filters, RabbitMQ message brokers, and MySQL transactional data layers.",
    language: "Java",
    stars: 18,
    forks: 4,
    url: "https://github.com/Pandeyraju07",
    tags: ["Java 17", "Spring Boot 3", "RabbitMQ", "MySQL", "JWT"]
  },
  {
    name: "emerald-android-hrms",
    description: "Production Android application built with Kotlin and Jetpack Compose featuring geo-fenced attendance, leave application wizards, and secure Retrofit client.",
    language: "Kotlin",
    stars: 14,
    forks: 3,
    url: "https://github.com/Pandeyraju07",
    tags: ["Kotlin", "Jetpack Compose", "MVVM", "Retrofit 2", "Coroutines"]
  },
  {
    name: "prepaid-card-ledger-service",
    description: "Asynchronous card lot generation engine and double-entry wallet balance ledger with idempotency filters and dead-letter queues.",
    language: "Java",
    stars: 12,
    forks: 2,
    url: "https://github.com/Pandeyraju07",
    tags: ["Spring Boot", "RabbitMQ", "Fintech", "ACID Transactions"]
  },
  {
    name: "dsa-core-problem-solutions",
    description: "Curated collection of 300+ algorithm and data structure solutions spanning trees, graphs, dynamic programming, and concurrency in Java.",
    language: "Java",
    stars: 29,
    forks: 8,
    url: "https://github.com/Pandeyraju07",
    tags: ["Algorithms", "Data Structures", "LeetCode", "Java 17"]
  }
];
