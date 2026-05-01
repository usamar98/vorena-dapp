"use client";

import { Search, Filter, Download, Wallet, ExternalLink } from "lucide-react";
import { Card, CardHeader } from "@/components/Card";
import { Button } from "@/components/Button";
import { StatCard } from "@/components/StatCard";
import { Users, Coins, Activity } from "lucide-react";

const holders = [
  { addr: "0x7c4a8b3e1f9d2c5a4f6e8b0c1d3e5f7a9b2c4d6e", balance: 28412, share: 4.2, joined: "12d ago", tier: "Whale" },
  { addr: "0x9f3e2d4a6b8c1d3e5f7a9b2c4d6e8f0a2b4c6d8e", balance: 14209, share: 2.1, joined: "1mo ago", tier: "Whale" },
  { addr: "0x4b1d77fc6a8b2d4e6f8a0b2c4d6e8f0a2b4c6d8e", balance: 8203, share: 1.2, joined: "3mo ago", tier: "Holder" },
  { addr: "0x2a8c5e1f3b7d9e2c4a6b8d0e2f4a6c8e0d2f4a6c", balance: 5104, share: 0.76, joined: "5mo ago", tier: "Holder" },
  { addr: "0xd8f2a3b4c5e6d7f8a9b0c1d2e3f4a5b6c7d8e9f0", balance: 2891, share: 0.43, joined: "2w ago", tier: "Holder" },
  { addr: "0x33aabbccdd112233445566778899aabbccddeeff", balance: 1023, share: 0.15, joined: "6d ago", tier: "Newcomer" },
];

const tierColor = {
  Whale: "bg-green-500/10 text-green-500",
  Holder: "bg-blue-500/10 text-blue-400",
  Newcomer: "bg-white/5 text-white/60",
};

export default function HoldersPage() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Holders" value="1,284" change="+8.7%" icon={Users} trend="up" />
        <StatCard label="Whales (>1%)" value="14" change="+2" icon={Wallet} trend="up" />
        <StatCard label="Avg. Holding" value="824" change="+1.4%" icon={Coins} trend="up" />
        <StatCard label="Active 7d" value="612" change="+18%" icon={Activity} trend="up" />
      </div>

      <Card>
        <CardHeader
          title="Holder directory"
          subtitle="Token-gated holder list with on-chain verified balances"
          action={
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" icon={<Filter size={12} />}>
                Filter
              </Button>
              <Button variant="secondary" size="sm" icon={<Download size={12} />}>
                Export
              </Button>
            </div>
          }
        />

        <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-black-800/60 border border-white/5 mb-4">
          <Search size={14} className="text-white/40" />
          <input
            placeholder="Search by address or ENS…"
            className="bg-transparent outline-none text-[13px] text-white/80 placeholder:text-white/30 w-full"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto -mx-1">
          <table className="w-full text-left">
            <thead>
              <tr className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                <th className="py-3 px-2 font-medium">Address</th>
                <th className="py-3 px-2 font-medium">Balance</th>
                <th className="py-3 px-2 font-medium">Share</th>
                <th className="py-3 px-2 font-medium">Tier</th>
                <th className="py-3 px-2 font-medium">Joined</th>
                <th className="py-3 px-2 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {holders.map((h) => (
                <tr
                  key={h.addr}
                  className="border-t border-white/5 hover:bg-white/[0.015] transition group"
                >
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-500/30 to-green-500/0 border border-green-500/20 shrink-0" />
                      <span className="font-mono text-[12px] text-white">
                        {h.addr.slice(0, 6)}…{h.addr.slice(-4)}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-2 font-syne font-bold text-white text-[13.5px]">
                    {h.balance.toLocaleString()}
                  </td>
                  <td className="py-3 px-2 text-[12.5px] text-white/70">
                    {h.share}%
                  </td>
                  <td className="py-3 px-2">
                    <span
                      className={`text-[10.5px] font-medium px-2 py-0.5 rounded-full ${
                        tierColor[h.tier as keyof typeof tierColor]
                      }`}
                    >
                      {h.tier}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-[12px] text-white/50">
                    {h.joined}
                  </td>
                  <td className="py-3 px-2 text-right">
                    <button
                      className="opacity-0 group-hover:opacity-100 transition text-white/50 hover:text-green-500"
                      aria-label="Open in explorer"
                    >
                      <ExternalLink size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
