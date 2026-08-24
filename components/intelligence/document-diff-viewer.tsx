"use client";

import { motion } from "motion/react";
import { GitCompare, ChevronDown, FileText, Clock, User } from "lucide-react";
import { useState } from "react";

interface DiffLine {
  type: "context" | "addition" | "deletion" | "info";
  oldLine?: number;
  newLine?: number;
  content: string;
}

const mockDiff: DiffLine[] = [
  { type: "info", content: "@@ -15,7 +15,7 @@ Section 3.2: Data Classification Protocol" },
  { type: "context", oldLine: 15, newLine: 15, content: "  All government documents shall be classified according to the following hierarchy:" },
  { type: "deletion", oldLine: 16, content: "- 1. PUBLIC: Information suitable for general public access" },
  { type: "addition", newLine: 16, content: "+ 1. PUBLIC: Information suitable for general public access without restriction" },
  { type: "context", oldLine: 17, newLine: 17, content: "  2. INTERNAL: Department-only information" },
  { type: "context", oldLine: 18, newLine: 18, content: "  3. CONFIDENTIAL: Sensitive operational data" },
  { type: "deletion", oldLine: 19, content: "- 4. SECRET: Classified national security information" },
  { type: "addition", newLine: 19, content: "+ 4. SECRET: Classified national security information requiring need-to-know clearance" },
  { type: "addition", newLine: 20, content: "+ 5. TOP SECRET: Highest level classification — cabinet-level access only" },
  { type: "context", oldLine: 20, newLine: 21, content: "" },
  { type: "info", content: "@@ -42,5 +42,8 @@ Section 4.1: Access Control Matrix" },
  { type: "context", oldLine: 42, newLine: 44, content: "  The following access matrix defines role-based permissions:" },
  { type: "context", oldLine: 43, newLine: 45, content: "" },
  { type: "addition", newLine: 46, content: "+ | Role | PUBLIC | INTERNAL | CONFIDENTIAL | SECRET | TOP SECRET |" },
  { type: "addition", newLine: 47, content: "+ |------|--------|----------|--------------|--------|------------|" },
  { type: "addition", newLine: 48, content: "+ | Officer | ✓ | ✓ | ✓ | ✗ | ✗ |" },
  { type: "context", oldLine: 44, newLine: 49, content: "  | Director | ✓ | ✓ | ✓ | ✓ | ✗ |" },
  { type: "context", oldLine: 45, newLine: 50, content: "  | Secretary | ✓ | ✓ | ✓ | ✓ | ✓ |" },
];

const lineColors = {
  context: "bg-transparent text-foreground/75",
  addition: "bg-success/10 text-success border-l-2 border-success",
  deletion: "bg-destructive/10 text-destructive border-l-2 border-destructive",
  info: "bg-gold/10 text-hover border-l-2 border-gold",
};

const lineNumbers = {
  context: "text-muted-foreground/50",
  addition: "text-success/40",
  deletion: "text-destructive/40",
  info: "text-hover/40",
};

export function DocumentDiffViewer() {
  const [showUnchanged, setShowUnchanged] = useState(true);

  const filteredDiff = showUnchanged ? mockDiff : mockDiff.filter((l) => l.type !== "context");

  const stats = {
    additions: mockDiff.filter((l) => l.type === "addition").length,
    deletions: mockDiff.filter((l) => l.type === "deletion").length,
    unchanged: mockDiff.filter((l) => l.type === "context").length,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitCompare className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Document Diff Viewer</h3>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-success">+{stats.additions}</span>
          <span className="text-destructive">−{stats.deletions}</span>
          <span className="text-muted-foreground/70">~{stats.unchanged}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-destructive" />
            <span className="text-sm font-medium text-muted-foreground">Version 2.1</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground/80">
            <span className="flex items-center gap-1"><User className="w-3 h-3" /> Rajesh Kumar</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 3 days ago</span>
          </div>
        </div>
        <div className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-success" />
            <span className="text-sm font-medium text-foreground">Version 2.2</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-success/20 text-success rounded">CURRENT</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground/80">
            <span className="flex items-center gap-1"><User className="w-3 h-3" /> Priya Sharma</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 5 hours ago</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => setShowUnchanged(!showUnchanged)}
        className="flex items-center gap-2 text-xs text-muted-foreground/80 hover:text-muted-foreground transition-colors"
      >
        <ChevronDown className={`w-3 h-3 transition-transform ${showUnchanged ? "" : "-rotate-90"}`} />
        {showUnchanged ? "Hide unchanged lines" : "Show unchanged lines"}
      </button>

      <div className="bg-popover border border-border rounded-2xl overflow-hidden font-mono text-sm">
        <div className="flex border-b border-border">
          <div className="w-14 py-3 px-2 text-right text-xs text-muted-foreground/50 border-r border-border">Old</div>
          <div className="w-14 py-3 px-2 text-right text-xs text-muted-foreground/50 border-r border-border">New</div>
          <div className="flex-1 py-3 px-4 text-xs text-muted-foreground/50">Content</div>
        </div>
        <div className="max-h-[400px] overflow-y-auto">
          {filteredDiff.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: index * 0.02 }}
              className={`flex ${lineColors[line.type]}`}
            >
              <div className={`w-14 py-1 px-2 text-right text-xs border-r border-border ${lineNumbers[line.type]}`}>
                {line.oldLine || ""}
              </div>
              <div className={`w-14 py-1 px-2 text-right text-xs border-r border-border ${lineNumbers[line.type]}`}>
                {line.newLine || ""}
              </div>
              <div className="flex-1 py-1 px-4 whitespace-pre-wrap break-all">
                {line.content}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
