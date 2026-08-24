"use client";

import { motion, AnimatePresence } from "motion/react";
import { Activity, FileText, UserPlus, Lock, Edit3, Share2, Download, Eye, CheckCircle2, Clock } from "lucide-react";
import { useState, useEffect } from "react";

interface ActivityEvent {
  id: string;
  type: "created" | "edited" | "viewed" | "shared" | "downloaded" | "approved" | "login" | "classified";
  user: {
    name: string;
    avatar: string;
    department: string;
  };
  document?: string;
  details: string;
  timestamp: string;
  classification?: string;
}

const initialEvents: ActivityEvent[] = [
  {
    id: "1",
    type: "edited",
    user: { name: "Priya Sharma", avatar: "PS", department: "MeitY" },
    document: "IT Security Policy v4.0",
    details: "Modified Section 3.2 — added TOP SECRET classification",
    timestamp: "2 min ago",
    classification: "TOP SECRET",
  },
  {
    id: "2",
    type: "approved",
    user: { name: "Dr. Sunita Menon", avatar: "SM", department: "Cabinet Secretariat" },
    document: "Defence Procurement Guidelines",
    details: "Approved for ministerial sign-off",
    timestamp: "5 min ago",
    classification: "SECRET",
  },
  {
    id: "3",
    type: "viewed",
    user: { name: "Rajesh Kumar", avatar: "RK", department: "MoD" },
    document: "Annual Budget Proposal FY25",
    details: "Accessed from National Data Centre, Delhi",
    timestamp: "12 min ago",
    classification: "CONFIDENTIAL",
  },
  {
    id: "4",
    type: "classified",
    user: { name: "Ananya Patel", avatar: "AP", department: "Legal" },
    document: "Cabinet Meeting Minutes",
    details: "Upgraded from SECRET to TOP SECRET",
    timestamp: "18 min ago",
    classification: "TOP SECRET",
  },
  {
    id: "5",
    type: "shared",
    user: { name: "Vikram Rao", avatar: "VR", department: "DRDO" },
    document: "Research Contract Template",
    details: "Shared with 3 external vendors (NDA signed)",
    timestamp: "25 min ago",
    classification: "CONFIDENTIAL",
  },
  {
    id: "6",
    type: "login",
    user: { name: "Shri Ramesh Iyer", avatar: "RI", department: "Ministry of IT" },
    details: "Logged in from secure terminal — IP verified",
    timestamp: "32 min ago",
  },
  {
    id: "7",
    type: "downloaded",
    user: { name: "CBI Officer", avatar: "CB", department: "CBI" },
    document: "Investigation Cooperation Framework",
    details: "Downloaded with audit watermark",
    timestamp: "45 min ago",
    classification: "SECRET",
  },
  {
    id: "8",
    type: "created",
    user: { name: "Finance Dept", avatar: "FD", department: "Ministry of Finance" },
    document: "Q3 Expenditure Report",
    details: "New document created from template",
    timestamp: "1 hour ago",
    classification: "INTERNAL",
  },
];

const eventConfig = {
  created: { icon: <FileText className="w-4 h-4" />, color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
  edited: { icon: <Edit3 className="w-4 h-4" />, color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  viewed: { icon: <Eye className="w-4 h-4" />, color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
  shared: { icon: <Share2 className="w-4 h-4" />, color: "text-hover", bg: "bg-gold/10", border: "border-gold/20" },
  downloaded: { icon: <Download className="w-4 h-4" />, color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  approved: { icon: <CheckCircle2 className="w-4 h-4" />, color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  login: { icon: <UserPlus className="w-4 h-4" />, color: "text-muted-foreground", bg: "bg-foreground/[0.04]", border: "border-border" },
  classified: { icon: <Lock className="w-4 h-4" />, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20" },
};

const classificationColors = {
  PUBLIC: "text-success bg-success/10 border-success/20",
  INTERNAL: "text-accent bg-accent/10 border-accent/20",
  CONFIDENTIAL: "text-warning bg-warning/10 border-warning/20",
  SECRET: "text-destructive bg-destructive/10 border-destructive/20",
  "TOP SECRET": "text-hover bg-gold/10 border-gold/20",
};

export function RealTimeActivityStream() {
  const [events, setEvents] = useState<ActivityEvent[]>(initialEvents);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        const types: ActivityEvent["type"][] = ["viewed", "edited", "shared", "downloaded", "login"];
        const newEvent: ActivityEvent = {
          id: Date.now().toString(),
          type: types[Math.floor(Math.random() * types.length)],
          user: {
            name: ["Amit Shah", "Nirmala Sitharaman", "Rajnath Singh", "Piyush Goyal"][Math.floor(Math.random() * 4)],
            avatar: "AS",
            department: ["MHA", "MoF", "MoD", "MoC"][Math.floor(Math.random() * 4)],
          },
          document: ["Policy Draft", "Budget Sheet", "Security Memo", "Contract"][Math.floor(Math.random() * 4)],
          details: "Automated activity detected",
          timestamp: "Just now",
          classification: ["INTERNAL", "CONFIDENTIAL", "SECRET"][Math.floor(Math.random() * 3)],
        };
        setEvents((prev) => [newEvent, ...prev].slice(0, 12));
      }
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const filtered = filter === "all" ? events : events.filter((e) => e.type === filter);

  const filterOptions = [
    { key: "all", label: "All", count: events.length },
    { key: "edited", label: "Edits", count: events.filter((e) => e.type === "edited").length },
    { key: "viewed", label: "Views", count: events.filter((e) => e.type === "viewed").length },
    { key: "shared", label: "Shares", count: events.filter((e) => e.type === "shared").length },
    { key: "approved", label: "Approvals", count: events.filter((e) => e.type === "approved").length },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Real-Time Activity Stream</h3>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">{events.length} events</span>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1">
        {filterOptions.map((opt) => (
          <button
            key={opt.key}
            onClick={() => setFilter(opt.key)}
            className={`flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full transition-all whitespace-nowrap
              ${filter === opt.key ? "bg-foreground/[0.07] text-foreground border border-border" : "text-muted-foreground hover:text-foreground/80 hover:bg-foreground/[0.04] border border-transparent"}`}
          >
            <span className="font-mono">{opt.count}</span>
            {opt.label}
          </button>
        ))}
      </div>

      <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
        <AnimatePresence mode="popLayout">
          {filtered.map((event) => {
            const config = eventConfig[event.type];
            return (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={`flex items-start gap-3 p-3 rounded-xl border ${config.border} ${config.bg} backdrop-blur-sm`}
              >
                <div className={`mt-0.5 ${config.color}`}>{config.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium text-foreground">{event.user.name}</span>
                    <span className="text-[10px] text-muted-foreground/70 font-mono">{event.user.department}</span>
                    {event.classification && (
                      <span className={`text-[9px] px-1.5 py-0.5 rounded border font-mono uppercase tracking-wider ${classificationColors[event.classification as keyof typeof classificationColors] || ""}`}>
                        {event.classification}
                      </span>
                    )}
                  </div>
                  {event.document && (
                    <p className="text-xs text-foreground/75 mt-0.5 font-medium truncate">{event.document}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-0.5">{event.details}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Clock className="w-3 h-3 text-muted-foreground/70" />
                    <span className="text-[10px] text-muted-foreground/70 font-mono">{event.timestamp}</span>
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
