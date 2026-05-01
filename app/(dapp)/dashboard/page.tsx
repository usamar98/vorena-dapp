"use client";

import Link from "next/link";
import { useAccount } from "wagmi";
import {
  Bot,
  MessagesSquare,
  Users,
  Activity,
  Plus,
  ArrowUpRight,
  Zap,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Card, CardHeader } from "@/components/Card";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/Button";

export default function DashboardPage() {
  const { address } = useAccount();

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Hero strip */}
      <div className="relative overflow-hidden rounded-2xl glass-strong p-6 md:p-8">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-green-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={14} className="text-green-500" />
              <span className="font-mono text-[11px] text-green-500 tracking-widest uppercase">
                gm — welcome back
              </span>
            </div>
            <h2 className="font-syne font-bold text-white text-2xl md:text-[32px] leading-tight tracking-tight mb-2">
              Your agents are{" "}
              <span className="gradient-text">running smoothly.</span>
            </h2>
            <p className="text-white/50 text-[13.5px] max-w-xl">
              {address
                ? `${address.slice(0, 6)}…${address.slice(-4)} · 3 active agents · 1.2k holders engaged this week.`
                : "Connect your wallet to see live data."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/agents/new">
              <Button icon={<Plus size={14} />}>Deploy Agent</Button>
            </Link>
            <Link href="/sessions">
              <Button variant="secondary" iconRight={<ArrowUpRight size={14} />}>
                View Sessions
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Agents"
          value="3"
          change="+1"
          icon={Bot}
          trend="up"
        />
        <StatCard
          label="AMA Sessions"
          value="24"
          change="+12.4%"
          icon={MessagesSquare}
          trend="up"
        />
        <StatCard
          label="Holders Engaged"
          value="1,284"
          change="+8.7%"
          icon={Users}
          trend="up"
        />
        <StatCard
          label="On-chain Calls"
          value="42.1k"
          change="-2.1%"
          icon={Activity}
          trend="down"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Engagement chart */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Engagement Overview"
            subtitle="Holder interactions over the last 30 days"
            action={
              <div className="flex gap-1 text-[11px]">
                {["7d", "30d", "All"].map((p, i) => (
                  <button
                    key={p}
                    className={`px-2.5 py-1 rounded-full font-medium transition ${
                      i === 1
                        ? "bg-green-500/15 text-green-500 border border-green-500/30"
                        : "text-white/50 border border-transparent hover:text-white"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            }
          />
          <SparkChart />
          <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-white/5">
            {[
              { label: "Avg. Response", value: "1.4s" },
              { label: "Resolution Rate", value: "94%" },
              { label: "Sentiment", value: "+0.82" },
            ].map((m) => (
              <div key={m.label}>
                <div className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-1">
                  {m.label}
                </div>
                <div className="font-syne font-bold text-white text-lg">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Active agents */}
        <Card>
          <CardHeader
            title="Active Agents"
            subtitle="Your deployed AI agents"
            action={
              <Link
                href="/agents"
                className="text-[11px] font-medium text-green-500 hover:text-green-400"
              >
                View all
              </Link>
            }
          />
          <div className="space-y-3">
            {agents.map((a) => (
              <div
                key={a.name}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-green-500/20 transition group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500/20 to-green-500/5 border border-green-500/20 flex items-center justify-center text-green-500 shrink-0">
                  <Bot size={15} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-medium text-white truncate group-hover:text-green-500 transition">
                    {a.name}
                  </div>
                  <div className="font-mono text-[10px] text-white/40 truncate">
                    {a.id}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[11px] font-medium text-green-500 flex items-center gap-1 justify-end">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
                    Live
                  </div>
                  <div className="text-[10px] text-white/40 font-mono">
                    {a.uptime}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent activity */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent Activity"
            subtitle="On-chain events and agent actions"
          />
          <div className="space-y-2">
            {activities.map((a, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-2.5 border-b border-white/5 last:border-0"
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    a.type === "deploy"
                      ? "bg-green-500/10 text-green-500"
                      : a.type === "ama"
                      ? "bg-blue-500/10 text-blue-400"
                      : "bg-white/5 text-white/60"
                  }`}
                >
                  {a.type === "deploy" ? (
                    <Zap size={13} />
                  ) : a.type === "ama" ? (
                    <MessagesSquare size={13} />
                  ) : (
                    <Activity size={13} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] text-white truncate">
                    {a.text}
                  </div>
                  <div className="font-mono text-[10px] text-white/40">
                    {a.tx}
                  </div>
                </div>
                <div className="text-[11px] text-white/40 shrink-0">
                  {a.time}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Roadmap reminder */}
        <Card>
          <CardHeader
            title="System Status"
            subtitle="Network and agent health"
          />
          <div className="space-y-3">
            {[
              { label: "Agent Runtime", value: "Operational", ok: true },
              { label: "Base RPC", value: "Healthy · 1.1s", ok: true },
              { label: "AMA Scheduler", value: "Running", ok: true },
              { label: "Indexer", value: "Synced · block 12.4M", ok: true },
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      s.ok ? "bg-green-500 pulse-dot" : "bg-red-500"
                    }`}
                  />
                  <span className="text-[12.5px] text-white/80">{s.label}</span>
                </div>
                <span className="text-[11px] font-mono text-white/50">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/5">
            <Link
              href="/analytics"
              className="flex items-center justify-between text-[12px] text-green-500 hover:text-green-400"
            >
              <span className="flex items-center gap-1.5">
                <TrendingUp size={12} />
                View detailed metrics
              </span>
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

const agents = [
  { name: "Sentinel-01", id: "0x7c4a…b9e2", uptime: "99.9%" },
  { name: "Oracle-Beta", id: "0x9f3e…1ad5", uptime: "98.7%" },
  { name: "Holder-Concierge", id: "0x4b1d…77fc", uptime: "100%" },
];

const activities = [
  {
    type: "deploy",
    text: "Agent Sentinel-01 deployed on Base",
    tx: "0x4f3a…b821",
    time: "2m ago",
  },
  {
    type: "ama",
    text: "AMA session #024 started · 142 holders joined",
    tx: "0xab98…1c2d",
    time: "23m ago",
  },
  {
    type: "ama",
    text: "Oracle-Beta resolved 18 questions",
    tx: "0x7711…f0aa",
    time: "1h ago",
  },
  {
    type: "act",
    text: "Holder snapshot taken — 1,284 wallets",
    tx: "0xeed4…22b1",
    time: "3h ago",
  },
  {
    type: "deploy",
    text: "Persona update committed for Holder-Concierge",
    tx: "0x55cc…e9d0",
    time: "8h ago",
  },
];

function SparkChart() {
  // Decorative SVG sparkline — replace with real data viz later
  const points = [
    20, 28, 22, 36, 32, 48, 42, 60, 55, 72, 68, 84, 75, 92, 88, 100, 95, 112,
    105, 122, 118, 135, 130, 148, 142, 162, 158, 178, 170, 190,
  ];
  const max = Math.max(...points);
  const w = 100;
  const h = 100;
  const path = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * w;
      const y = h - (p / max) * h;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
  const area = `${path} L ${w} ${h} L 0 ${h} Z`;

  return (
    <div className="relative h-[180px] w-full">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00ff88" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#sparkFill)" />
        <path
          d={path}
          fill="none"
          stroke="#00ff88"
          strokeWidth="0.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 0 4px rgba(0,255,136,0.5))" }}
        />
      </svg>
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
    </div>
  );
}
