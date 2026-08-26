import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { ARCHITECTURE_NODES } from '../../data/architecture';
import type { ArchitectureNode } from '../../types/portfolio';
import { Shield, Zap, Database, Server, Radio, Smartphone, Activity } from 'lucide-react';

export const ArchitectureSection: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(ARCHITECTURE_NODES[0]);

  const getNodeIcon = (type?: ArchitectureNode['type']) => {
    switch (type) {
      case 'client': return <Smartphone className="w-5 h-5 text-blue-500" />;
      case 'gateway': return <Server className="w-5 h-5 text-blue-500" />;
      case 'security': return <Shield className="w-5 h-5 text-emerald-500" />;
      case 'service': return <Zap className="w-5 h-5 text-accent" />;
      case 'storage': return <Database className="w-5 h-5 text-indigo-500" />;
      case 'queue': return <Radio className="w-5 h-5 text-amber-500" />;
      default: return <Server className="w-5 h-5 text-accent" />;
    }
  };

  return (
    <section id="architecture" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6">
      <SectionHeader
        number="04"
        label="SYSTEM TOPOLOGY"
        headline="Interactive backend architecture & data pipeline blueprint."
        subheadline="Click any architectural node to inspect its telemetry, security posture, and production responsibility."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Topology Node Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 sm:p-6 rounded-3xl border border-subtle bg-surface-glass space-y-4">
            <div className="flex items-center justify-between border-b border-subtle pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-xs font-bold text-text-primary uppercase tracking-wider">
                  DISTRIBUTED TOPOLOGY BLUEPRINT
                </span>
              </div>
              <span className="font-mono text-[11px] text-text-muted">6 NODES ONLINE</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ARCHITECTURE_NODES.map((node: ArchitectureNode) => {
                const isSelected = selectedNode.id === node.id;
                const nodeTech = Array.isArray(node.tech) ? node.tech : node.technology || [];

                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between ${
                      isSelected
                        ? 'border-accent bg-accent-soft shadow-sm'
                        : 'border-subtle bg-surface-elevated hover:border-border-highlight'
                    }`}
                    data-cursor="explore"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="p-2 rounded-xl bg-surface border border-subtle">
                        {getNodeIcon(node.type)}
                      </div>
                      <span className="font-mono text-[10px] text-text-muted uppercase">
                        {node.type || node.category}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs sm:text-sm font-bold text-text-primary">
                        {node.name || node.label}
                      </h4>
                      <p className="text-xs text-text-secondary mt-0.5 leading-snug">
                        {node.role || node.sublabel}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-subtle/80 flex items-center justify-between text-[10px] font-mono text-text-muted">
                      <span>{nodeTech[0] || 'Java 17'}</span>
                      {node.telemetry && (
                        <span className="text-emerald-500 font-semibold">{node.telemetry.avgLatency}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Node Inspector Drawer */}
        <div className="lg:col-span-5 rounded-3xl border border-subtle bg-surface-glass p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-subtle pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-accent-soft border border-accent/20">
                {getNodeIcon(selectedNode.type)}
              </div>
              <div>
                <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider">
                  NODE TELEMETRY & CONTRACTS
                </p>
                <h3 className="font-mono text-base font-bold text-text-primary">
                  {selectedNode.name || selectedNode.label}
                </h3>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-surface-elevated border border-subtle space-y-1">
              <p className="font-mono text-[10px] text-text-muted uppercase">RESPONSIBILITY</p>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {selectedNode.description}
              </p>
            </div>

            {selectedNode.telemetry && (
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-surface-elevated border border-subtle">
                  <div className="flex items-center gap-1.5 text-text-muted text-[10px] font-mono mb-1">
                    <Activity className="w-3 h-3 text-accent" />
                    <span>AVG LATENCY</span>
                  </div>
                  <p className="font-mono text-sm font-bold text-text-primary">{selectedNode.telemetry.avgLatency}</p>
                </div>
                <div className="p-3 rounded-xl bg-surface-elevated border border-subtle">
                  <div className="flex items-center gap-1.5 text-text-muted text-[10px] font-mono mb-1">
                    <Zap className="w-3 h-3 text-amber-500" />
                    <span>THROUGHPUT</span>
                  </div>
                  <p className="font-mono text-sm font-bold text-text-primary">{selectedNode.telemetry.throughput}</p>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider">
                CORE PROTOCOLS & DELIVERABLES
              </p>
              <ul className="space-y-1.5 text-xs text-text-secondary">
                {(selectedNode.keyResponsibilities || []).map((resp: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-subtle">
              <p className="font-mono text-[10px] text-text-muted uppercase tracking-wider mb-2">
                TECHNOLOGY STACK
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(Array.isArray(selectedNode.tech) ? selectedNode.tech : selectedNode.technology || []).map((t: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded-full border border-subtle bg-surface-elevated font-mono text-[10px] text-text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
