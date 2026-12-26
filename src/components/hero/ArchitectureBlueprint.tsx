import React, { useState } from 'react';
import { Shield, Database, Radio, Server, Cpu, Smartphone, Activity } from 'lucide-react';

export const ArchitectureBlueprint: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>('security');

  const nodes = [
    {
      id: 'client',
      label: 'CLIENT LAYER',
      sublabel: 'Android (Kotlin) / Web SPA',
      tech: 'Retrofit 2 • Coroutines • DTOs',
      detail: 'Client requests authenticate via Bearer JWT with exponential backoff and offline SQLite queueing.',
      icon: <Smartphone className="w-4 h-4 text-blue-500" />
    },
    {
      id: 'gateway',
      label: 'REST API GATEWAY',
      sublabel: 'Controller Endpoints',
      tech: 'Spring Web MVC • OpenAPI 3.0',
      detail: 'Handles 100+ endpoints with strict Jakarta Validation, DTO mapping, and standardized RFC-7807 error envelopes.',
      icon: <Server className="w-4 h-4 text-blue-500" />
    },
    {
      id: 'security',
      label: 'SPRING SECURITY',
      sublabel: 'JWT & RBAC Filter Chain',
      tech: 'BCrypt • Stateless Auth • Method Security',
      detail: 'Validates HMAC-SHA512 tokens on every request with zero-trust role evaluations and granular endpoint permission matrix.',
      icon: <Shield className="w-4 h-4 text-emerald-500" />
    },
    {
      id: 'service',
      label: 'CORE SERVICE LAYER',
      sublabel: 'Business Logic & Rules',
      tech: 'Java 17 • Spring Boot 3.2 • Transactions',
      detail: 'Encapsulates complex workflows (payroll, card provisioning, loan underwriting) with ACID transaction isolation.',
      icon: <Cpu className="w-4 h-4 text-blue-500" />
    },
    {
      id: 'persistence',
      label: 'DATABASE & CACHE',
      sublabel: 'MySQL 8 & Redis',
      tech: 'Spring Data JPA • Hibernate • HikariCP',
      detail: 'High-performance indexed relational storage with connection pooling and Redis cache invalidation for hot records.',
      icon: <Database className="w-4 h-4 text-indigo-500" />
    },
    {
      id: 'messaging',
      label: 'ASYNC MESSAGE BROKER',
      sublabel: 'RabbitMQ (AMQP 0-9-1)',
      tech: 'Dead Letter Queues • Direct Exchanges',
      detail: 'Decoupled background batch worker lots, audit logs, and asynchronous payment ledger settlements without blocking client threads.',
      icon: <Radio className="w-4 h-4 text-amber-500" />
    }
  ];

  return (
    <div 
      className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7 shadow-sm transition-all duration-300 hover:border-[var(--brand-accent)]/40 relative overflow-hidden"
      data-cursor="explore"
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-accent)] animate-node-pulse" />
          <span className="font-mono text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">
            SYSTEM TOPOLOGY & DATA PIPELINE
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] font-mono text-[var(--text-muted)]">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)]">
            <Activity className="w-3 h-3 text-emerald-500" />
            <span>Typical request flow</span>
          </span>
          <span className="text-[var(--brand-accent)] font-semibold">REFERENCE ARCHITECTURE</span>
        </div>
      </div>

      {/* Main Node Diagram Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 relative">
        {nodes.map((node) => {
          const isSelected = activeNode === node.id;
          return (
            <div
              key={node.id}
              onClick={() => setActiveNode(node.id)}
              className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-[var(--brand-accent)] bg-[var(--brand-accent-subtle)] shadow-sm'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/60 hover:border-[var(--border-hover)]'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  {node.icon}
                </div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {node.tech.split('•')[0]}
                </span>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold text-[var(--text-primary)]">
                  {node.label}
                </h4>
                <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                  {node.sublabel}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[var(--border-subtle)]/70 flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
                <span className="truncate">{node.tech}</span>
                {isSelected && <span className="text-[var(--brand-accent)] font-bold shrink-0">ACTIVE</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dynamic Inspector Drawer for Selected Node */}
      {activeNode && (
        <div className="mt-5 p-4 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs transition-all duration-200">
          {(() => {
            const current = nodes.find((n) => n.id === activeNode);
            if (!current) return null;
            return (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-[var(--brand-accent)] uppercase">
                      INSPECTOR: {current.label}
                    </span>
                    <span className="text-[var(--text-muted)] font-mono text-[10px]">• {current.tech}</span>
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {current.detail}
                  </p>
                </div>
                <button
                  onClick={() => setActiveNode(null)}
                  className="text-[10px] font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] underline sm:self-start shrink-0"
                >
                  Close
                </button>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
