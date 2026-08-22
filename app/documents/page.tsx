"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { FileText, FileSpreadsheet, FileImage, Search, Plus, MoreHorizontal, Clock, User, Download } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";

interface Document {
  id: string;
  name: string;
  type: "pdf" | "docx" | "xlsx" | "jpg";
  status: "draft" | "under_review" | "approved" | "rejected";
  author: string;
  updatedAt: string;
  size: string;
}

const mockDocuments: Document[] = [
  { id: "1", name: "classified-budget-2026.pdf", type: "pdf", status: "under_review", author: "Sarah Chen", updatedAt: "2 hours ago", size: "2.4 MB" },
  { id: "2", name: "infrastructure-proposal-v3.docx", type: "docx", status: "draft", author: "You", updatedAt: "5 hours ago", size: "1.8 MB" },
  { id: "3", name: "security-audit-q3.pdf", type: "pdf", status: "approved", author: "Amara Whitfield", updatedAt: "Yesterday", size: "4.2 MB" },
  { id: "4", name: "personnel-roster-aug.xlsx", type: "xlsx", status: "approved", author: "Marcus Johnson", updatedAt: "2 days ago", size: "856 KB" },
  { id: "5", name: "facility-blueprint-level3.jpg", type: "jpg", status: "under_review", author: "Sarah Chen", updatedAt: "3 days ago", size: "12.1 MB" },
  { id: "6", name: "policy-update-draft.docx", type: "docx", status: "rejected", author: "You", updatedAt: "4 days ago", size: "980 KB" },
  { id: "7", name: "procurement-request-aug.pdf", type: "pdf", status: "under_review", author: "Sarah Chen", updatedAt: "5 days ago", size: "3.1 MB" },
  { id: "8", name: "training-schedule-q4.xlsx", type: "xlsx", status: "draft", author: "Amara Whitfield", updatedAt: "1 week ago", size: "1.2 MB" },
];

const statusConfig = {
  draft: { label: "Draft", color: "text-slate-400", bg: "bg-slate-500/10", border: "border-slate-500/20" },
  under_review: { label: "Under Review", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  approved: { label: "Approved", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  rejected: { label: "Rejected", color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" },
};

const fileIcons = {
  pdf: <FileText className="w-5 h-5 text-red-400" />,
  docx: <FileText className="w-5 h-5 text-blue-400" />,
  xlsx: <FileSpreadsheet className="w-5 h-5 text-emerald-400" />,
  jpg: <FileImage className="w-5 h-5 text-violet-400" />,
};

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filtered = mockDocuments.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || doc.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === "all" || doc.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/dashboard' }, { label: 'Documents' }]}>
      <PageHeader
        title="Documents"
        subtitle="Manage, review, and track document workflows across your workspace."
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "Total Documents", value: "142", icon: FileText, iconBg: "bg-cyan-500/10", iconColor: "text-cyan-400" },
          { label: "Under Review", value: "12", icon: Clock, iconBg: "bg-amber-500/10", iconColor: "text-amber-400" },
          { label: "Approved", value: "98", icon: FileText, iconBg: "bg-emerald-500/10", iconColor: "text-emerald-400" },
          { label: "Drafts", value: "32", icon: FileText, iconBg: "bg-slate-500/10", iconColor: "text-slate-400" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.35 }}
            className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-lg ${stat.iconBg} flex items-center justify-center`}>
                <stat.icon className={`w-4 h-4 ${stat.iconColor}`} />
              </div>
            </div>
            <p className="text-[11px] font-medium text-white/40 uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input type="text" placeholder="Search documents..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 transition-all" />
        </div>
        <div className="flex items-center gap-3">
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 cursor-pointer">
            <option value="all" className="bg-[#0a0f1c]">All Status</option>
            <option value="draft" className="bg-[#0a0f1c]">Draft</option>
            <option value="under_review" className="bg-[#0a0f1c]">Under Review</option>
            <option value="approved" className="bg-[#0a0f1c]">Approved</option>
            <option value="rejected" className="bg-[#0a0f1c]">Rejected</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white text-sm font-medium rounded-xl transition-all">
            <Plus className="w-4 h-4" /> Upload
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {["Document", "Status", "Author", "Last Updated", "Size", ""].map((h) => (
                <th key={h} className="text-left px-6 py-4 text-[11px] font-medium text-white/40 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((doc, i) => (
              <motion.tr key={doc.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04, duration: 0.3 }}
                className="border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors group cursor-pointer">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white/[0.06] flex items-center justify-center">
                      {fileIcons[doc.type]}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white group-hover:text-cyan-400 transition-colors">{doc.name}</p>
                      <p className="text-[11px] text-white/40 uppercase">{doc.type.toUpperCase()}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-1 text-[11px] font-medium rounded-full border ${statusConfig[doc.status].bg} ${statusConfig[doc.status].color} ${statusConfig[doc.status].border}`}>
                    {statusConfig[doc.status].label}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-white/30" />
                    <span className="text-sm text-white/60">{doc.author}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-white/50 font-mono">{doc.updatedAt}</td>
                <td className="px-6 py-4 text-sm text-white/50 font-mono">{doc.size}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 rounded-lg hover:bg-white/[0.08] text-white/40 hover:text-white transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-white/[0.08] text-white/40 hover:text-white transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-16 text-center text-white/30 text-sm">No documents found matching your criteria.</div>
        )}
      </div>
    </AppShell>
  );
}
