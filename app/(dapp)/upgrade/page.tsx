"use client";

import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Check, Sparkles } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "Free",
    cadence: "",
    features: ["1 agent", "100 monthly interactions", "Community support", "Base testnet"],
    cta: "Current plan",
    disabled: true,
  },
  {
    name: "Pro",
    price: "$49",
    cadence: "/ month",
    features: [
      "Unlimited agents",
      "50k monthly interactions",
      "Priority on-chain execution",
      "Custom personas",
      "Email support",
    ],
    cta: "Upgrade to Pro",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    features: [
      "Dedicated infrastructure",
      "SLA-backed uptime",
      "Custom integrations",
      "On-chain attestations",
      "24/7 white-glove support",
    ],
    cta: "Talk to Sales",
  },
];

export default function UpgradePage() {
  return (
    <div className="max-w-[1100px] mx-auto space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-5">
          <Sparkles size={12} className="text-green-500" />
          <span className="font-mono text-[10.5px] text-green-500 tracking-[0.12em] uppercase">
            Vorena Plans
          </span>
        </div>
        <h2 className="font-syne font-bold text-white text-3xl md:text-4xl tracking-tight mb-3">
          Scale your agents with the right tier.
        </h2>
        <p className="text-white/50 text-[14px] max-w-xl mx-auto">
          Start free, upgrade when your community grows. Every tier ships with
          gasless onboarding and on-chain verifiable interactions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiers.map((t) => (
          <Card
            key={t.name}
            glow={!!t.highlight}
            className={t.highlight ? "border-green-500/30 bg-green-500/[0.03]" : ""}
          >
            {t.highlight && (
              <div className="inline-block mb-3 bg-green-500 text-black text-[10.5px] font-bold tracking-widest uppercase rounded-full px-2.5 py-0.5">
                Most popular
              </div>
            )}
            <div className="font-syne font-bold text-white text-xl mb-1">
              {t.name}
            </div>
            <div className="flex items-baseline gap-1 mb-5">
              <span className="font-syne font-extrabold text-white text-[36px] tracking-tight">
                {t.price}
              </span>
              {t.cadence && (
                <span className="text-white/40 text-[13px]">{t.cadence}</span>
              )}
            </div>

            <ul className="space-y-2.5 mb-6">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-[12.5px] text-white/70">
                  <Check size={14} className="text-green-500 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Button
              variant={t.highlight ? "primary" : "secondary"}
              disabled={t.disabled}
              className="w-full"
            >
              {t.cta}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
