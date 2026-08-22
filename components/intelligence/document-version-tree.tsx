"use client";

import { motion } from "framer-motion";
import { GitBranch, GitMerge, GitCommit, User, Clock, FileText, ArrowRight, Tag, MessageSquare } from "lucide-react";
import { useState } from "react";

interface VersionNode {
  id: string;
  version: string;
  author: string;
  avatar: string;
  date: string;
  message: string;
  changes: { additions: number; deletions: number };
  branch: string;
  merged?: boolean;
  parentId?: string;
  children: string[];
  tags?: string[];
}

const nodes: VersionNode[] = [
  {
    id: "v1",
    version: "v1.0",
    author: "Ananya Patel",
    avatar: "AP",
    date: "Nov 10, 2024",
    message: "Initial draft created from template DEF-2023",
    changes: { additions: 142, deletions: 0 },
    branch: "main",
    children: ["v2", "v1-fork"],
    tags: ["draft"],
  },
  {
    id: "v1-fork",
    version: "v1.1-legal",
    author: "Vikram Rao",
    avatar: "VR",
    date: "Nov 12, 2024",
    message: "Legal review branch — clause amendments",
    changes: { additions: 23, deletions: 8 },
    branch: "legal-review",
    parentId: "v1",
    children: ["v2"],
  },
  {
    id: "v2",
    version: "v2.0",
    author: "Priya Sharma",
    avatar: "PS",
    date: "Nov 15, 2024",
    message: "Merged legal review + added compliance section",
    changes: { additions: 45, deletions: 12 },
    branch: "main",
    merged: true,
    parentId: "v1",
    children: ["v3", "v2-fork"],
    tags: ["review"],
  },
  {
    id: "v2-fork",
    version: "v2.1-ministry",
    author: "Dr. Sunita Menon",
    avatar: "SM",
    date: "Nov 17, 2024",
    message: "Ministry feedback branch — policy alignment",
    changes: { additions: 18, deletions: 5 },
    branch: "ministry-feedback",
    parentId: "v2",
    children: ["v3"],
  },
  {
    id: "v3",
    version: "v3.0",
    author: "Joint Committee",
    avatar: "JC",
    date: "Nov 20, 2024",
    message: "Final merge — ready for ministerial sign-off",
    changes: { additions: 12, deletions: 3 },
    branch: "main",
    merged: true,
    parentId: "v2",
    children: ["v4"],
    tags: ["final", "approved"],
  },
  {
    id: "v4",
    version: "v3.1",
    author: "Shri Ramesh Iyer",
    avatar: "RI",
    date: "Nov 21, 2024",
    message: "Minister corrections — Section 4.2 amended",
    changes: { additions: 4, deletions: 2 },
    branch: "main",
    parentId: "v3",
    children: [],
    tags: ["current"],
  },
];

const branchColors: Record<string, string> = {
  main: "border-cyan-500/30 bg-cyan-500/5",
  "legal-review": "bg-violet-500/5 border-violet-500/20",
  "ministry-feedback": "bg-amber-500/5 border-amber-500/20",
};

const tagColors: Record<string, string> = {
  draft: "bg-white/5 text-white/40 border-white/10",
  review: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  final: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  current: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
};

export function DocumentVersionTree() {
  const [selectedNode, setSelectedNode] = useState<string | null>("v4");

  const selected = nodes.find((n) => n.id === selectedNode);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-violet-400" />
          <h3 className="text-lg font-semibold text-white">Document Version Tree</h3>
        </div>
        <span className="text-xs text-white/40 font-mono">6 versions · 2 branches</span>
      </div>

      <div className="flex gap-3">
        {[
          { name: "main", color: "bg-cyan-500", label: "Main" },
          { name: "legal-review", color: "bg-violet-500", label: "Legal Review" },
          { name: "ministry-feedback", color: "bg-amber-500", label: "Ministry Feedback" },
        ].map((b) => (
          <div key={b.name} className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${b.color}`} />
            <span className="text-[10px] text-white/40">{b.label}</span>
          </div>
        ))}
      </div>

      <div className="relative">
        <div className="space-y-3">
          {nodes.map((node, index) => {
            const isSelected = selectedNode === node.id;
            const branchStyle = branchColors[node.branch] || "border-white/[0.08]";

            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => setSelectedNode(isSelected ? null : node.id)}
                className={`relative flex gap-4 cursor-pointer`}
              >
                {index < nodes.length - 1 && (
                  <div className="absolute left-[27px] top-[50px] w-0.5 h-[calc(100%-30px)] bg-white/[0.06]" />
                )}

                <div className="relative z-10">
                  <div className={`w-[54px] h-[54px] rounded-full border-2 flex items-center justify-center ${
                    isSelected ? "bg-cyan-500/10 border-cyan-400" : "bg-white/[0.05] border-white/[0.15]"
                  }`}>
                    {node.merged ? (
                      <GitMerge className="w-5 h-5 text-violet-400" />
                    ) : (
                      <GitCommit className={`w-5 h-5 ${isSelected ? "text-cyan-400" : "text-white/30"}`} />
                    )}
                  </div>
                </div>

                <div className={`flex-1 bg-white/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${
                  isSelected ? "border-cyan-500/30 bg-cyan-500/5" : branchStyle
                } hover:bg-white/[0.05] transition-colors`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white font-mono">{node.version}</span>
                      {node.tags?.map((tag) => (
                        <span key={tag} className={`text-[9px] px-1.5 py-0.5 rounded border ${tagColors[tag] || ""}`}>
                          {tag.toUpperCase()}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-white/30">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" /> {node.author}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {node.date}</span>
                    </div>
                  </div>

                  <p className="text-xs text-white/50 mb-2">{node.message}</p>

                  <div className="flex items-center gap-3 text-[11px] font-mono">
                    <span className="text-emerald-400">+{node.changes.additions}</span>
                    <span className="text-rose-400">−{node.changes.deletions}</span>
                    <span className="text-white/20">·</span>
                    <span className="text-white/30">{node.branch}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4"
        >
          <div className="text-[10px] text-white/30 uppercase tracking-wider mb-2">Version Details</div>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/[0.04] rounded-xl p-3 text-center">
              <div className="text-lg font-bold text-emerald-400 font-mono">+{selected.changes.additions}</div>
              <div className="text-[10px] text-white/30">Additions</div>
            </div>
            <div className="bg-white/[0.04] rounded-xl p-3 text-center">
              <div className="text-lg font-bold text-rose-400 font-mono">−{selected.changes.deletions}</div>
              <div className="text-[10px] text-white/30">Deletions</div>
            </div>
            <div className="bg-white/[0.04] rounded-xl p-3 text-center">
              <div className="text-lg font-bold text-cyan-400 font-mono">{selected.children.length}</div>
              <div className="text-[10px] text-white/30">Child Versions</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
