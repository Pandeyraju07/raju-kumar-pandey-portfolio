import React, { useState, useEffect } from 'react';
import { Shield, Database, Cpu, Radio, Smartphone, Activity } from 'lucide-react';

export const SystemVisualizer: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [throughput, setThroughput] = useState(1420);

  // Periodic pulse and metric fluctuation simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setThroughput(1400 + Math.floor(Math.sin(Date.now() / 1000) * 80));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const nodes = [
    {
      id: 'client',
      label: 'CLIENT LAYER',
      sub: 'Android (Kotlin) / Web',
      tech: 'Retrofit 2 • HTTP/2',
      metrics: 'Latency: 18ms',
      icon: Smartphone,
      tooltip: 'Sends TLS 1.3 encrypted requests with Bearer JWT tokens in Authorization headers.'
    },
    {
      id: 'security',
      label: 'SPRING SECURITY',
      sub: 'JWT & RBAC Filter',
      tech: 'HMAC-SHA256 • BCrypt',
      metrics: 'Validation: 1.1ms',
      icon: Shield,
      tooltip: 'Stateless filter chain validating token signature, expiration, and method-level @PreAuthorize scopes.'
    },
    {
      id: 'services',
      label: 'SPRING BOOT CORE',
      sub: 'Controllers & Services',
      tech: 'Java 17 • Spring 3.2',
      metrics: 'P99: 34ms',
      icon: Cpu,
      tooltip: 'Orchestrates domain business logic, transactional boundaries (@Transactional), and DTO mapping.'
    },
    {
      id: 'data',
      label: 'MYSQL 8.0 & JPA',
      sub: 'Relational Ledger',
      tech: 'HikariCP • Hibernate',
      metrics: 'Connections: 45 active',
      icon: Database,
      tooltip: 'ACID transactional storage with optimistic locking on balance records and indexed search queries.'
    },
    {
      id: 'messaging',
      label: 'RABBITMQ BROKER',
      sub: 'Async Event Queue',
      tech: 'AMQP • Dead Letter Queues',
      metrics: 'Throughput: 10k/min',
      icon: Radio,
      tooltip: 'Decoupled batch provisioning of card lots, email dispatches, and async background workers.'
    }
  ];

  return (
    <div 
      className="relative w-full max-w-5xl mx-auto my-8 p-6 md:p-8 rounded-3xl border border-subtle bg-surface-glass shadow-xl shadow-black/5 dark:shadow-black/40 overflow-hidden select-none"
      data-cursor="explore"
    >
      {/* Background Micro Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-60 pointer-events-none" />

      {/* Header Bar */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-subtle mb-6 text-xs font-mono">
        <div className="flex items-center gap-2 text-text-secondary">
          <Activity className="w-4 h-4 text-accent animate-pulse" />
          <span className="font-semibold text-text-primary tracking-wide uppercase">SYSTEM ARCHITECTURE PIPELINE</span>
          <span className="text-text-muted">• LIVE METRICS</span>
        </div>
        <div className="flex items-center gap-3 text-text-muted">
          <span>THROUGHPUT: <strong className="text-accent font-mono">{throughput} REQ/S</strong></span>
          <span className="hidden sm:inline">|</span>
          <span className="text-emerald-500 font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            STEADY STATE
          </span>
        </div>
      </div>

      {/* Node Pipeline Diagram */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-3.5">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          const isHovered = activeNode === node.id;
          return (
            <div
              key={node.id}
              onMouseEnter={() => setActiveNode(node.id)}
              onMouseLeave={() => setActiveNode(null)}
              className={`relative flex flex-col justify-between p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isHovered
                  ? 'border-accent bg-accent-soft shadow-lg shadow-accent/10 -translate-y-1'
                  : 'border-subtle bg-surface-elevated hover:border-border-highlight'
              }`}
            >
              {/* Connector indicator for desktop */}
              {index < nodes.length - 1 && (
                <div className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                  <div className="w-2 h-2 rounded-full bg-accent border-2 border-surface" />
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[9px] text-text-muted uppercase tracking-wider">
                    NODE 0{index + 1}
                  </span>
                </div>

                <h4 className="font-mono text-xs font-bold text-text-primary tracking-tight">
                  {node.label}
                </h4>
                <p className="text-[11px] text-text-secondary mt-0.5 leading-tight">
                  {node.sub}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-subtle/80 flex flex-col gap-1">
                <span className="font-mono text-[10px] text-accent font-medium">
                  {node.tech}
                </span>
                <span className="font-mono text-[9px] text-text-muted">
                  {node.metrics}
                </span>
              </div>

              {/* Hover Tooltip */}
              {isHovered && (
                <div className="absolute left-1/2 -translate-x-1/2 -bottom-20 z-30 w-56 p-2.5 rounded-xl bg-zinc-950 text-white text-[11px] font-sans shadow-2xl border border-zinc-700 pointer-events-none animate-fadeIn leading-snug">
                  <p className="font-mono text-[9px] text-blue-400 uppercase tracking-widest mb-1 font-semibold">Engineering Note</p>
                  {node.tooltip}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="relative z-10 mt-6 pt-4 border-t border-subtle/60 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-text-muted">
        <span>INTERACTIVE: Hover any node to inspect protocol & security parameters</span>
        <span className="text-text-secondary mt-1 sm:mt-0 font-medium">Zero-Trust • Asynchronous • Idempotent</span>
      </div>
    </div>
  );
};
