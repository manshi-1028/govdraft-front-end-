"use client";

import { motion } from "motion/react";
import { Shield, Lock, Eye, Users, Globe, Crown, ChevronRight, FileText, AlertTriangle } from "lucide-react";
import { useState } from "react";

type ClassificationLevel = "PUBLIC" | "INTERNAL" | "CONFIDENTIAL" | "SECRET" | "TOP SECRET";

interface ClassificationRule {
  level: ClassificationLevel;
  description: string;
  access: string;
  retention: string;
  encryption: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
}

const classifications: ClassificationRule[] = [
  {
    level: "PUBLIC",
    description: "Information suitable for unrestricted public access. Press releases, public notices, and general policies.",
    access: "No restrictions",
    retention: "7 years",
    encryption: "TLS in transit",
    icon: <Globe className="w-5 h-5" />,
    color: "text-success",
    bgColor: "bg-success/10",
    borderColor: "border-success/30",
  },
  {
    level: "INTERNAL",
    description: "Department-only information. Internal memos, operational procedures, and staff circulars.",
    access: "Government email required",
    retention: "10 years",
    encryption: "AES-128 minimum",
    icon: <Users className="w-5 h-5" />,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/30",
  },
  {
    level: "CONFIDENTIAL",
    description: "Sensitive operational data. Budget drafts, procurement details, and inter-departmental communications.",
    access: "Role-based + MFA",
    retention: "15 years",
    encryption: "AES-256 + HSM",
    icon: <Eye className="w-5 h-5" />,
    color: "text-warning",
    bgColor: "bg-warning/10",
    borderColor: "border-warning/30",
  },
  {
    level: "SECRET",
    description: "Classified national security information. Defence contracts, intelligence briefings, and strategic plans.",
    access: "Security clearance + need-to-know",
    retention: "25 years",
    encryption: "AES-256-GCM + air-gapped",
    icon: <Lock className="w-5 h-5" />,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/30",
  },
  {
    level: "TOP SECRET",
    description: "Highest classification. Cabinet-level decisions, nuclear protocols, and active operations.",
    access: "Cabinet / NSA clearance only",
    retention: "50 years / Permanent",
    encryption: "Quantum-resistant + SCIF only",
    icon: <Crown className="w-5 h-5" />,
    color: "text-hover",
    bgColor: "bg-gold/10",
    borderColor: "border-gold/30",
  },
];

interface ClassifiedDocument {
  id: string;
  title: string;
  level: ClassificationLevel;
  author: string;
  date: string;
  pages: number;
}

const mockDocs: ClassifiedDocument[] = [
  { id: "DOC-001", title: "Annual Budget Proposal FY25", level: "CONFIDENTIAL", author: "Finance Dept", date: "2024-11-20", pages: 142 },
  { id: "DOC-002", title: "Defence Procurement Guidelines", level: "SECRET", author: "MoD", date: "2024-11-18", pages: 89 },
  { id: "DOC-003", title: "Public Health Advisory", level: "PUBLIC", author: "MoHFW", date: "2024-11-21", pages: 12 },
  { id: "DOC-004", title: "Cabinet Meeting Minutes", level: "TOP SECRET", author: "Cabinet Sec", date: "2024-11-19", pages: 34 },
  { id: "DOC-005", title: "IT Security Policy v4.0", level: "INTERNAL", author: "MeitY", date: "2024-11-15", pages: 56 },
];

export function DataClassificationSystem() {
  const [selectedLevel, setSelectedLevel] = useState<ClassificationLevel | null>(null);

  const getClassConfig = (level: ClassificationLevel) => classifications.find((c) => c.level === level)!;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-hover" />
          <h3 className="text-lg font-semibold text-foreground">Data Classification System</h3>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {classifications.map((cls, index) => (
          <motion.button
            key={cls.level}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            onClick={() => setSelectedLevel(selectedLevel === cls.level ? null : cls.level)}
            className={`p-3 rounded-xl border transition-all text-left ${
              selectedLevel === cls.level
                ? `${cls.bgColor} ${cls.borderColor}`
                : "bg-card/[0.03] border-border hover:bg-card/[0.05]"
            }`}
          >
            <div className={`${cls.color} mb-2`}>{cls.icon}</div>
            <div className={`text-xs font-bold ${cls.color}`}>{cls.level}</div>
          </motion.button>
        ))}
      </div>

      {selectedLevel && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4"
        >
          {(() => {
            const cls = getClassConfig(selectedLevel);
            return (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className={`${cls.color}`}>{cls.icon}</span>
                  <h4 className={`text-sm font-bold ${cls.color}`}>{cls.level}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{cls.description}</p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-card/[0.04] rounded-xl p-3">
                    <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-1">Access</div>
                    <div className="text-xs text-foreground/75">{cls.access}</div>
                  </div>
                  <div className="bg-card/[0.04] rounded-xl p-3">
                    <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-1">Retention</div>
                    <div className="text-xs text-foreground/75">{cls.retention}</div>
                  </div>
                  <div className="bg-card/[0.04] rounded-xl p-3">
                    <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-1">Encryption</div>
                    <div className="text-xs text-foreground/75">{cls.encryption}</div>
                  </div>
                </div>
              </div>
            );
          })()}
        </motion.div>
      )}

      <div className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <h4 className="text-sm font-medium text-foreground">Classified Documents</h4>
          <span className="text-xs text-muted-foreground/80 font-mono">{mockDocs.length} documents</span>
        </div>
        <div className="divide-y divide-border">
          {mockDocs.map((doc, index) => {
            const cls = getClassConfig(doc.level);
            return (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="px-4 py-3 flex items-center justify-between hover:bg-card/[0.02] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-muted-foreground/70" />
                  <div>
                    <div className="text-sm text-foreground group-hover:text-accent transition-colors">{doc.title}</div>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground/80">
                      <span>{doc.author}</span>
                      <span>·</span>
                      <span>{doc.date}</span>
                      <span>·</span>
                      <span>{doc.pages} pages</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] px-2 py-1 rounded-full border font-medium ${cls.bgColor} ${cls.color} ${cls.borderColor}`}>
                    {doc.level}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 p-3 bg-warning/5 border border-warning/20 rounded-xl">
        <AlertTriangle className="w-4 h-4 text-warning shrink-0" />
        <p className="text-xs text-warning/80">
          Classification labels are mandatory. Misclassification is a punishable offence under the Official Secrets Act, 1923.
        </p>
      </div>
    </div>
  );
}
