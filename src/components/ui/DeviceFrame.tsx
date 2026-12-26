import React from 'react';
import { ShieldCheck, Activity, Users, CreditCard, Layers, Database, Radio, Server, CheckCircle2 } from 'lucide-react';

interface DeviceFrameProps {
  type: 'browser' | 'mobile' | 'system' | 'highlights';
  highlights?: string[];
  projectId?: string;
  title: string;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ type, title, highlights = [] }) => {
  if (type === 'highlights') {
    return (
      <div className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-6 sm:p-8">
        <p className="text-sm font-semibold text-[var(--text-primary)] pb-4 border-b border-[var(--border-subtle)]">What I built</p>
        <ul className="divide-y divide-[var(--border-subtle)]">
          {highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 py-4 text-sm sm:text-base text-[var(--text-secondary)]">
              <CheckCircle2 className="w-4 h-4 mt-1 shrink-0 text-[var(--brand-accent)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (type === 'mobile') {
    return (
      <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[300px] aspect-[9/18.5] rounded-[40px] p-3 bg-zinc-900 border-4 border-zinc-700/80 shadow-2xl shadow-black/40 overflow-hidden select-none">
        {/* Dynamic Island / Camera Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 ml-auto mr-2" />
        </div>

        {/* Mobile Screen Surface */}
        <div className="w-full h-full bg-zinc-950 rounded-[30px] overflow-hidden flex flex-col pt-7 pb-3 px-3 text-zinc-100 font-sans border border-zinc-800/80">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5 mb-3">
            <div>
              <p className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">EMERALD MOBILE</p>
              <h4 className="text-xs font-bold text-white tracking-tight">{title}</h4>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[9px] font-mono text-emerald-400">ONLINE</span>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-zinc-900/90 border border-zinc-800 p-2 rounded-xl">
              <p className="text-[9px] text-zinc-400 uppercase font-mono">Disbursement</p>
              <p className="text-xs font-bold text-blue-400 mt-0.5 font-mono">₹ 14,80,000</p>
            </div>
            <div className="bg-zinc-900/90 border border-zinc-800 p-2 rounded-xl">
              <p className="text-[9px] text-zinc-400 uppercase font-mono">Active Loans</p>
              <p className="text-xs font-bold text-emerald-400 mt-0.5 font-mono">142 Approved</p>
            </div>
          </div>

          {/* Simulated List Items */}
          <div className="flex-1 space-y-2 overflow-hidden">
            <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/60 space-y-1.5">
              <div className="flex justify-between items-center text-[10px]">
                <span className="font-semibold text-zinc-200">KYC Verification</span>
                <span className="text-emerald-400 text-[9px] bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800">Verified</span>
              </div>
              <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full w-full" />
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/60 space-y-1.5">
              <div className="flex justify-between items-center text-[10px]">
                <span className="font-semibold text-zinc-200">Underwriting Matrix</span>
                <span className="text-blue-400 text-[9px] bg-blue-950/80 px-1.5 py-0.5 rounded border border-blue-800">Score 780</span>
              </div>
              <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                <div className="bg-blue-400 h-full w-4/5" />
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/60 space-y-1.5">
              <div className="flex justify-between items-center text-[10px]">
                <span className="font-semibold text-zinc-200">Disbursement Ledger</span>
                <span className="text-amber-400 text-[9px] bg-amber-950/80 px-1.5 py-0.5 rounded border border-amber-800">Queued</span>
              </div>
              <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                <div className="bg-amber-400 h-full w-2/3" />
              </div>
            </div>
          </div>

          {/* Bottom Nav Simulation */}
          <div className="mt-auto pt-2 border-t border-zinc-800/80 flex justify-around text-zinc-500 text-[10px]">
            <span className="text-blue-400 font-medium">Dashboard</span>
            <span>Ledger</span>
            <span>Profile</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'system') {
    return (
      <div className="w-full h-full min-h-[300px] rounded-2xl bg-zinc-950 border border-zinc-800/90 p-5 font-mono text-zinc-300 shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            <span className="text-xs text-zinc-400 ml-2 font-mono">card-lot-processor.service</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-zinc-400">
            <Radio className="w-3 h-3 text-blue-400 animate-pulse" />
            <span>AMQP 0-9-1</span>
          </div>
        </div>

        {/* System Diagnostics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
          <div className="bg-zinc-900/90 border border-zinc-800 p-3 rounded-xl">
            <div className="flex items-center gap-1.5 text-zinc-400 text-[10px] mb-1">
              <Database className="w-3 h-3 text-blue-400" />
              <span>TRANSACTIONS</span>
            </div>
            <p className="text-sm font-bold text-white">SERIALIZABLE</p>
            <p className="text-[10px] text-emerald-400 mt-1">ACID Verified</p>
          </div>

          <div className="bg-zinc-900/90 border border-zinc-800 p-3 rounded-xl">
            <div className="flex items-center gap-1.5 text-zinc-400 text-[10px] mb-1">
              <Layers className="w-3 h-3 text-amber-400" />
              <span>RABBITMQ QUEUE</span>
            </div>
            <p className="text-sm font-bold text-white">10,000 / min</p>
            <p className="text-[10px] text-zinc-400 mt-1">0 msg backlog</p>
          </div>

          <div className="bg-zinc-900/90 border border-zinc-800 p-3 rounded-xl col-span-2 sm:col-span-1">
            <div className="flex items-center gap-1.5 text-zinc-400 text-[10px] mb-1">
              <Server className="w-3 h-3 text-emerald-400" />
              <span>STATUS</span>
            </div>
            <p className="text-sm font-bold text-emerald-400">HEALTHY</p>
            <p className="text-[10px] text-zinc-400 mt-1">Uptime 99.99%</p>
          </div>
        </div>

        {/* Live Event Stream Simulation */}
        <div className="space-y-1.5 bg-black/60 p-3 rounded-xl border border-zinc-800/80 text-[11px]">
          <div className="flex items-center gap-2 text-zinc-400">
            <span className="text-emerald-400">16:42:01.104</span>
            <span className="text-blue-300">[INFO]</span>
            <span className="truncate">Exchange: card.provision.direct → Routing: lot.generate</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <span className="text-emerald-400">16:42:01.129</span>
            <span className="text-blue-300">[INFO]</span>
            <span className="truncate">Worker #3 consumed 250 records. Checksum: AES-GCM-256</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <span className="text-emerald-400">16:42:01.156</span>
            <span className="text-emerald-300">[ACK]</span>
            <span className="text-emerald-400 truncate">Batch #8942 committed to MySQL. Idempotency token saved.</span>
          </div>
        </div>
      </div>
    );
  }

  // Default: Browser Chrome Frame
  return (
    <div className="w-full h-full min-h-[300px] rounded-2xl bg-zinc-950 border border-zinc-800/90 shadow-2xl overflow-hidden flex flex-col font-sans">
      {/* Browser Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-zinc-700" />
          <span className="w-3 h-3 rounded-full bg-zinc-700" />
          <span className="w-3 h-3 rounded-full bg-zinc-700" />
        </div>
        <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400 max-w-xs truncate">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate">Illustration with sample data</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Browser Content */}
      <div className="flex-1 p-5 text-zinc-100 flex flex-col justify-between bg-gradient-to-b from-zinc-950 to-zinc-900/60">
        {/* Top Header of App */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4 mb-4">
          <div>
            <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest">ENTERPRISE SYSTEM</span>
            <h4 className="text-base font-bold text-white">{title}</h4>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono">
              Spring Boot 3.2
            </span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              JWT Active
            </span>
          </div>
        </div>

        {/* Dashboard Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div className="bg-zinc-900/80 border border-zinc-800 p-3 rounded-xl">
            <div className="flex items-center justify-between text-zinc-400 mb-1">
              <span className="text-[10px] font-mono uppercase">API Endpoints</span>
              <Activity className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <p className="text-lg font-bold text-white font-mono">100+ Shipped</p>
            <p className="text-[10px] text-zinc-500 mt-0.5">RESTful OpenAPI 3.0</p>
          </div>

          <div className="bg-zinc-900/80 border border-zinc-800 p-3 rounded-xl">
            <div className="flex items-center justify-between text-zinc-400 mb-1">
              <span className="text-[10px] font-mono uppercase">RBAC Scopes</span>
              <Users className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <p className="text-lg font-bold text-emerald-400 font-mono">5 Tiers</p>
            <p className="text-[10px] text-zinc-500 mt-0.5">Method-level security</p>
          </div>

          <div className="bg-zinc-900/80 border border-zinc-800 p-3 rounded-xl">
            <div className="flex items-center justify-between text-zinc-400 mb-1">
              <span className="text-[10px] font-mono uppercase">Avg P99 Latency</span>
              <CreditCard className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <p className="text-lg font-bold text-amber-300 font-mono">38ms</p>
            <p className="text-[10px] text-zinc-500 mt-0.5">HikariCP + Indexed JPA</p>
          </div>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between pt-3 border-t border-zinc-800 text-[11px] text-zinc-400 font-mono">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Zero Security Anomalies</span>
          </div>
          <span className="text-zinc-500">Node Cluster: Production-01</span>
        </div>
      </div>
    </div>
  );
};
