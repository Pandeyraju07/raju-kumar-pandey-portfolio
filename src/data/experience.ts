import type { ExperienceRole } from '../types/portfolio';

export const EXPERIENCE_DATA: ExperienceRole = {
  company: 'Emerald Business Ventures Pvt. Ltd.',
  role: 'Java Backend Developer',
  location: 'Noida, Uttar Pradesh, India',
  period: 'May 2025 – Present',
  type: 'Full-time',
  summary:
    'Developing scalable backend services, designing business modules, integrating third-party enterprise APIs, and optimizing database performance across Human Resource Management Systems (HRMS), Prepaid Card Management, Expense Management, Fleet Card Management, Wallet Management, and Android applications.',
  bullets: [
    'Developed and maintained 100+ REST APIs supporting HRMS, Expense Management, Prepaid Card Management, Fleet Card Management, Wallet Management, and Business Entity modules used in enterprise applications.',
    'Designed secure authentication and authorization mechanisms using JWT, Role-Based Access Control (RBAC), request validation, audit logging, and centralized exception handling to improve application security.',
    'Built scalable backend services for employee management, payroll, attendance, leave management, card lifecycle operations, merchant onboarding, and business configuration workflows.',
    'Optimized database performance by improving SQL queries, refining JPA repository implementations, and reducing unnecessary database operations for high-volume transactions.',
    'Developed asynchronous processing workflows using RabbitMQ to handle approval pipelines, notifications, transaction events, and communication between backend services.',
    'Integrated multiple third-party enterprise APIs and created reusable service components that simplified future feature development and reduced duplicate implementation.',
    'Collaborated with Android developers to design backend APIs consumed by Kotlin-based mobile applications, ensuring secure authentication and consistent data synchronization.',
    'Wrote unit tests using JUnit 5 and Mockito, validated APIs through Postman, participated in code reviews, and resolved production issues to improve software quality and application stability.',
    'Worked in Agile Scrum teams using Git, Bitbucket, Docker, CI/CD pipelines, and ELK Stack while contributing to sprint planning, feature delivery, production deployments, and application support.',
    'Partnered with Product Managers, QA Engineers, Frontend Developers, Android Developers, and UI/UX Designers to deliver scalable enterprise software within project timelines.'
  ],
  stack: [
    'Java 17',
    'Spring Boot',
    'Spring MVC',
    'Spring Security',
    'Spring Data JPA',
    'Hibernate',
    'REST APIs',
    'MySQL',
    'RabbitMQ',
    'JWT Authentication',
    'Bean Validation',
    'Docker',
    'JUnit 5',
    'Mockito',
    'Postman',
    'JMeter',
    'Git',
    'Bitbucket',
    'CI/CD',
    'ELK Stack',
    'Kotlin',
    'Android Studio'
  ],
  modules: [
    {
      title: 'Enterprise HRMS & Payroll Platform',
      description:
        'Engineered a centralized Human Resource Management System supporting employee onboarding, attendance, leave, payroll, shift scheduling, asset tracking, banking information, work history, and employee self-service workflows.',
      tags: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Kotlin Android']
    },
    {
      title: 'Enterprise Prepaid Card Management Platform',
      description:
        'Built backend solutions supporting prepaid card issuance, wallet operations, merchant onboarding, product configuration, business entities, and complete card lifecycle management with RabbitMQ event-driven processing.',
      tags: ['Spring Boot', 'RabbitMQ', 'MySQL', 'REST APIs', 'JWT', 'Audit Logging']
    },
    {
      title: 'Expense Management & Policy Engine',
      description:
        'Developed automated expense claims submission, multi-tiered manager approval matrices, merchant invoice verification, and audit logging.',
      tags: ['Spring Boot', 'REST APIs', 'MySQL', 'Role-Based Access Control', 'Bean Validation']
    },
    {
      title: 'Fleet Card & Wallet Operations Platform',
      description:
        'Designed high-throughput card ledger workflows for fleet fuel limits, transaction isolation, merchant settlement, and real-time balance checks.',
      tags: ['Spring Data JPA', 'Hibernate', 'MySQL', 'RabbitMQ', 'Transaction Management']
    }
  ]
};
