"use client";

import { motion } from "motion/react";
import { Users, UserCheck, UserCog, MessageCircle, Eye, Shield, FileText, CheckCircle2 } from "lucide-react";
import { useState } from "react";

type RACI = "R" | "A" | "C" | "I" | "-";

interface Stakeholder {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
}

interface Section {
  id: string;
  name: string;
  description: string;
}

const stakeholders: Stakeholder[] = [
  { id: "s1", name: "Ananya Patel", role: "Legal Officer", department: "Legal", avatar: "AP" },
  { id: "s2", name: "Vikram Rao", role: "Sr. Legal Advisor", department: "Legal", avatar: "VR" },
  { id: "s3", name: "Dr. Sunita Menon", role: "Joint Secretary", department: "Admin", avatar: "SM" },
  { id: "s4", name: "Shri Ramesh Iyer", role: "Minister of IT", department: "Cabinet", avatar: "RI" },
  { id: "s5", name: "Finance Dept", role: "Budget Review", department: "Finance", avatar: "FD" },
  { id: "s6", name: "MeitY", role: "Technical Review", department: "IT", avatar: "MY" },
];

const sections: Section[] = [
  { id: "sec1", name: "Section 1: Scope", description: "Document scope and applicability" },
  { id: "sec2", name: "Section 2: Definitions", description: "Key terms and classifications" },
  { id: "sec3", name: "Section 3: Data Privacy", description: "Privacy and data handling" },
  { id: "sec4", name: "Section 4: Access Control", description: "Role-based permissions" },
  { id: "sec5", name: "Section 5: Compliance", description: "Regulatory compliance requirements" },
  { id: "sec6", name: "Section 6: Penalties", description: "Violation consequences" },
];

const matrix: Record<string, Record<string, RACI>> = {
  sec1: { s1: "R", s2: "A", s3: "I", s4: "I", s5: "C", s6: "-" },
  sec2: { s1: "R", s2: "A", s3: "C", s4: "I", s5: "-", s6: "C" },
  sec3: { s1: "C", s2: "A", s3: "R", s4: "I", s5: "-", s6: "C" },
  sec4: { s1: "C", s2: "C", s3: "A", s4: "R", s5: "-", s6: "R" },
  sec5: { s1: "R", s2: "A", s3: "R", s4: "I", s5: "C", s6: "C" },
  sec6: { s1: "R", s2: "A", s3: "C", s4: "A", s5: "C", s6: "-" },
};

const raciConfig = {
  R: { label: "Responsible", color: "text-accent", bg: "bg-accent/15", border: "border-accent/30", icon: <UserCog className="w-3 h-3" /> },
  A: { label: "Accountable", color: "text-destructive", bg: "bg-destructive/15", border: "border-destructive/30", icon: <UserCheck className="w-3 h-3" /> },
  C: { label: "Consulted", color: "text-hover", bg: "bg-gold/15", border: "border-gold/30", icon: <MessageCircle className="w-3 h-3" /> },
  I: { label: "Informed", color: "text-success", bg: "bg-success/15", border: "border-success/30", icon: <Eye className="w-3 h-3" /> },
  "-": { label: "Not Involved", color: "text-muted-foreground/50", bg: "bg-card/[0.03]", border: "border-border", icon: <div className="w-3 h-3" /> },
};

export function StakeholderRACIMatrix() {
  const [hoveredCell, setHoveredCell] = useState<{ section: string; stakeholder: string } | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-hover" />
          <h3 className="text-lg font-semibold text-foreground">Stakeholder RACI Matrix</h3>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">Document: IT-POLICY-2024</span>
      </div>

      <div className="flex gap-2 flex-wrap">
        {Object.entries(raciConfig).filter(([k]) => k !== "-").map(([key, config]) => (
          <div key={key} className={`flex items-center gap-1.5 text-[10px] px-2 py-1 rounded-lg border ${config.bg} ${config.border} ${config.color}`}>
            {config.icon}
            <span className="font-bold">{key}</span>
            <span className="text-muted-foreground">{config.label}</span>
          </div>
        ))}
      </div>

      <div className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-[10px] text-muted-foreground/70 uppercase tracking-wider p-3 min-w-[180px]">Section</th>
                {stakeholders.map((s) => (
                  <th key={s.id} className="text-center p-3 min-w-[80px]">
                    <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center text-[10px] font-bold text-hover mx-auto mb-1">
                      {s.avatar}
                    </div>
                    <div className="text-[10px] text-muted-foreground whitespace-nowrap">{s.name}</div>
                    <div className="text-[9px] text-muted-foreground/70">{s.department}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sections.map((section, si) => (
                <motion.tr
                  key={section.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: si * 0.05 }}
                  className="hover:bg-card/[0.02] transition-colors"
                >
                  <td className="p-3">
                    <div className="text-xs text-foreground font-medium">{section.name}</div>
                    <div className="text-[10px] text-muted-foreground/70">{section.description}</div>
                  </td>
                  {stakeholders.map((sh) => {
                    const cell = matrix[section.id][sh.id];
                    const config = raciConfig[cell];
                    const isHovered = hoveredCell?.section === section.id && hoveredCell?.stakeholder === sh.id;

                    return (
                      <td key={sh.id} className="p-2 text-center">
                        <button
                          onMouseEnter={() => setHoveredCell({ section: section.id, stakeholder: sh.id })}
                          onMouseLeave={() => setHoveredCell(null)}
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center text-sm font-bold transition-all mx-auto ${
                            isHovered ? `${config.bg} ${config.border} ${config.color} scale-110` : `${config.bg} ${config.border} ${config.color}`
                          }`}
                          title={`${sh.name}: ${config.label}`}
                        >
                          {cell}
                        </button>
                      </td>
                    );
                  })}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "Responsible", count: 6, color: "text-accent", bg: "bg-accent/5", border: "border-accent/15" },
          { label: "Accountable", count: 6, color: "text-destructive", bg: "bg-destructive/5", border: "border-destructive/15" },
          { label: "Consulted", count: 8, color: "text-hover", bg: "bg-gold/5", border: "border-gold/15" },
          { label: "Informed", count: 5, color: "text-success", bg: "bg-success/5", border: "border-success/15" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`${s.bg} ${s.border} border rounded-xl p-3 text-center`}
          >
            <div className={`text-lg font-bold font-mono ${s.color}`}>{s.count}</div>
            <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
