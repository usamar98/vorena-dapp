"use client";

import Link from "next/link";
import { Bot, Plus, Search, MoreHorizontal, Zap } from "lucide-react";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";

const agents = [
  {
    name: "Sentinel-01",
    role: "Community Moderator",
    address: "0x7c4a8b3e1f9d2c5a4f6e8b0c1d3e5f7a9b2c4d6e",
    status: "active",
    chain: "Base",
    interactions: 8421,
    uptime: 99.9,
  },
  {
    name: "Oracle-Beta",
    role: "AMA Host",
    address: "0x9f3e2d4a6b8c1d3e5f7a9b2c4d6e8f0a2b4c6d8e",
    status: "active",
    chain: "Base",
    interactions: 4203,
    uptime: 98.7,
  },
  {
    name: "Holder-Concierge",
    role: "Token-Gated Support",
    address: "0x4b1d77fc6a8b2d4e6f8a0b2c4d6e8f0a2b4c6d8e",
    status: "active",
    chain: "Base",
    interactions: 2918,
    uptime: 100,
  },
  {
    name: "Pulse-Listener",
    role: "Sentiment Tracker",
    address: "0x2a8c5e1f3b7d9e2c4a6b8d0e2f4a6c8e0d2f4a6c",
    status: "paused",
    chain: "Base Sepolia",
    interactions: 412,
    uptime: 0,
  },
];

export default function AgentsPage() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/5 flex-1 max-w-md">
          <Search size={14} className="text-white/40" />
          <input
            placeholder="Search agents…"
            className="bg-transparent outline-none text-[13px] text-white/80 placeholder:text-white/30 w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          {["All", "Active", "Paused", "Drafts"].map((tab, i) => (
            <button
              key={tab}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition ${
                i === 0
                  ? "bg-green-500/15 text-green-500 border border-green-500/30"
                  : "text-white/50 border border-white/5 hover:border-white/15 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
          <Link href="/agents/new">
            <Button icon={<Plus size={14} />}>New Agent</Button>
          </Link>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <Card key={agent.name} className="!p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500/25 to-green-500/5 border border-green-500/20 flex items-center justify-center text-green-500 glow-green-sm">
                  <Bot size={20} />
                </div>
                <div>
                  <div className="font-syne font-semibold text-white text-[15px]">
                    {agent.name}
                  </div>
                  <div className="text-[11.5px] text-white/40">{agent.role}</div>
                </div>
              </div>
              <button
                aria-label="More actions"
                className="w-8 h-8 rounded-full hover:bg-white/5 text-white/40 hover:text-white flex items-center justify-center transition"
              >
                <MoreHorizontal size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span
                className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-medium ${
                  agent.status === "active"
                    ? "bg-green-500/10 text-green-500"
                    : "bg-yellow-500/10 text-yellow-400"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    agent.status === "active"
                      ? "bg-green-500 pulse-dot"
                      : "bg-yellow-400"
                  }`}
                />
                {agent.status === "active" ? "Live" : "Paused"}
              </span>
              <span className="text-[10.5px] text-white/40 px-2 py-0.5 rounded-full border border-white/5">
                {agent.chain}
              </span>
            </div>

            <div className="font-mono text-[10.5px] text-white/40 truncate mb-4 px-3 py-2 rounded-lg bg-black-800/60 border border-white/5">
              {agent.address}
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <div className="font-mono text-[9.5px] text-white/40 uppercase tracking-widest mb-1">
                  Interactions
                </div>
                <div className="font-syne font-bold text-white text-[17px]">
                  {agent.interactions.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="font-mono text-[9.5px] text-white/40 uppercase tracking-widest mb-1">
                  Uptime
                </div>
                <div className="font-syne font-bold text-white text-[17px]">
                  {agent.uptime}%
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="secondary" size="sm" className="flex-1">
                Configure
              </Button>
              <Button
                variant={agent.status === "active" ? "secondary" : "primary"}
                size="sm"
                icon={<Zap size={12} />}
                className="flex-1"
              >
                {agent.status === "active" ? "Pause" : "Activate"}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
