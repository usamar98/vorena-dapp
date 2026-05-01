"use client";

import { useAccount, useBalance } from "wagmi";
import { Card, CardHeader } from "@/components/Card";
import { Button } from "@/components/Button";
import { ArrowDownRight, ArrowUpRight, ExternalLink, Wallet } from "lucide-react";

export default function TreasuryPage() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <Card glow>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <div className="font-mono text-[10px] text-green-500 tracking-widest uppercase mb-2">
              Connected Wallet
            </div>
            <div className="font-syne font-bold text-white text-3xl tracking-tight mb-2">
              {isConnected
                ? `${parseFloat(balance?.formatted || "0").toFixed(4)} ${balance?.symbol || "ETH"}`
                : "—"}
            </div>
            <div className="font-mono text-[12px] text-white/50">
              {address ? `${address.slice(0, 10)}…${address.slice(-8)}` : "Not connected"}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button icon={<ArrowUpRight size={14} />}>Send</Button>
            <Button variant="secondary" icon={<ArrowDownRight size={14} />}>
              Receive
            </Button>
            <Button variant="secondary" icon={<Wallet size={14} />}>
              Top-up Treasury
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title="Assets" subtitle="On-chain balances" />
          <div className="space-y-3">
            {[
              { sym: "ETH", name: "Ethereum", bal: balance?.formatted || "0.00", usd: "—" },
              { sym: "USDC", name: "USD Coin", bal: "12,420.50", usd: "$12,420.50" },
              { sym: "VRN", name: "Vorena Token", bal: "248,120", usd: "$8,420.10" },
            ].map((a) => (
              <div
                key={a.sym}
                className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-green-500/20 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500/20 to-green-500/0 border border-green-500/20 flex items-center justify-center font-mono font-bold text-green-500 text-[11px]">
                    {a.sym}
                  </div>
                  <div>
                    <div className="text-[13.5px] text-white font-medium">
                      {a.name}
                    </div>
                    <div className="text-[11px] text-white/40 font-mono">
                      {a.sym}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-syne font-bold text-white text-[14px]">
                    {parseFloat(a.bal).toLocaleString(undefined, { maximumFractionDigits: 4 })}
                  </div>
                  <div className="text-[11px] text-white/40 font-mono">
                    {a.usd}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Recent transactions" subtitle="On-chain activity" />
          <div className="space-y-1">
            {[
              { type: "in", label: "Received from 0x9f3e…d8e", amount: "+ 0.42 ETH", time: "2h" },
              { type: "out", label: "Agent deployment", amount: "- 0.0021 ETH", time: "5h" },
              { type: "out", label: "AMA reward distribution", amount: "- 1,200 VRN", time: "1d" },
              { type: "in", label: "Holder fee aggregation", amount: "+ 84 USDC", time: "2d" },
              { type: "out", label: "Indexer subscription", amount: "- 50 USDC", time: "3d" },
            ].map((t, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      t.type === "in"
                        ? "bg-green-500/10 text-green-500"
                        : "bg-white/5 text-white/60"
                    }`}
                  >
                    {t.type === "in" ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />}
                  </div>
                  <div>
                    <div className="text-[12.5px] text-white">{t.label}</div>
                    <div className="text-[10.5px] text-white/40">{t.time} ago</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`text-[12.5px] font-mono font-medium ${
                      t.type === "in" ? "text-green-500" : "text-white/70"
                    }`}
                  >
                    {t.amount}
                  </div>
                  <button className="text-white/30 hover:text-green-500 transition">
                    <ExternalLink size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
