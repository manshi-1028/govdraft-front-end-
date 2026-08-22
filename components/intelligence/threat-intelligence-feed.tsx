"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, AlertTriangle, Info, Radio, ExternalLink, Clock, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

interface ThreatAlert {
  id: string;
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  source: string;
  timestamp: string;
  location?: string;
  cve?: string;
}

const initialAlerts: ThreatAlert[] = [
  {
    id: "THR-2024-0891",
    severity: "critical",
    title: "Zero-Day Exploit Detected in Apache Struts",
    description: "Active exploitation observed in the wild. CVE-2024-53677 allows remote code execution. Patch immediately.",
    source: "CERT-In Advisory",
    timestamp: "2 min ago",
    location: "National Data Centre, Delhi",
    cve: "CVE-2024-53677",
  },
  {
    id: "THR-2024-0890",
    severity: "warning",
    title: "Suspicious Login Patterns from Foreign IP Range",
    description: "Multiple failed authentication attempts detected from 185.220.101.x range. Auto-blocking enabled.",
    source: "SIEM Correlation Engine",
    timestamp: "15 min ago",
    location: "Ministry Portal Gateway",
  },
  {
    id: "THR-2024-0889",
    severity: "info",
    title: "New Phishing Campaign Targeting Government Officials",
    description: "Emails impersonating GST refund authority. 47 messages quarantined. Awareness bulletin issued.",
    source: "Email Security Gateway",
    timestamp: "1 hour ago",
  },
  {
    id: "THR-2024-0888",
    severity: "critical",
    title: "Ransomware Group 'BlackCat' Claims Ministry Breach",
    description: "Dark web monitoring detected leak site post. Investigating potential data exfiltration. IR team activated.",
    source: "Dark Web Intelligence",
    timestamp: "3 hours ago",
    location: "Ministry of Steel",
    cve: "CVE-2024-21413",
  },
  {
    id: "THR-2024-0887",
    severity: "warning",
    title: "SSL Certificate Expiring in 7 Days",
    description: "govdraft.gov.in certificate expires on 2024-12-01. Auto-renewal scheduled.",
    source: "Infrastructure Monitor",
    timestamp: "5 hours ago",
  },
];

const severityConfig = {
  critical: {
    color: "border-rose-500/30 bg-rose-500/5",
    badge: "bg-rose-500/20 text-rose-400 border-rose-500/30",
    icon: <ShieldAlert className="w-4 h-4 text-rose-400" />,
    pulse: "bg-rose-500",
  },
  warning: {
    color: "border-amber-500/30 bg-amber-500/5",
    badge: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    icon: <AlertTriangle className="w-4 h-4 text-amber-400" />,
    pulse: "bg-amber-500",
  },
  info: {
    color: "border-cyan-500/30 bg-cyan-500/5",
    badge: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    icon: <Info className="w-4 h-4 text-cyan-400" />,
    pulse: "bg-cyan-500",
  },
};

export function ThreatIntelligenceFeed() {
  const [alerts, setAlerts] = useState<ThreatAlert[]>(initialAlerts);
  const [filter, setFilter] = useState<"all" | "critical" | "warning" | "info">("all");

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newAlert: ThreatAlert = {
          id: `THR-2024-${String(Math.floor(Math.random() * 1000)).padStart(4, "0")}`,
          severity: Math.random() > 0.6 ? "critical" : Math.random() > 0.5 ? "warning" : "info",
          title: "Automated Security Scan Completed",
          description: "Routine vulnerability scan finished. No new critical findings.",
          source: "Automated Scanner",
          timestamp: "Just now",
        };
        setAlerts((prev) => [newAlert, ...prev].slice(0, 8));
      }
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const filtered = filter === "all" ? alerts : alerts.filter((a) => a.severity === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Radio className="w-5 h-5 text-rose-400" />
          <h3 className="text-lg font-semibold text-white">Threat Intelligence Feed</h3>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </span>
        </div>
        <div className="flex gap-1">
          {(["all", "critical", "warning", "info"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[11px] px-2.5 py-1 rounded-lg capitalize transition-all ${
                filter === f
                  ? "bg-white/10 text-white border border-white/20"
                  : "text-white/40 hover:text-white/60 border border-transparent"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
        <AnimatePresence mode="popLayout">
          {filtered.map((alert, index) => {
            const config = severityConfig[alert.severity];
            return (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, x: -30, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 30, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`bg-white/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${config.color} hover:bg-white/[0.05] transition-colors group cursor-pointer`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {config.icon}
                    <span className="text-xs font-mono text-white/40">{alert.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium uppercase ${config.badge}`}>
                      {alert.severity}
                    </span>
                    <ExternalLink className="w-3 h-3 text-white/20 group-hover:text-white/60 transition-colors" />
                  </div>
                </div>

                <h4 className="text-sm font-medium text-white mb-1">{alert.title}</h4>
                <p className="text-xs text-white/50 mb-3 leading-relaxed">{alert.description}</p>

                <div className="flex items-center gap-4 text-[11px] text-white/30">
                  <span className="flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> {alert.source}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {alert.timestamp}
                  </span>
                  {alert.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {alert.location}
                    </span>
                  )}
                  {alert.cve && (
                    <span className="font-mono text-cyan-400/60">{alert.cve}</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
