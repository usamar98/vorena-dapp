"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Search, Bell } from "lucide-react";
import { usePathname } from "next/navigation";

const titles: Record<string, { title: string; sub: string }> = {
  "/dashboard": { title: "Dashboard", sub: "Live overview of your Web3 agents" },
  "/agents": { title: "Agents", sub: "Deploy and manage your AI agents" },
  "/agents/new": { title: "Deploy New Agent", sub: "Configure a new AI agent" },
  "/sessions": { title: "AMA Sessions", sub: "Live and scheduled AMA events" },
  "/holders": { title: "Holders", sub: "Token-gated community insights" },
  "/analytics": { title: "Analytics", sub: "Engagement metrics & on-chain data" },
  "/treasury": { title: "Treasury", sub: "On-chain assets and transactions" },
  "/settings": { title: "Settings", sub: "Workspace and account preferences" },
};

export default function Topbar() {
  const pathname = usePathname() || "";
  const meta =
    titles[pathname] ||
    Object.entries(titles).find(([k]) => pathname.startsWith(k))?.[1] ||
    { title: "Vorena", sub: "" };

  return (
    <header className="sticky top-0 z-30 px-6 lg:px-8 py-4 border-b border-white/5 bg-black/70 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
            <span className="font-mono text-[10px] text-green-500 tracking-widest uppercase">
              Live · Base Mainnet
            </span>
          </div>
          <h1 className="font-syne font-bold text-white text-xl md:text-2xl truncate">
            {meta.title}
          </h1>
          {meta.sub && (
            <p className="text-[12.5px] text-white/40 truncate">{meta.sub}</p>
          )}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.03] border border-white/5 hover:border-green-500/20 transition-colors w-[260px]">
            <Search size={14} className="text-white/40" />
            <input
              type="text"
              placeholder="Search agents, sessions, holders…"
              className="bg-transparent outline-none text-[12.5px] text-white/80 placeholder:text-white/30 w-full"
            />
            <kbd className="hidden lg:inline-block font-mono text-[10px] text-white/30 border border-white/10 px-1.5 py-0.5 rounded">
              ⌘K
            </kbd>
          </div>

          <button
            aria-label="Notifications"
            className="relative w-10 h-10 rounded-full glass border-glow-hover flex items-center justify-center text-white/60 hover:text-white"
          >
            <Bell size={16} />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
          </button>

          <ConnectButton
            accountStatus={{ smallScreen: "avatar", largeScreen: "full" }}
            chainStatus="icon"
            showBalance={{ smallScreen: false, largeScreen: true }}
          />
        </div>
      </div>
    </header>
  );
}
