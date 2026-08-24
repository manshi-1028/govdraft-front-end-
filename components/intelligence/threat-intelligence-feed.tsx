"use client";

import { motion, AnimatePresence } from "motion/react";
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
    color: "border-destructive/30 bg-destructive/5",
    badge: "bg-destructive/20 text-destructive border-destructive/30",
    icon: <ShieldAlert className="w-4 h-4 text-destructive" />,
    pulse: "bg-destructive",
  },
  warning: {
    color: "border-warning/30 bg-warning/5",
    badge: "bg-warning/20 text-warning border-warning/30",
    icon: <AlertTriangle className="w-4 h-4 text-warning" />,
    pulse: "bg-warning",
  },
  info: {
    color: "border-accent/30 bg-accent/5",
    badge: "bg-accent/20 text-accent border-accent/30",
    icon: <Info className="w-4 h-4 text-accent" />,
    pulse: "bg-accent",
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
          <Radio className="w-5 h-5 text-destructive" />
          <h3 className="text-lg font-semibold text-foreground">Threat Intelligence Feed</h3>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive"></span>
          </span>
        </div>
        <div className="flex gap-1">
          {(["all", "critical", "warning", "info"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[11px] px-2.5 py-1 rounded-lg capitalize transition-all ${
                filter === f
                  ? "bg-foreground/[0.07] text-foreground border border-foreground/15"
                  : "text-muted-foreground/80 hover:text-muted-foreground border border-transparent"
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
                className={`bg-card/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${config.color} hover:bg-card/[0.05] transition-colors group cursor-pointer`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {config.icon}
                    <span className="text-xs font-mono text-muted-foreground/80">{alert.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium uppercase ${config.badge}`}>
                      {alert.severity}
                    </span>
                    <ExternalLink className="w-3 h-3 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
                  </div>
                </div>

                <h4 className="text-sm font-medium text-foreground mb-1">{alert.title}</h4>
                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{alert.description}</p>

                <div className="flex items-center gap-4 text-[11px] text-muted-foreground/70">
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
                    <span className="font-mono text-accent/60">{alert.cve}</span>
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
