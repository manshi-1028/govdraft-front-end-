"use client";

import { motion } from "framer-motion";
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
  R: { label: "Responsible", color: "text-cyan-400", bg: "bg-cyan-500/15", border: "border-cyan-500/30", icon: <UserCog className="w-3 h-3" /> },
  A: { label: "Accountable", color: "text-rose-400", bg: "bg-rose-500/15", border: "border-rose-500/30", icon: <UserCheck className="w-3 h-3" /> },
  C: { label: "Consulted", color: "text-violet-400", bg: "bg-violet-500/15", border: "border-violet-500/30", icon: <MessageCircle className="w-3 h-3" /> },
  I: { label: "Informed", color: "text-emerald-400", bg: "bg-emerald-500/15", border: "border-emerald-500/30", icon: <Eye className="w-3 h-3" /> },
  "-": { label: "Not Involved", color: "text-white/20", bg: "bg-white/[0.03]", border: "border-white/[0.06]", icon: <div className="w-3 h-3" /> },
};

export function StakeholderRACIMatrix() {
  const [hoveredCell, setHoveredCell] = useState<{ section: string; stakeholder: string } | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-violet-400" />
          <h3 className="text-lg font-semibold text-white">Stakeholder RACI Matrix</h3>
        </div>
        <span className="text-xs text-white/40 font-mono">Document: IT-POLICY-2024</span>
      </div>

      <div className="flex gap-2 flex-wrap">
        {Object.entries(raciConfig).filter(([k]) => k !== "-").map(([key, config]) => (
          <div key={key} className={`flex items-center gap-1.5 text-[10px] px-2 py-1 rounded-lg border ${config.bg} ${config.border} ${config.color}`}>
            {config.icon}
            <span className="font-bold">{key}</span>
            <span className="text-white/50">{config.label}</span>
          </div>
        ))}
      </div>

      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left text-[10px] text-white/30 uppercase tracking-wider p-3 min-w-[180px]">Section</th>
                {stakeholders.map((s) => (
                  <th key={s.id} className="text-center p-3 min-w-[80px]">
                    <div className="w-8 h-8 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-[10px] font-bold text-violet-300 mx-auto mb-1">
                      {s.avatar}
                    </div>
                    <div className="text-[10px] text-white/50 whitespace-nowrap">{s.name}</div>
                    <div className="text-[9px] text-white/30">{s.department}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {sections.map((section, si) => (
                <motion.tr
                  key={section.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: si * 0.05 }}
                  className="hover:bg-white/[0.02] transition-colors"
                >
                  <td className="p-3">
                    <div className="text-xs text-white font-medium">{section.name}</div>
                    <div className="text-[10px] text-white/30">{section.description}</div>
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
          { label: "Responsible", count: 6, color: "text-cyan-400", bg: "bg-cyan-500/5", border: "border-cyan-500/15" },
          { label: "Accountable", count: 6, color: "text-rose-400", bg: "bg-rose-500/5", border: "border-rose-500/15" },
          { label: "Consulted", count: 8, color: "text-violet-400", bg: "bg-violet-500/5", border: "border-violet-500/15" },
          { label: "Informed", count: 5, color: "text-emerald-400", bg: "bg-emerald-500/5", border: "border-emerald-500/15" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`${s.bg} ${s.border} border rounded-xl p-3 text-center`}
          >
            <div className={`text-lg font-bold font-mono ${s.color}`}>{s.count}</div>
            <div className="text-[10px] text-white/30 uppercase tracking-wider">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
