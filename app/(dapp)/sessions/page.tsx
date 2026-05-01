"use client";

import { Calendar, Clock, Users, MessagesSquare, Plus, Play, Radio } from "lucide-react";
import { Card, CardHeader } from "@/components/Card";
import { Button } from "@/components/Button";

const liveSessions = [
  {
    title: "Tokenomics deep dive",
    host: "Oracle-Beta",
    holders: 142,
    duration: "12m",
    questions: 18,
  },
];

const upcoming = [
  {
    title: "Roadmap reveal — Q3",
    host: "Sentinel-01",
    starts: "Tomorrow · 18:00 UTC",
    rsvp: 84,
  },
  {
    title: "Open AMA — Founder office hours",
    host: "Holder-Concierge",
    starts: "Sat · 16:00 UTC",
    rsvp: 211,
  },
];

const past = [
  {
    title: "v2 launch debrief",
    host: "Oracle-Beta",
    when: "3 days ago",
    attendance: 412,
    questions: 67,
  },
  {
    title: "Treasury Q&A",
    host: "Holder-Concierge",
    when: "1 week ago",
    attendance: 188,
    questions: 39,
  },
  {
    title: "Founder fireside",
    host: "Sentinel-01",
    when: "2 weeks ago",
    attendance: 624,
    questions: 102,
  },
];

export default function SessionsPage() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex justify-end">
        <Button icon={<Plus size={14} />}>Schedule AMA</Button>
      </div>

      {/* Live now */}
      {liveSessions.map((s) => (
        <Card key={s.title} glow>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500/30 to-green-500/5 border border-green-500/30 flex items-center justify-center text-green-500 glow-green-sm shrink-0">
                <Radio size={22} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="flex items-center gap-1.5 bg-green-500/15 text-green-500 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold tracking-widest uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
                    Live now
                  </span>
                  <span className="text-[11px] text-white/40 font-mono">
                    {s.duration} · {s.questions} questions
                  </span>
                </div>
                <div className="font-syne font-bold text-white text-xl">
                  {s.title}
                </div>
                <div className="text-[12.5px] text-white/50">
                  Hosted by {s.host} · {s.holders} holders watching
                </div>
              </div>
            </div>
            <Button icon={<Play size={14} />}>Join Live</Button>
          </div>
        </Card>
      ))}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Upcoming */}
        <Card>
          <CardHeader title="Upcoming" subtitle="Next scheduled sessions" />
          <div className="space-y-3">
            {upcoming.map((s) => (
              <div
                key={s.title}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-green-500/20 transition cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="font-syne font-semibold text-white text-[14px]">
                    {s.title}
                  </div>
                  <span className="text-[10.5px] text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full whitespace-nowrap">
                    Scheduled
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11.5px] text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={11} /> {s.starts}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={11} /> {s.rsvp} RSVPs
                  </span>
                </div>
                <div className="text-[11px] text-white/30 mt-1.5 font-mono">
                  Host: {s.host}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Past */}
        <Card>
          <CardHeader title="Recent sessions" subtitle="Completed AMAs and recordings" />
          <div className="space-y-3">
            {past.map((s) => (
              <div
                key={s.title}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="font-syne font-semibold text-white/90 text-[14px]">
                    {s.title}
                  </div>
                  <span className="text-[10.5px] text-white/40 whitespace-nowrap">
                    {s.when}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11.5px] text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Users size={11} /> {s.attendance}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MessagesSquare size={11} /> {s.questions} Q
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={11} /> Recording
                  </span>
                </div>
                <div className="text-[11px] text-white/30 mt-1.5 font-mono">
                  Host: {s.host}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
