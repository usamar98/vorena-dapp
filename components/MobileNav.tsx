"use client";

import { useState } from "react";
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
  Menu,
  X,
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

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 w-11 h-11 rounded-full glass border-glow-hover flex items-center justify-center text-white"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>

      {open && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <aside
            className="absolute left-0 top-0 bottom-0 w-[280px] bg-black-900 border-r border-white/5 p-5 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                  <Image
                    src="/vorena-logo.png"
                    alt="Vorena"
                    width={22}
                    height={22}
                    className="object-contain"
                  />
                </div>
                <span className="font-syne font-extrabold text-white text-lg tracking-[0.15em]">
                  Vorena
                </span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/60"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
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
                      onClick={() => setOpen(false)}
                      className={clsx(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition",
                        active
                          ? "bg-green-500/10 text-green-500 border border-green-500/20"
                          : "text-white/60 hover:text-white hover:bg-white/[0.03] border border-transparent"
                      )}
                    >
                      <Icon size={17} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      )}
    </>
  );
}
