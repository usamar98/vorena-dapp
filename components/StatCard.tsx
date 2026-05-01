import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
  trend = "up",
}: {
  label: string;
  value: string;
  change?: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
}) {
  return (
    <div className="rounded-2xl glass border-glow-hover p-5 relative overflow-hidden group">
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-green-500/[0.06] rounded-full blur-2xl group-hover:bg-green-500/10 transition-colors pointer-events-none" />

      <div className="flex items-start justify-between mb-4 relative">
        <div className="font-mono text-[10px] text-white/40 tracking-widest uppercase">
          {label}
        </div>
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500">
            <Icon size={14} />
          </div>
        )}
      </div>

      <div className="font-syne font-bold text-white text-[28px] leading-none tracking-tight relative">
        {value}
      </div>

      {change && (
        <div className="flex items-center gap-1.5 mt-3 relative">
          <div
            className={clsx(
              "flex items-center gap-0.5 text-[11px] font-semibold px-1.5 py-0.5 rounded-md",
              trend === "up" && "bg-green-500/10 text-green-500",
              trend === "down" && "bg-red-500/10 text-red-400",
              trend === "neutral" && "bg-white/5 text-white/60"
            )}
          >
            {trend === "up" && <ArrowUpRight size={11} />}
            {trend === "down" && <ArrowDownRight size={11} />}
            {change}
          </div>
          <span className="text-[11px] text-white/40">vs last 7d</span>
        </div>
      )}
    </div>
  );
}
