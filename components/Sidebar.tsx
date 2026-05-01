"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bot,
  MessagesSquare,
  Users,
  BarChart3,
  Settings,
  Wallet,
  Sparkles,
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Agents", href: "/agents", icon: Bot },
  { label: "AMA Sessions", href: "/sessions", icon: MessagesSquare },
  { label: "Holders", href: "/holders", icon: Users },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Treasury", href: "/treasury", icon: Wallet },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-[260px] h-screen sticky top-0 border-r border-white/5 bg-black-900/60 backdrop-blur-xl">
      <div className="px-6 py-5 border-b border-white/5">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center group-hover:border-green-500/50 transition-colors">
            <Image
              src="/vorena-logo.png"
              alt="Vorena"
              width={22}
              height={22}
              className="object-contain"
            />
          </div>
          <div>
            <div
              className="font-syne font-extrabold text-white text-[17px] tracking-[0.15em]"
              style={{ letterSpacing: "0.15em" }}
            >
              Vorena
            </div>
            <div className="font-mono text-[9px] text-green-500 tracking-widest uppercase">
              DApp Console
            </div>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <div className="px-3 mb-2 font-mono text-[10px] text-white/30 tracking-widest uppercase">
          Workspace
        </div>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname?.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-200",
                    active
                      ? "bg-green-500/10 text-green-500 border border-green-500/20 shadow-[0_0_20px_rgba(0,255,136,0.08)]"
                      : "text-white/60 hover:text-white hover:bg-white/[0.03] border border-transparent"
                  )}
                >
                  <Icon
                    size={17}
                    className={active ? "text-green-500" : "text-white/40"}
                  />
                  <span>{item.label}</span>
                  {active && (
                    <span className="ml-auto w-1 h-1 rounded-full bg-green-500 pulse-dot" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="m-3 p-4 rounded-2xl glass border-glow-hover relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-green-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={14} className="text-green-500" />
            <span className="font-mono text-[10px] text-green-500 tracking-widest uppercase">
              Pro Tier
            </span>
          </div>
          <p className="text-[12px] text-white/60 leading-relaxed mb-3">
            Unlock unlimited agents, custom personas, and priority on-chain
            execution.
          </p>
          <Link
            href="/upgrade"
            className="block text-center text-[12px] font-semibold text-black bg-green-500 hover:bg-green-400 rounded-full py-2 transition-all hover:scale-[1.02]"
          >
            Upgrade
          </Link>
        </div>
      </div>
    </aside>
  );
}
