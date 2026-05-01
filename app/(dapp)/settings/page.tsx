"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/Card";
import { Button } from "@/components/Button";
import { useAccount, useDisconnect } from "wagmi";
import { Wallet, Bell, Globe, Shield, LogOut } from "lucide-react";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const [name, setName] = useState("Vorena Workspace");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(false);

  return (
    <div className="space-y-6 max-w-[920px] mx-auto">
      <Card>
        <CardHeader title="Workspace" subtitle="Profile and identity for this Vorena workspace." />
        <div className="space-y-5">
          <Field label="Workspace name">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black-800/60 border border-white/10 focus:border-green-500/40 rounded-xl px-4 py-3 text-[13.5px] text-white outline-none transition"
            />
          </Field>

          <Field label="Connected wallet">
            <div className="flex items-center justify-between gap-3 bg-black-800/60 border border-white/10 rounded-xl px-4 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500/30 to-green-500/0 border border-green-500/20 flex items-center justify-center text-green-500 shrink-0">
                  <Wallet size={14} />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[12px] text-white truncate">
                    {address || "Not connected"}
                  </div>
                  <div className="text-[10.5px] text-white/40 mt-0.5">
                    Base · L2
                  </div>
                </div>
              </div>
              {address && (
                <Button
                  variant="danger"
                  size="sm"
                  icon={<LogOut size={12} />}
                  onClick={() => disconnect()}
                >
                  Disconnect
                </Button>
              )}
            </div>
          </Field>
        </div>
        <div className="flex justify-end mt-6">
          <Button onClick={() => toast.success("Workspace saved")}>Save changes</Button>
        </div>
      </Card>

      <Card>
        <CardHeader title="Notifications" subtitle="How Vorena reaches you when things happen." />
        <div className="space-y-1">
          <Toggle
            icon={<Bell size={14} />}
            label="Email alerts"
            description="Critical events and weekly digest"
            value={emailAlerts}
            onChange={setEmailAlerts}
          />
          <Toggle
            icon={<Globe size={14} />}
            label="Browser push"
            description="Real-time alerts in this browser"
            value={pushAlerts}
            onChange={setPushAlerts}
          />
        </div>
      </Card>

      <Card>
        <CardHeader title="Security" subtitle="On-chain and account-level protection." />
        <div className="rounded-xl bg-black-800/60 border border-white/5 p-4 flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-green-500/10 text-green-500 border border-green-500/20 flex items-center justify-center shrink-0">
            <Shield size={15} />
          </div>
          <div className="flex-1">
            <div className="font-syne font-semibold text-white text-[14px] mb-1">
              Signing scopes
            </div>
            <p className="text-[12px] text-white/50 leading-relaxed">
              Approve which actions Vorena agents can sign autonomously. Granular,
              revocable, and on-chain auditable.
            </p>
          </div>
          <Button variant="secondary" size="sm">
            Configure
          </Button>
        </div>
      </Card>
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

function Toggle({
  icon,
  label,
  description,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-white/60 flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-[13.5px] text-white font-medium">{label}</div>
          <div className="text-[11.5px] text-white/40">{description}</div>
        </div>
      </div>
      <button
        onClick={() => onChange(!value)}
        role="switch"
        aria-checked={value}
        className={`shrink-0 w-11 h-6 rounded-full p-0.5 transition ${
          value ? "bg-green-500" : "bg-white/10"
        }`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-white transition-transform ${
            value ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
