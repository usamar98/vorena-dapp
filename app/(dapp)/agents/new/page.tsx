"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, Sparkles, ChevronRight, Check } from "lucide-react";
import { Card, CardHeader } from "@/components/Card";
import { Button } from "@/components/Button";
import toast from "react-hot-toast";

const personas = [
  { id: "moderator", title: "Community Moderator", desc: "Welcomes, moderates, and resolves disputes." },
  { id: "ama", title: "AMA Host", desc: "Hosts live AMAs and engages holders in real time." },
  { id: "concierge", title: "Holder Concierge", desc: "Token-gated 1-1 support for verified holders." },
  { id: "sentiment", title: "Sentiment Tracker", desc: "Monitors social sentiment across channels." },
];

export default function NewAgentPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [persona, setPersona] = useState("moderator");
  const [chain, setChain] = useState("base");

  const handleDeploy = () => {
    toast.success(`Agent "${name || "Untitled"}" queued for deployment`);
  };

  return (
    <div className="max-w-[920px] mx-auto space-y-6">
      <Link
        href="/agents"
        className="inline-flex items-center gap-1.5 text-[12px] text-white/50 hover:text-green-500 transition"
      >
        <ArrowLeft size={12} /> Back to Agents
      </Link>

      {/* Stepper */}
      <div className="flex items-center gap-3">
        {[
          { n: 1, label: "Persona" },
          { n: 2, label: "Identity" },
          { n: 3, label: "Deploy" },
        ].map((s, i, arr) => (
          <div key={s.n} className="flex items-center gap-3 flex-1">
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition ${
                  step >= s.n
                    ? "bg-green-500 text-black"
                    : "bg-white/5 text-white/40 border border-white/10"
                }`}
              >
                {step > s.n ? <Check size={12} /> : s.n}
              </div>
              <span
                className={`text-[12.5px] font-medium ${
                  step >= s.n ? "text-white" : "text-white/40"
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < arr.length - 1 && (
              <div
                className={`flex-1 h-px ${
                  step > s.n ? "bg-green-500/40" : "bg-white/10"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {step === 1 && (
        <Card>
          <CardHeader title="Choose a persona" subtitle="Pick a starting template — you can fine-tune later." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => setPersona(p.id)}
                className={`text-left rounded-2xl p-4 border transition relative overflow-hidden ${
                  persona === p.id
                    ? "border-green-500/40 bg-green-500/[0.06] glow-green-sm"
                    : "border-white/5 bg-white/[0.02] hover:border-white/15"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      persona === p.id
                        ? "bg-green-500/15 text-green-500"
                        : "bg-white/5 text-white/60"
                    }`}
                  >
                    <Bot size={16} />
                  </div>
                  <div>
                    <div className="font-syne font-semibold text-white text-[14px] mb-1">
                      {p.title}
                    </div>
                    <div className="text-[12px] text-white/50 leading-relaxed">
                      {p.desc}
                    </div>
                  </div>
                </div>
                {persona === p.id && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-green-500 text-black flex items-center justify-center">
                    <Check size={12} />
                  </div>
                )}
              </button>
            ))}
          </div>
          <div className="flex justify-end mt-6">
            <Button onClick={() => setStep(2)} iconRight={<ChevronRight size={14} />}>
              Continue
            </Button>
          </div>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader title="Agent identity" subtitle="Give your agent a name and pick its on-chain home." />
          <div className="space-y-5">
            <Field label="Agent name">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sentinel-01"
                className="w-full bg-black-800/60 border border-white/10 focus:border-green-500/40 rounded-xl px-4 py-3 text-[13.5px] text-white outline-none transition placeholder:text-white/30"
              />
            </Field>

            <Field label="Description">
              <textarea
                rows={3}
                placeholder="Describe what this agent does for your community…"
                className="w-full bg-black-800/60 border border-white/10 focus:border-green-500/40 rounded-xl px-4 py-3 text-[13.5px] text-white outline-none transition placeholder:text-white/30 resize-none"
              />
            </Field>

            <Field label="Network">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { id: "base", label: "Base" },
                  { id: "base-sepolia", label: "Base Sepolia" },
                  { id: "mainnet", label: "Ethereum" },
                  { id: "sepolia", label: "Sepolia" },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setChain(c.id)}
                    className={`py-2.5 rounded-xl text-[12px] font-medium border transition ${
                      chain === c.id
                        ? "border-green-500/40 bg-green-500/10 text-green-500"
                        : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </Field>
          </div>

          <div className="flex justify-between mt-6">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(3)} iconRight={<ChevronRight size={14} />}>
              Review
            </Button>
          </div>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader
            title="Review & deploy"
            subtitle="Sign with your wallet to publish this agent on-chain."
            action={<Sparkles size={14} className="text-green-500" />}
          />
          <div className="rounded-2xl bg-black-800/60 border border-white/5 p-5 space-y-3">
            <Row label="Persona" value={personas.find((p) => p.id === persona)?.title || "—"} />
            <Row label="Name" value={name || "Untitled Agent"} />
            <Row label="Network" value={chain} />
            <Row label="Estimated gas" value="~ $0.0021" />
            <Row label="Deployment time" value="< 60 seconds" />
          </div>
          <div className="flex justify-between mt-6">
            <Button variant="ghost" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button onClick={handleDeploy} icon={<Sparkles size={14} />}>
              Deploy Agent
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block font-mono text-[10px] text-white/50 uppercase tracking-widest mb-2">
        {label}
      </label>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-[13px]">
      <span className="text-white/50">{label}</span>
      <span className="text-white font-medium">{value}</span>
    </div>
  );
}
