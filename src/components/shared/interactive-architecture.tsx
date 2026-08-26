"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  ShieldCheck,
  Server,
  Repeat,
  Database,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ArchitectureNode = {
  id: string;
  name: string;
  category: "client" | "security" | "core" | "messaging" | "persistence";
  icon: React.ElementType;
  tech: string;
  role: string;
  reliabilityPattern: string;
  metricsOrFeatures: string[];
};

const NODES: ArchitectureNode[] = [
  {
    id: "clients",
    name: "Client Applications",
    category: "client",
    icon: Smartphone,
    tech: "Kotlin � Jetpack Compose � REST / HTTPS",
    role: "Native Android apps (HRMS, Prepaid, Loans) and Web Consoles requesting backend resources.",
    reliabilityPattern: "Offline UI state caching with StateFlow & idempotent network retries.",
    metricsOrFeatures: [
      "MVVM & Coroutines for non-blocking UI",
      "Retrofit HTTP client with auth interceptors",
      "Material Design 3 interfaces",
    ],
  },
  {
    id: "security",
    name: "API Gateway & Security",
    category: "security",
    icon: ShieldCheck,
    tech: "Spring Security 6 � JWT � RBAC � Jakarta Validation",
    role: "Intercepts incoming HTTP requests, validates cryptographic JWT bearer signatures, and enforces role authorities.",
    reliabilityPattern: "Stateless security filter chain with centralized RFC 7807 exception mapping.",
    metricsOrFeatures: [
      "Cryptographic token verification",
      "Fine-grained method-level @PreAuthorize",
      "Input boundary constraint validation",
    ],
  },
  {
    id: "core",
    name: "Spring Boot Core Services",
    category: "core",
    icon: Server,
    tech: "Java 17 � Spring Boot � Spring MVC � REST Controllers",
    role: "Executes business workflows for HRMS, prepaid card issuance, wallet ledgers, and loan eligibility.",
    reliabilityPattern: "Strict layered architecture (Controller ? Service ? Repository) with decoupled immutable DTOs.",
    metricsOrFeatures: [
      "100+ production REST endpoints",
      "Multi-module business domain architecture",
      "OpenAPI 3.0 contract documentation",
    ],
  },
  {
    id: "messaging",
    name: "RabbitMQ Event Broker",
    category: "messaging",
    icon: Repeat,
    tech: "RabbitMQ � Spring AMQP � Topic Exchanges",
    role: "Decouples long-running batch card generation, third-party provider webhooks, and push notifications.",
    reliabilityPattern: "Durable queues, Dead-Letter Exchanges (DLX), and manual consumer acknowledgment.",
    metricsOrFeatures: [
      "Non-blocking asynchronous task execution",
      "Guaranteed event delivery across services",
      "Poison pill message isolation",
    ],
  },
  {
    id: "persistence",
    name: "MySQL & Persistence Layer",
    category: "persistence",
    icon: Database,
    tech: "MySQL 8.0 � Spring Data JPA � Hibernate � HikariCP",
    role: "ACID transactional persistence for multi-tenant data, card registries, and audit logs.",
    reliabilityPattern: "JOIN FETCH query plans eliminating N+1 traps, composite indexes, and tuned connection pooling.",
    metricsOrFeatures: [
      "Optimistic locking on wallet balances",
      "Read-only transaction optimizations",
      "Automated audit trail records",
    ],
  },
];

export function InteractiveArchitecture({ className }: { className?: string }) {
  const [activeNodeId, setActiveNodeId] = React.useState<string>("core");
  const activeNode = NODES.find((n) => n.id === activeNodeId) ?? NODES[2];

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-lg backdrop-blur-md sm:p-6",
        className
      )}
    >
      <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <p className="font-mono text-xs font-semibold tracking-wide text-foreground uppercase">
            Interactive Architecture Visualizer
          </p>
        </div>
        <span className="rounded bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
          Production Topology
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="flex flex-col gap-2.5">
          <DiagramNodeButton
            node={NODES[0]}
            isActive={activeNodeId === NODES[0].id}
            onClick={() => setActiveNodeId(NODES[0].id)}
          />

          <FlowLine label="HTTPS / REST Payload" />

          <DiagramNodeButton
            node={NODES[1]}
            isActive={activeNodeId === NODES[1].id}
            onClick={() => setActiveNodeId(NODES[1].id)}
          />

          <FlowLine label="Authenticated Request Context" />

          <DiagramNodeButton
            node={NODES[2]}
            isActive={activeNodeId === NODES[2].id}
            onClick={() => setActiveNodeId(NODES[2].id)}
          />

          <div className="mt-1 grid grid-cols-2 gap-2.5">
            <div className="flex flex-col gap-1.5">
              <FlowLine label="Async Events" />
              <DiagramNodeButton
                node={NODES[3]}
                isActive={activeNodeId === NODES[3].id}
                onClick={() => setActiveNodeId(NODES[3].id)}
                compact
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <FlowLine label="JPA / SQL" />
              <DiagramNodeButton
                node={NODES[4]}
                isActive={activeNodeId === NODES[4].id}
                onClick={() => setActiveNodeId(NODES[4].id)}
                compact
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border bg-surface-subtle p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between border-b border-border/80 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex size-7 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <activeNode.icon className="size-4" />
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-semibold text-foreground">
                      {activeNode.name}
                    </h4>
                    <p className="font-mono text-[10px] text-muted-dim">{activeNode.tech}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs leading-relaxed text-muted">{activeNode.role}</p>
              </div>

              <div className="rounded-lg border border-border/60 bg-background/50 p-2.5 text-xs">
                <p className="font-mono text-[10px] font-semibold text-primary uppercase">
                  Reliability & Scaling Pattern
                </p>
                <p className="mt-1 text-[11px] leading-normal text-foreground/90">
                  {activeNode.reliabilityPattern}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[10px] tracking-wider text-muted uppercase">
                  Key Capabilities
                </p>
                <ul className="space-y-1">
                  {activeNode.metricsOrFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-1.5 text-xs text-muted"
                    >
                      <CheckCircle2 className="size-3.5 shrink-0 text-primary mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          <p className="mt-4 border-t border-border pt-2 text-center font-mono text-[10px] text-muted-dim">
            Click any node in the diagram to inspect architecture details
          </p>
        </div>
      </div>
    </div>
  );
}

function DiagramNodeButton({
  node,
  isActive,
  onClick,
  compact = false,
}: {
  node: ArchitectureNode;
  isActive: boolean;
  onClick: () => void;
  compact?: boolean;
}) {
  const Icon = node.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative flex w-full items-center justify-between rounded-xl border p-3 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring",
        isActive
          ? "border-primary bg-primary/10 shadow-sm ring-1 ring-primary/40"
          : "border-border bg-surface-elevated hover:border-primary/50 hover:bg-surface-subtle",
        compact ? "flex-col items-start gap-1 p-2.5" : "flex-row"
      )}
      aria-pressed={isActive}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors",
            isActive
              ? "bg-primary text-white"
              : "bg-surface-subtle text-muted group-hover:text-primary"
          )}
        >
          <Icon className="size-4" />
        </div>
        <div className="min-w-0">
          <p
            className={cn(
              "font-heading text-xs font-semibold truncate transition-colors",
              isActive ? "text-primary" : "text-foreground"
            )}
          >
            {node.name}
          </p>
          <p className="font-mono text-[10px] text-muted truncate">{node.tech}</p>
        </div>
      </div>

      {!compact && (
        <span
          className={cn(
            "ml-2 shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase",
            isActive
              ? "bg-primary/20 text-primary font-bold"
              : "bg-surface-subtle text-muted-dim group-hover:text-muted"
          )}
        >
          {isActive ? "Selected" : "Inspect"}
        </span>
      )}
    </button>
  );
}

function FlowLine({ label }: { label?: string }) {
  return (
    <div className="relative flex flex-col items-center justify-center py-0.5">
      <div className="flex items-center gap-1">
        <div className="h-2 w-px bg-border group-hover:bg-primary/60" />
        {label && (
          <span className="font-mono text-[9px] text-muted-dim uppercase tracking-wider">
            ? {label}
          </span>
        )}
      </div>
    </div>
  );
}
