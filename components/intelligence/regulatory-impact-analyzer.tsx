"use client";

import { motion } from "motion/react";
import { Scale, AlertTriangle, CheckCircle2, ArrowRight, BookOpen, Gavel, FileText, Link2, ShieldAlert } from "lucide-react";
import { useState } from "react";

interface RegulatoryImpact {
  id: string;
  act: string;
  section: string;
  impact: "major" | "minor" | "none";
  description: string;
  requiresAmendment: boolean;
  crossRefs: string[];
  status: "compliant" | "needs-review" | "conflict";
}

const impacts: RegulatoryImpact[] = [
  {
    id: "1",
    act: "IT Act 2000",
    section: "Section 43A",
    impact: "major",
    description: "New data breach notification timeline (24h) conflicts with current 72h requirement",
    requiresAmendment: true,
    crossRefs: ["IT Rules 2011", "SPD Rules 2011"],
    status: "conflict",
  },
  {
    id: "2",
    act: "Official Secrets Act 1923",
    section: "Section 5",
    impact: "major",
    description: "Classification hierarchy expansion requires alignment with OSA definitions",
    requiresAmendment: true,
    crossRefs: ["Manual of Departmental Security Instructions"],
    status: "needs-review",
  },
  {
    id: "3",
    act: "RTI Act 2005",
    section: "Section 8(1)(a)",
    impact: "minor",
    description: "Exemption clauses remain compatible — no changes required",
    requiresAmendment: false,
    crossRefs: ["CIC Guidelines 2019"],
    status: "compliant",
  },
  {
    id: "4",
    act: "Digital Personal Data Protection Act 2023",
    section: "Section 12",
    impact: "major",
    description: "Consent framework must be integrated into document access workflows",
    requiresAmendment: true,
    crossRefs: ["DPDP Rules 2024", "Data Fiduciary Guidelines"],
    status: "needs-review",
  },
  {
    id: "5",
    act: "Evidence Act 1872",
    section: "Section 65B",
    impact: "minor",
    description: "Digital signature provisions already aligned with current policy",
    requiresAmendment: false,
    crossRefs: ["CCA Regulations 2020"],
    status: "compliant",
  },
  {
    id: "6",
    act: "National Security Act 1980",
    section: "Section 3",
    impact: "major",
    description: "Emergency data access provisions need explicit TOP SECRET protocol reference",
    requiresAmendment: true,
    crossRefs: ["MHA Circular 45/2023"],
    status: "needs-review",
  },
];

const impactConfig = {
  major: { color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20", badge: "MAJOR" },
  minor: { color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", badge: "MINOR" },
  none: { color: "text-success", bg: "bg-success/10", border: "border-success/20", badge: "NONE" },
};

const statusConfig = {
  compliant: { icon: <CheckCircle2 className="w-4 h-4" />, color: "text-success", label: "Compliant" },
  "needs-review": { icon: <AlertTriangle className="w-4 h-4" />, color: "text-warning", label: "Needs Review" },
  conflict: { icon: <ShieldAlert className="w-4 h-4" />, color: "text-destructive", label: "Conflict Detected" },
};

export function RegulatoryImpactAnalyzer() {
  const [filter, setFilter] = useState<"all" | "major" | "minor" | "compliant">("all");

  const filtered = filter === "all" ? impacts : filter === "compliant"
    ? impacts.filter((i) => i.status === "compliant")
    : impacts.filter((i) => i.impact === filter);

  const stats = {
    major: impacts.filter((i) => i.impact === "major").length,
    minor: impacts.filter((i) => i.impact === "minor").length,
    compliant: impacts.filter((i) => i.status === "compliant").length,
    conflicts: impacts.filter((i) => i.status === "conflict").length,
    needsAmendment: impacts.filter((i) => i.requiresAmendment).length,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-warning" />
          <h3 className="text-lg font-semibold text-foreground">Regulatory Impact Analyzer</h3>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">6 Acts analyzed</span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {[
          { label: "Major", value: stats.major, color: "text-destructive", bg: "bg-destructive/5", border: "border-destructive/15" },
          { label: "Minor", value: stats.minor, color: "text-warning", bg: "bg-warning/5", border: "border-warning/15" },
          { label: "Compliant", value: stats.compliant, color: "text-success", bg: "bg-success/5", border: "border-success/15" },
          { label: "Conflicts", value: stats.conflicts, color: "text-destructive", bg: "bg-destructive/5", border: "border-destructive/15" },
          { label: "Amendments", value: stats.needsAmendment, color: "text-accent", bg: "bg-accent/5", border: "border-accent/15" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`${s.bg} ${s.border} border rounded-xl p-2.5 text-center`}
          >
            <div className={`text-lg font-bold font-mono ${s.color}`}>{s.value}</div>
            <div className="text-[9px] text-muted-foreground/70 uppercase tracking-wider">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-1">
        {(["all", "major", "minor", "compliant"] as const).map((f) => (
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

      <div className="space-y-2 max-h-[450px] overflow-y-auto pr-1">
        {filtered.map((impact, index) => {
          const imp = impactConfig[impact.impact];
          const st = statusConfig[impact.status];

          return (
            <motion.div
              key={impact.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-card/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${imp.border} hover:bg-card/[0.05] transition-colors`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-card/[0.06] rounded-lg">
                    <Gavel className="w-4 h-4 text-muted-foreground/80" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{impact.act}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${imp.bg} ${imp.color} ${imp.border}`}>
                        {imp.badge}
                      </span>
                      {impact.requiresAmendment && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-accent/10 text-accent rounded border border-accent/20">
                          AMENDMENT REQUIRED
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground/80 font-mono">{impact.section}</div>
                  </div>
                </div>
                <div className={`flex items-center gap-1 text-[10px] ${st.color}`}>
                  {st.icon}
                  {st.label}
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed mb-2">{impact.description}</p>

              {impact.crossRefs.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] text-muted-foreground/70">Cross-references:</span>
                  {impact.crossRefs.map((ref, i) => (
                    <span key={i} className="flex items-center gap-1 text-[10px] px-2 py-0.5 bg-card/[0.05] text-muted-foreground rounded border border-border">
                      <Link2 className="w-2.5 h-2.5" />
                      {ref}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 p-3 bg-warning/5 border border-warning/15 rounded-xl">
        <BookOpen className="w-4 h-4 text-warning shrink-0" />
        <p className="text-xs text-warning/70">
          <span className="font-bold">{stats.needsAmendment}</span> acts require amendments before this document can be gazetted. Legal review mandatory.
        </p>
      </div>
    </div>
  );
}
