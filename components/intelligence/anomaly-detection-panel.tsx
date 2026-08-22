"use client";

import { motion } from "framer-motion";
import { Brain, AlertTriangle, ShieldAlert, TrendingUp, TrendingDown, Activity, UserX, Clock, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

interface AnomalyEvent {
  id: string;
  severity: "critical" | "high" | "medium" | "low";
  type: string;
  description: string;
  user: string;
  timestamp: string;
  confidence: number;
  status: "open" | "investigating" | "resolved";
  location?: string;
}

const initialAnomalies: AnomalyEvent[] = [
  {
    id: "ANM-2024-0047",
    severity: "critical",
    type: "Impossible Travel",
    description: "User logged in from Delhi at 09:00 IST and Mumbai at 09:15 IST — physically impossible within 15 minutes.",
    user: "rajesh.kumar@gov.in",
    timestamp: "15 min ago",
    confidence: 99.2,
    status: "open",
    location: "Delhi → Mumbai",
  },
  {
    id: "ANM-2024-0046",
    severity: "high",
    type: "Off-Hours Access",
    description: "TOP SECRET document accessed at 03:42 AM by user with no night-shift clearance.",
    user: "ananya.patel@gov.in",
    timestamp: "2 hours ago",
    confidence: 94.7,
    status: "investigating",
    location: "National Data Centre",
  },
  {
    id: "ANM-2024-0045",
    severity: "high",
    type: "Mass Download",
    description: "User downloaded 47 SECRET documents in 8 minutes — 12x above baseline.",
    user: "vikram.rao@gov.in",
    timestamp: "4 hours ago",
    confidence: 97.1,
    status: "open",
  },
  {
    id: "ANM-2024-0044",
    severity: "medium",
    type: "Failed Login Burst",
    description: "23 failed login attempts in 2 minutes from single IP before successful auth.",
    user: "sunita.menon@gov.in",
    timestamp: "6 hours ago",
    confidence: 88.3,
    status: "resolved",
    location: "Bangalore Office",
  },
  {
    id: "ANM-2024-0043",
    severity: "medium",
    type: "Privilege Escalation",
    description: "User attempted to access documents above their clearance level 7 times.",
    user: "priya.sharma@gov.in",
    timestamp: "8 hours ago",
    confidence: 91.5,
    status: "investigating",
  },
];

const severityConfig = {
  critical: { color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20", icon: <ShieldAlert className="w-4 h-4" /> },
  high: { color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20", icon: <AlertTriangle className="w-4 h-4" /> },
  medium: { color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20", icon: <Activity className="w-4 h-4" /> },
  low: { color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", icon: <TrendingUp className="w-4 h-4" /> },
};

const statusConfig = {
  open: { label: "OPEN", color: "text-rose-400 bg-rose-500/10 border-rose-500/20" },
  investigating: { label: "INVESTIGATING", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
  resolved: { label: "RESOLVED", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
};

export function AnomalyDetectionPanel() {
  const [anomalies, setAnomalies] = useState<AnomalyEvent[]>(initialAnomalies);
  const [filter, setFilter] = useState<"all" | "critical" | "high" | "medium" | "low">("all");

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.75) {
        const newAnomaly: AnomalyEvent = {
          id: `ANM-2024-${String(Math.floor(Math.random() * 1000)).padStart(4, "0")}`,
          severity: Math.random() > 0.7 ? "critical" : Math.random() > 0.5 ? "high" : "medium",
          type: "New Pattern Detected",
          description: "ML model flagged unusual document access pattern.",
          user: "system@gov.in",
          timestamp: "Just now",
          confidence: 85 + Math.random() * 14,
          status: "open",
        };
        setAnomalies((prev) => [newAnomaly, ...prev].slice(0, 8));
      }
    }, 18000);
    return () => clearInterval(interval);
  }, []);

  const filtered = filter === "all" ? anomalies : anomalies.filter((a) => a.severity === filter);

  const stats = {
    critical: anomalies.filter((a) => a.severity === "critical" && a.status !== "resolved").length,
    high: anomalies.filter((a) => a.severity === "high" && a.status !== "resolved").length,
    total: anomalies.filter((a) => a.status !== "resolved").length,
    resolved: anomalies.filter((a) => a.status === "resolved").length,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-violet-400" />
          <h3 className="text-lg font-semibold text-white">Anomaly Detection</h3>
        </div>
        <span className="text-xs text-white/40 font-mono">ML Model: v2.4.1</span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "Critical", value: stats.critical, color: "text-rose-400", bg: "bg-rose-500/5", border: "border-rose-500/15" },
          { label: "High", value: stats.high, color: "text-amber-400", bg: "bg-amber-500/5", border: "border-amber-500/15" },
          { label: "Open", value: stats.total, color: "text-cyan-400", bg: "bg-cyan-500/5", border: "border-cyan-500/15" },
          { label: "Resolved", value: stats.resolved, color: "text-emerald-400", bg: "bg-emerald-500/5", border: "border-emerald-500/15" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`${s.bg} ${s.border} border rounded-xl p-3 text-center`}
          >
            <div className={`text-xl font-bold font-mono ${s.color}`}>{s.value}</div>
            <div className="text-[10px] text-white/30 uppercase tracking-wider">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-1">
        {(["all", "critical", "high", "medium", "low"] as const).map((f) => (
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

      <div className="space-y-2 max-h-[450px] overflow-y-auto pr-1">
        {filtered.map((anomaly, index) => {
          const sev = severityConfig[anomaly.severity];
          const stat = statusConfig[anomaly.status];
          return (
            <motion.div
              key={anomaly.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-white/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${sev.border} hover:bg-white/[0.05] transition-colors`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg ${sev.bg} ${sev.color}`}>{sev.icon}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-white/40">{anomaly.id}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${stat.color}`}>{stat.label}</span>
                    </div>
                    <span className="text-sm font-medium text-white">{anomaly.type}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono text-white/40">{anomaly.confidence.toFixed(1)}%</div>
                  <div className="text-[10px] text-white/20">confidence</div>
                </div>
              </div>

              <p className="text-xs text-white/50 leading-relaxed mb-2">{anomaly.description}</p>

              <div className="flex items-center gap-3 text-[11px] text-white/30">
                <span className="flex items-center gap-1"><UserX className="w-3 h-3" /> {anomaly.user}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {anomaly.timestamp}</span>
                {anomaly.location && (
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {anomaly.location}</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
