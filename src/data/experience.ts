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
    'Developed and maintained 100+ REST APIs in Java and Spring Boot for HRMS, expense, card and wallet modules.',
    'Secured APIs with JWT authentication, role-based access control (RBAC), request validation and audit logging.',
    'Moved approvals, notifications and transaction events to asynchronous RabbitMQ workflows, and tuned MySQL and JPA queries to cut unnecessary database calls.',
    'Integrated 400+ REST endpoints as the only Android developer of the AePS, DMT and UPI to Cash app.',
    'Implemented a 5-step partner onboarding flow with PAN, Aadhaar, bank account and video KYC checks.',
    'Built two NBFC lending apps covering eligibility, loan applications, verification, disbursement and overdue reports.',
    'Co-developed the HRMS app for attendance, leave and payroll, and built its leave report APIs in Spring Boot.',
    'Tested with JUnit 5, Mockito and Postman, reviewed code and resolved production issues in an Agile Scrum team.'
  ],
  stack: [
    'Java',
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
