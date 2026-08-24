"use client";

import { motion, AnimatePresence } from "motion/react";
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
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    badge: "CRITICAL",
    pulse: "bg-destructive",
  },
  high: {
    icon: <AlertTriangle className="w-5 h-5" />,
    color: "text-warning",
    bg: "bg-warning/10",
    border: "border-warning/30",
    badge: "HIGH",
    pulse: "bg-warning",
  },
  medium: {
    icon: <Bell className="w-5 h-5" />,
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
    badge: "MEDIUM",
    pulse: "bg-accent",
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
          <Radio className="w-5 h-5 text-destructive" />
          <h3 className="text-lg font-semibold text-foreground">Emergency Broadcast</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive"></span>
          </span>
          <span className="text-xs text-destructive font-mono">LIVE</span>
        </div>
      </div>

      <div className="bg-card/[0.03] border border-border rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <Megaphone className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-foreground">New Broadcast</span>
        </div>
        <div className="flex gap-2">
          <input
            placeholder="Enter emergency message..."
            className="flex-1 bg-card/[0.05] border border-border rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none focus:border-accent/30"
          />
          <button className="flex items-center gap-2 px-4 py-2.5 bg-destructive/20 border border-destructive/30 rounded-xl text-sm text-destructive hover:bg-destructive/30 transition-colors font-medium">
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
              filter === f ? "bg-foreground/[0.07] text-foreground border border-foreground/15" : "text-muted-foreground/80 hover:text-muted-foreground border border-transparent"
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
                className={`bg-card/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${pr.border}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${pr.bg} ${pr.color}`}>{pr.icon}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">{broadcast.title}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border font-bold ${pr.bg} ${pr.color} ${pr.border}`}>
                          {pr.badge}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-muted-foreground/70 mt-0.5">
                        <span className="font-mono">{broadcast.id}</span>
                        <span>·</span>
                        <span>{broadcast.sender}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {broadcast.sentAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-muted-foreground/70">Expires in</div>
                    <div className="text-xs text-muted-foreground font-mono">{broadcast.expiry}</div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed mb-3">{broadcast.message}</p>

                <div className="flex items-center gap-1.5 mb-3">
                  <span className="text-[10px] text-muted-foreground/70">Channels:</span>
                  {broadcast.channels.map((ch) => (
                    <span key={ch} className="text-[9px] px-1.5 py-0.5 bg-card/[0.06] text-muted-foreground/80 rounded border border-border">
                      {ch}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground/70 mb-1">
                      <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> Read</span>
                      <span className="font-mono">{readPercent}%</span>
                    </div>
                    <div className="h-1.5 bg-card/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${readPercent}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-accent rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground/70 mb-1">
                      <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Ack</span>
                      <span className="font-mono">{ackPercent}%</span>
                    </div>
                    <div className="h-1.5 bg-card/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${ackPercent}%` }}
                        transition={{ duration: 1 }}
                        className="h-full bg-success rounded-full"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground/80">
                    <Users className="w-3.5 h-3.5" />
                    <span className="font-mono">{broadcast.recipients.toLocaleString()}</span>
                    <span className="text-muted-foreground/50">recipients</span>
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
