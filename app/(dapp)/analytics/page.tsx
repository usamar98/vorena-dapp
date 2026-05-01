"use client";

import { Card, CardHeader } from "@/components/Card";
import { StatCard } from "@/components/StatCard";
import { Activity, TrendingUp, MessagesSquare, Zap } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Interactions" value="42,108" change="+12.4%" icon={MessagesSquare} trend="up" />
        <StatCard label="Avg. Latency" value="1.4s" change="-180ms" icon={Zap} trend="up" />
        <StatCard label="Resolution Rate" value="94%" change="+1.2%" icon={TrendingUp} trend="up" />
        <StatCard label="On-chain Calls" value="8,302" change="+22%" icon={Activity} trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader title="Interactions over time" subtitle="Hourly breakdown · last 14 days" />
          <BarChart />
        </Card>

        <Card>
          <CardHeader title="Top channels" subtitle="Where holders engage most" />
          <div className="space-y-4">
            {[
              { name: "Discord", pct: 62 },
              { name: "Telegram", pct: 24 },
              { name: "Web AMA", pct: 9 },
              { name: "X / Twitter", pct: 5 },
            ].map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-[12.5px] mb-1.5">
                  <span className="text-white/80">{c.name}</span>
                  <span className="font-mono text-white/60">{c.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400 glow-green-sm"
                    style={{ width: `${c.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function BarChart() {
  const bars = Array.from({ length: 28 }, () => Math.random() * 0.7 + 0.3);
  return (
    <div className="h-[220px] flex items-end gap-1.5 mt-2">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm bg-gradient-to-t from-green-500/30 to-green-500/80 hover:from-green-500/50 hover:to-green-400 transition-all"
          style={{ height: `${h * 100}%`, minWidth: "4px" }}
        />
      ))}
    </div>
  );
}
