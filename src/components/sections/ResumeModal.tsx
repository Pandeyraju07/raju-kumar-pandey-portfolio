import React from 'react';
import { X, Printer } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { EXPERIENCE_DATA } from '../../data/experience';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl border border-[var(--border-subtle)] shadow-2xl flex flex-col overflow-hidden my-auto">
        {/* Modal Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/60">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-accent)]" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Raju_Kumar_Pandey_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/resume.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--brand-accent)] text-white text-xs font-medium hover:opacity-90 transition-opacity"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Document Surface */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 font-sans text-xs sm:text-sm">
          {/* Header */}
          <div className="text-center border-b border-[var(--border-subtle)] pb-6 space-y-2">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {PROFILE.name}
            </h1>
            <p className="font-mono text-xs font-semibold text-[var(--brand-accent)]">
              Java Backend Developer — Spring Boot Developer — Android Developer
            </p>
            <div className="flex flex-wrap justify-center items-center gap-3 text-xs text-[var(--text-muted)] font-mono pt-1">
              <span>{PROFILE.phone}</span>
              <span>•</span>
              <span>{PROFILE.email}</span>
              <span>•</span>
              <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" className="text-[var(--brand-accent)] hover:underline">GitHub</a>
              <span>•</span>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="text-[var(--brand-accent)] hover:underline">LinkedIn</a>
              <span>•</span>
              <a href={PROFILE.socials.leetcode} target="_blank" rel="noreferrer" className="text-[var(--brand-accent)] hover:underline">LeetCode</a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-1">
              Professional Summary
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed text-justify">
              {PROFILE.bio}
            </p>
          </div>

          {/* Professional Experience */}
          <div className="space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-1">
              Professional Experience
            </h2>
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold text-sm text-[var(--text-primary)]">
                <span>{EXPERIENCE_DATA.role}</span>
                <span className="font-mono text-xs font-normal text-[var(--brand-accent)]">{EXPERIENCE_DATA.period}</span>
              </div>
              <p className="text-xs text-[var(--text-muted)] italic">
                {EXPERIENCE_DATA.company}, {EXPERIENCE_DATA.location}
              </p>
              <ul className="space-y-2 pt-1 pl-4 list-disc text-[var(--text-secondary)]">
                {EXPERIENCE_DATA.bullets.map((bullet: string, idx: number) => (
                  <li key={idx} className="leading-relaxed">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-1">
              Key Projects
            </h2>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <span className="font-bold text-[var(--text-primary)]">Enterprise HRMS Platform (Backend & Android)</span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">Java 17 — Spring Boot — Kotlin — MySQL</span>
                </div>
                <ul className="pl-4 list-disc text-[var(--text-secondary)] space-y-1 leading-relaxed">
                  <li>Engineered a centralized Human Resource Management System supporting employee onboarding, attendance, leave, payroll, shift scheduling, asset tracking, banking information, work history, and employee self-service workflows.</li>
                  <li>Designed a secure multi-module backend architecture with JWT authentication, role-based authorization, centralized exception handling, and reusable validation components.</li>
                  <li>Developed Android modules using Kotlin, MVVM, Retrofit, Coroutines, XML, and Jetpack Compose with seamless integration to backend REST services.</li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <span className="font-bold text-[var(--text-primary)]">Enterprise Prepaid Card Management Platform</span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">Spring Boot — RabbitMQ — MySQL</span>
                </div>
                <ul className="pl-4 list-disc text-[var(--text-secondary)] space-y-1 leading-relaxed">
                  <li>Built backend solutions supporting prepaid card issuance, wallet operations, merchant onboarding, product configuration, business entities, and complete card lifecycle management.</li>
                  <li>Designed event-driven processing using RabbitMQ for transaction notifications, approval workflows, and asynchronous communication between enterprise services.</li>
                  <li>Integrated external prepaid card provider APIs while implementing secure authentication, request validation, audit logging, and centralized error handling.</li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <span className="font-bold text-[var(--text-primary)]">Enterprise Android Applications</span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">Kotlin — Jetpack Compose — MVVM</span>
                </div>
                <ul className="pl-4 list-disc text-[var(--text-secondary)] space-y-1 leading-relaxed">
                  <li>Designed and developed Android applications for HRMS, Expense Management, Prepaid Card, and NBFC Loan platforms using modern Android architecture.</li>
                  <li>Built reusable UI components following Material Design 3 guidelines, improving consistency and reducing UI development effort across multiple modules.</li>
                  <li>Integrated secure REST APIs, implemented offline validation, session management, and real-time synchronization using MVVM and Coroutines.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-1">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 gap-1.5 text-xs text-[var(--text-secondary)]">
              <div><strong className="text-[var(--text-primary)]">Languages:</strong> Java 17, Kotlin, SQL</div>
              <div><strong className="text-[var(--text-primary)]">Backend:</strong> Spring Boot, Spring MVC, Spring Security, Spring Data JPA, Hibernate, REST APIs, Microservices, JWT Authentication, Bean Validation</div>
              <div><strong className="text-[var(--text-primary)]">Databases:</strong> MySQL, MongoDB, Redis, SQL Query Optimization</div>
              <div><strong className="text-[var(--text-primary)]">Messaging & Integration:</strong> RabbitMQ, REST API Integration, Third-Party API Integration, JSON</div>
              <div><strong className="text-[var(--text-primary)]">Android:</strong> Kotlin, XML, Jetpack Compose, MVVM, Retrofit, Coroutines, LiveData, ViewModel, Material Design 3</div>
              <div><strong className="text-[var(--text-primary)]">Testing:</strong> JUnit 5, Mockito, Postman, JMeter</div>
              <div><strong className="text-[var(--text-primary)]">DevOps & Tools:</strong> Git, GitHub, Bitbucket, Docker, Maven, Gradle, CI/CD, IntelliJ IDEA, Android Studio</div>
              <div><strong className="text-[var(--text-primary)]">Concepts:</strong> Object-Oriented Programming, SOLID Principles, Design Patterns, Clean Architecture, Agile Scrum</div>
            </div>
          </div>

          {/* Education & Achievements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-1.5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-1">
                Education
              </h2>
              <p className="font-bold text-[var(--text-primary)]">{PROFILE.education.degree}</p>
              <p className="text-xs text-[var(--text-muted)]">{PROFILE.education.institution}</p>
              <p className="font-mono text-xs text-[var(--brand-accent)] font-semibold">{PROFILE.education.period} • CGPA: {PROFILE.education.cgpa}</p>
            </div>

            <div className="space-y-1.5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-1">
                Achievements
              </h2>
              <ul className="pl-4 list-disc text-xs text-[var(--text-secondary)] space-y-1">
                <li>Solved <strong>300+ Data Structures & Algorithms</strong> problems across LeetCode & GeeksforGeeks.</li>
                <li>Built multiple enterprise platforms (HRMS, Prepaid Cards, Expense, Fleet Cards, Android apps).</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
