"use client";

import { motion } from "motion/react";
import { FileText, ArrowUpRight, Sparkles, Shield } from "lucide-react";

interface SimilarDocument {
  id: string;
  title: string;
  similarity: number;
  classification: "PUBLIC" | "INTERNAL" | "CONFIDENTIAL" | "SECRET" | "TOP SECRET";
  department: string;
  date: string;
  matchReasons: string[];
}

const mockDocs: SimilarDocument[] = [
  {
    id: "1",
    title: "Ministry of Defence Procurement Guidelines 2024",
    similarity: 94,
    classification: "SECRET",
    department: "Ministry of Defence",
    date: "2024-11-15",
    matchReasons: ["Similar clause structure", "Shared legal references", "Common vendor list"],
  },
  {
    id: "2",
    title: "DRDO Research Contract Template v3.2",
    similarity: 87,
    classification: "CONFIDENTIAL",
    department: "DRDO",
    date: "2024-10-22",
    matchReasons: ["Identical payment terms", "Matching compliance section", "Same NDA language"],
  },
  {
    id: "3",
    title: "Home Affairs Security Protocol Amendment",
    similarity: 82,
    classification: "TOP SECRET",
    department: "Ministry of Home Affairs",
    date: "2024-09-30",
    matchReasons: ["Overlapping risk matrix", "Shared audit requirements"],
  },
  {
    id: "4",
    title: "CBI Investigation Cooperation Framework",
    similarity: 76,
    classification: "SECRET",
    department: "CBI",
    date: "2024-08-12",
    matchReasons: ["Similar inter-agency clauses", "Common evidentiary standards"],
  },
  {
    id: "5",
    title: "National Cyber Security Directive",
    similarity: 71,
    classification: "CONFIDENTIAL",
    department: "CERT-In",
    date: "2024-07-05",
    matchReasons: ["Matching incident response terms", "Shared reporting timelines"],
  },
];

const classificationColors = {
  PUBLIC: "bg-success/20 text-success border-success/30",
  INTERNAL: "bg-accent/20 text-accent border-accent/30",
  CONFIDENTIAL: "bg-warning/20 text-warning border-warning/30",
  SECRET: "bg-destructive/20 text-destructive border-destructive/30",
  "TOP SECRET": "bg-gold/20 text-hover border-gold/30",
};

function SimilarityBar({ score }: { score: number }) {
  let color = "bg-success";
  if (score < 80) color = "bg-accent";
  if (score < 70) color = "bg-warning";

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-card/[0.06] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
      <span className="text-sm font-mono text-foreground/80 w-10 text-right">{score}%</span>
    </div>
  );
}

export function AISimilarityEngine() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">AI Similarity Engine</h3>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">Powered by E-Sutraधार AI</span>
      </div>

      <div className="space-y-3">
        {mockDocs.map((doc, index) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4 hover:bg-card/[0.05] transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                    {doc.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground/80">{doc.department}</span>
                    <span className="text-muted-foreground/50">·</span>
                    <span className="text-xs text-muted-foreground/80 font-mono">{doc.date}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] px-2 py-1 rounded-full border font-medium ${classificationColors[doc.classification]}`}>
                  {doc.classification}
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-accent transition-colors" />
              </div>
            </div>

            <SimilarityBar score={doc.similarity} />

            <div className="flex flex-wrap gap-2 mt-3">
              {doc.matchReasons.map((reason, i) => (
                <span
                  key={i}
                  className="text-[11px] px-2 py-0.5 bg-card/[0.05] text-muted-foreground rounded-md border border-border"
                >
                  {reason}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
