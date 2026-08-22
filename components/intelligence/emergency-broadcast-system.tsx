"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Radio, AlertTriangle, Megaphone, Send, Clock, CheckCircle2, Eye, Users, AlertOctagon, Bell } from "lucide-react";
import { useState, useEffect } from "react";

interface Broadcast {
  id: string;
  priority: "critical" | "high" | "medium";
  title: string;
  message: string;
  sender: string;
  department: string;
  sentAt: string;
  recipients: number;
  readCount: number;
  acknowledged: number;
  expiry: string;
  channels: string[];
}

const broadcasts: Broadcast[] = [
  {
    id: "EB-2024-0012",
    priority: "critical",
    title: "Immediate Security Patch Required",
    message: "All systems must be patched against CVE-2024-53677 by 18:00 IST today. Zero-day exploit active in the wild. Contact CERT-In immediately if unable to comply.",
    sender: "National Cyber Security Coordinator",
    department: "PMO-Cyber",
    sentAt: "10 min ago",
    recipients: 2847,
    readCount: 1923,
    acknowledged: 1456,
    expiry: "6 hours",
    channels: ["Email", "SMS", "In-App", "IVR"],
  },
  {
    id: "EB-2024-0011",
    priority: "high",
    title: "Cabinet Meeting Rescheduled",
    message: "Tomorrow's cabinet meeting moved from 11:00 AM to 2:00 PM. All briefing documents must be updated and re-circulated by 20:00 IST.",
    sender: "Cabinet Secretariat",
    department: "Cabinet",
    sentAt: "45 min ago",
    recipients: 156,
    readCount: 148,
    acknowledged: 134,
    expiry: "12 hours",
    channels: ["Email", "In-App"],
  },
  {
    id: "EB-2024-0010",
    priority: "medium",
    title: "Quarterly Compliance Report Due",
    message: "All departments must submit Q3 compliance reports by November 30, 2024. Late submissions will be escalated to the Comptroller.",
    sender: "Ministry of Finance",
    department: "MoF",
    sentAt: "3 hours ago",
    recipients: 892,
    readCount: 756,
    acknowledged: 623,
    expiry: "7 days",
    channels: ["Email", "In-App"],
  },
];

const priorityConfig = {
  critical: {
    icon: <AlertOctagon className="w-5 h-5" />,
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/30",
    badge: "CRITICAL",
    pulse: "bg-rose-500",
  },
  high: {
    icon: <AlertTriangle className="w-5 h-5" />,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    badge: "HIGH",
    pulse: "bg-amber-500",
  },
  medium: {
    icon: <Bell className="w-5 h-5" />,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    badge: "MEDIUM",
    pulse: "bg-cyan-500",
  },
};

export function EmergencyBroadcastSystem() {
  const [activeBroadcasts, setActiveBroadcasts] = useState<Broadcast[]>(broadcasts);
  const [filter, setFilter] = useState<"all" | "critical" | "high" | "medium">("all");

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBroadcasts((prev) =>
        prev.map((b) => ({
          ...b,
          readCount: Math.min(b.readCount + Math.floor(Math.random() * 5), b.recipients),
          acknowledged: Math.min(b.acknowledged + Math.floor(Math.random() * 3), b.readCount),
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filtered = filter === "all" ? activeBroadcasts : activeBroadcasts.filter((b) => b.priority === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radio className="w-5 h-5 text-rose-400" />
          <h3 className="text-lg font-semibold text-white">Emergency Broadcast</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </span>
          <span className="text-xs text-rose-400 font-mono">LIVE</span>
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <Megaphone className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-medium text-white">New Broadcast</span>
        </div>
        <div className="flex gap-2">
          <input
            placeholder="Enter emergency message..."
            className="flex-1 bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-500/30"
          />
          <button className="flex items-center gap-2 px-4 py-2.5 bg-rose-500/20 border border-rose-500/30 rounded-xl text-sm text-rose-400 hover:bg-rose-500/30 transition-colors font-medium">
            <Send className="w-4 h-4" />
            Broadcast
          </button>
        </div>
      </div>

      <div className="flex gap-1">
        {(["all", "critical", "high", "medium"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-[11px] px-3 py-1.5 rounded-lg capitalize transition-all ${
              filter === f ? "bg-white/10 text-white border border-white/20" : "text-white/40 hover:text-white/60 border border-transparent"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((broadcast, index) => {
            const pr = priorityConfig[broadcast.priority];
            const readPercent = Math.round((broadcast.readCount / broadcast.recipients) * 100);
            const ackPercent = Math.round((broadcast.acknowledged / broadcast.recipients) * 100);

            return (
              <motion.div
                key={broadcast.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${pr.border}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${pr.bg} ${pr.color}`}>{pr.icon}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">{broadcast.title}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border font-bold ${pr.bg} ${pr.color} ${pr.border}`}>
                          {pr.badge}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-white/30 mt-0.5">
                        <span className="font-mono">{broadcast.id}</span>
                        <span>·</span>
                        <span>{broadcast.sender}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {broadcast.sentAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-white/30">Expires in</div>
                    <div className="text-xs text-white/60 font-mono">{broadcast.expiry}</div>
                  </div>
                </div>

                <p className="text-xs text-white/50 leading-relaxed mb-3">{broadcast.message}</p>

                <div className="flex items-center gap-1.5 mb-3">
                  <span className="text-[10px] text-white/30">Channels:</span>
                  {broadcast.channels.map((ch) => (
                    <span key={ch} className="text-[9px] px-1.5 py-0.5 bg-white/[0.06] text-white/40 rounded border border-white/[0.08]">
                      {ch}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-white/30 mb-1">
                      <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> Read</span>
                      <span className="font-mono">{readPercent}%</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${readPercent}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-cyan-500 rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-white/30 mb-1">
                      <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Ack</span>
                      <span className="font-mono">{ackPercent}%</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${ackPercent}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-1 text-[11px] text-white/40">
                    <Users className="w-3.5 h-3.5" />
                    <span className="font-mono">{broadcast.recipients.toLocaleString()}</span>
                    <span className="text-white/20">recipients</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
