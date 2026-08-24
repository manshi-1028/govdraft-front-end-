"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { FileEdit, Clock, Send, CheckCircle, MoreHorizontal, Plus, MessageSquare, AlertCircle } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";

interface Draft {
  id: string;
  title: string;
  documentType: string;
  status: "drafting" | "in_review" | "changes_requested" | "approved";
  lastEdited: string;
  editor: string;
  comments: number;
  wordCount: number;
}

const mockDrafts: Draft[] = [
  { id: "1", title: "Q4 Security Policy Update", documentType: "Policy Document", status: "in_review", lastEdited: "2 hours ago", editor: "You", comments: 3, wordCount: 2450 },
  { id: "2", title: "Personnel Clearance Request — Level 3", documentType: "Form", status: "drafting", lastEdited: "5 hours ago", editor: "You", comments: 0, wordCount: 320 },
  { id: "3", title: "Infrastructure Hardening Proposal", documentType: "Technical Proposal", status: "changes_requested", lastEdited: "Yesterday", editor: "Sarah Chen", comments: 7, wordCount: 1890 },
  { id: "4", title: "Incident Response Plan v2.1", documentType: "Procedure", status: "approved", lastEdited: "3 days ago", editor: "Amara Whitfield", comments: 12, wordCount: 5600 },
  { id: "5", title: "Budget Allocation — Cybersecurity Division", documentType: "Budget", status: "in_review", lastEdited: "4 days ago", editor: "Marcus Johnson", comments: 2, wordCount: 890 },
  { id: "6", title: "Access Control Matrix Update", documentType: "Technical Document", status: "drafting", lastEdited: "1 week ago", editor: "You", comments: 1, wordCount: 1200 },
];

const statusConfig = {
  drafting: { label: "Drafting", color: "text-muted-foreground", bg: "bg-muted-foreground/10", border: "border-muted-foreground/20", icon: FileEdit },
  in_review: { label: "In Review", color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", icon: Clock },
  changes_requested: { label: "Changes Requested", color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", icon: AlertCircle },
  approved: { label: "Approved", color: "text-success", bg: "bg-success/10", border: "border-success/20", icon: CheckCircle },
};

export default function DraftsPage() {
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all" ? mockDrafts : mockDrafts.filter((d) => d.status === filter);

  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/dashboard' }, { label: 'Drafts' }]}>
      <PageHeader
        title="Drafts"
        subtitle="Track document drafts, reviews, and approval workflows."
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "Total Drafts", value: "12", color: "cyan" },
          { label: "In Review", value: "4", color: "amber" },
          { label: "Changes Requested", value: "2", color: "orange" },
          { label: "Approved", value: "6", color: "emerald" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.35 }}
            className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-5">
            <p className="text-[11px] font-medium text-muted-foreground/80 uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          {["all", "drafting", "in_review", "changes_requested", "approved"].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === f
                  ? "bg-card/[0.1] text-foreground border border-border"
                  : "text-muted-foreground hover:text-foreground/80 hover:bg-card/[0.05] border border-transparent"
              }`}>
              {f === "all" ? "All" : f.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-accent to-gold hover:from-accent hover:to-gold text-accent-foreground text-sm font-medium rounded-xl transition-all">
          <Plus className="w-4 h-4" /> New Draft
        </button>
      </div>

      {/* Draft Cards */}
      <div className="space-y-3">
        {filtered.map((draft, i) => {
          const status = statusConfig[draft.status];
          const StatusIcon = status.icon;
          return (
            <motion.div key={draft.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.3 }}
              className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-5 hover:bg-card/[0.05] hover:border-border transition-all group cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-base font-semibold text-foreground group-hover:text-accent transition-colors">{draft.title}</h3>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-full border ${status.bg} ${status.color} ${status.border}`}>
                      <StatusIcon className="w-3 h-3" /> {status.label}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground/80 mb-3">{draft.documentType}</p>
                  <div className="flex items-center gap-6 text-xs text-muted-foreground/80">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> Last edited {draft.lastEdited}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FileEdit className="w-3.5 h-3.5" /> {draft.editor}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5" /> {draft.comments} comments
                    </span>
                    <span className="font-mono">{draft.wordCount.toLocaleString()} words</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 rounded-lg hover:bg-card/[0.08] text-muted-foreground/80 hover:text-foreground transition-colors">
                    <Send className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-card/[0.08] text-muted-foreground/80 hover:text-foreground transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-16 text-center text-muted-foreground/70 text-sm">No drafts match the selected filter.</div>
      )}
    </AppShell>
  );
}
