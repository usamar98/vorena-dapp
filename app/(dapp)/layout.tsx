import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import MobileNav from "@/components/MobileNav";

export default function DAppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex bg-black relative">
      {/* Ambient grid bg */}
      <div className="grid-bg fixed inset-0 opacity-30 pointer-events-none" />

      {/* Ambient corner glow */}
      <div className="fixed -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-green-500/[0.04] blur-[120px] pointer-events-none" />
      <div className="fixed -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-green-500/[0.03] blur-[120px] pointer-events-none" />

      <Sidebar />
      <MobileNav />

      <div className="flex-1 flex flex-col min-w-0 relative">
        <Topbar />
        <main className="flex-1 px-5 lg:px-8 py-6 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
