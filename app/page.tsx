"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAccount } from "wagmi";
import { useRouter } from "next/navigation";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { ArrowRight, Bot, Zap, Shield, Activity } from "lucide-react";

export default function ConnectPage() {
  const { isConnected } = useAccount();
  const router = useRouter();

  useEffect(() => {
    if (isConnected) {
      router.push("/dashboard");
    }
  }, [isConnected, router]);

  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center px-4 py-16">
      {/* Grid background */}
      <div className="grid-bg absolute inset-0 opacity-60 pointer-events-none" />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "rgba(0,255,136,0.05)",
          filter: "blur(80px)",
        }}
      />

      {/* V-shape lines */}
      <VShapeLines />

      <div className="relative z-10 w-full max-w-[1100px]">
        <div className="flex flex-col items-center text-center mb-12">
          {/* Brand badge */}
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-7">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full pulse-dot" />
            <span className="font-mono text-[11px] text-green-500 tracking-[0.12em] uppercase">
              Web3 AI Platform — Live on Base
            </span>
          </div>

          {/* Logo + Brand */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <Image
                src="/vorena-logo.png"
                alt="Vorena"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <span
              className="font-syne font-extrabold text-white text-2xl"
              style={{ letterSpacing: "0.18em" }}
            >
              Vorena
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-poppins font-extrabold text-white text-[40px] md:text-[64px] leading-[1.05] tracking-[-0.02em] max-w-3xl">
            Your control surface for{" "}
            <span className="text-glow text-green-500">on-chain agents</span>
          </h1>

          <p className="text-white/50 text-[15px] md:text-[17px] leading-[1.7] max-w-[580px] mt-5 mb-9">
            Connect your wallet to deploy AI agents, run AMAs, and engage your
            holders — all from one elegant control surface.
          </p>

          {/* Connect button */}
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <ConnectButton.Custom>
              {({ openConnectModal, mounted }) => (
                <button
                  onClick={openConnectModal}
                  disabled={!mounted}
                  className="glow-green-sm inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-poppins font-bold text-[14px] px-8 py-3.5 rounded-full tracking-[0.02em] transition-all hover:scale-[1.04]"
                >
                  Connect Wallet
                  <ArrowRight size={16} />
                </button>
              )}
            </ConnectButton.Custom>

            <Link
              href="https://vorena.live"
              target="_blank"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white border border-white/10 hover:border-green-500/40 font-poppins font-medium text-[14px] px-6 py-3.5 rounded-full transition-all"
            >
              Visit Website
            </Link>
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="rounded-2xl glass border-glow-hover p-5 text-left animate-fade-up opacity-0"
              style={{
                animationDelay: `${100 + i * 100}ms`,
                animationFillMode: "forwards",
              }}
            >
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-3 text-green-500">
                <f.icon size={17} />
              </div>
              <div className="font-syne font-semibold text-white text-[14px] mb-1">
                {f.title}
              </div>
              <div className="text-[12px] text-white/45 leading-relaxed">
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

const features = [
  {
    title: "Deploy Agents",
    desc: "Spin up autonomous AI agents in under 60 seconds.",
    icon: Bot,
  },
  {
    title: "Gasless UX",
    desc: "Zero-friction onboarding for your community.",
    icon: Zap,
  },
  {
    title: "On-chain Verified",
    desc: "Every interaction signed, traceable, and immutable.",
    icon: Shield,
  },
  {
    title: "Live 24/7",
    desc: "99.9% uptime, sub-2s latency on Base mainnet.",
    icon: Activity,
  },
];

function VShapeLines() {
  const lines = [
    { angle: -32, length: "38vh", opacity: 0.5 },
    { angle: -22, length: "44vh", opacity: 0.7 },
    { angle: -12, length: "50vh", opacity: 0.9 },
    { angle: 12, length: "50vh", opacity: 0.9 },
    { angle: 22, length: "44vh", opacity: 0.7 },
    { angle: 32, length: "38vh", opacity: 0.5 },
  ];

  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-0 w-[200px] h-[200px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,136,0.3) 0%, transparent 70%)",
          filter: "blur(30px)",
          transform: "translate(-50%, 50%)",
        }}
      />
      {lines.map((line, i) => (
        <div
          key={i}
          className="absolute bottom-0 left-1/2"
          style={{
            marginLeft: "-1px",
            width: "2px",
            height: line.length,
            transformOrigin: "bottom center",
            transform: `rotate(${line.angle}deg)`,
          }}
        >
          <div
            className="w-full h-full rounded-[1px]"
            style={{
              background: `linear-gradient(to top, #00ff88 0%, rgba(0,255,136,${line.opacity}) 40%, transparent 100%)`,
            }}
          />
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-full rounded-md"
            style={{
              background:
                "linear-gradient(to top, rgba(0,255,136,0.4) 0%, rgba(0,255,136,0.1) 50%, transparent 100%)",
              filter: "blur(6px)",
            }}
          />
        </div>
      ))}
    </div>
  );
}
