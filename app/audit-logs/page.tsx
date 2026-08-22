"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Search, Download, Shield, FileText, Lock, RefreshCw, AlertTriangle } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";

interface AuditEvent {
  id: string;
  type: "login" | "logout" | "document_access" | "document_edit" | "session_revoked" | "password_change" | "permission_change";
  actor: string;
  target: string;
  ip: string;
  timestamp: string;
  severity: "info" | "warning" | "critical";
}

const mockEvents: AuditEvent[] = [
  { id: "1", type: "login", actor: "sarah.chen@govdraft.io", target: "Chrome / Windows", ip: "203.0.113.45", timestamp: "2 min ago", severity: "info" },
  { id: "2", type: "document_access", actor: "sarah.chen@govdraft.io", target: "classified-budget-2026.pdf", ip: "203.0.113.45", timestamp: "5 min ago", severity: "info" },
  { id: "3", type: "session_revoked", actor: "amara.whitfield@govdraft.io", target: "Family 550e84... (Firefox / Linux)", ip: "198.51.100.22", timestamp: "15 min ago", severity: "warning" },
  { id: "4", type: "password_change", actor: "marcus.johnson@govdraft.io", target: "Own account", ip: "192.168.1.105", timestamp: "1 hour ago", severity: "info" },
  { id: "5", type: "document_edit", actor: "sarah.chen@govdraft.io", target: "infrastructure-proposal-v3.docx", ip: "203.0.113.45", timestamp: "2 hours ago", severity: "info" },
  { id: "6", type: "permission_change", actor: "amara.whitfield@govdraft.io", target: "marcus.johnson@govdraft.io → Admin", ip: "198.51.100.22", timestamp: "3 hours ago", severity: "critical" },
  { id: "7", type: "login", actor: "amara.whitfield@govdraft.io", target: "Safari / macOS", ip: "198.51.100.22", timestamp: "4 hours ago", severity: "info" },
  { id: "8", type: "logout", actor: "sarah.chen@govdraft.io", target: "Chrome / Windows (Session expired)", ip: "203.0.113.45", timestamp: "5 hours ago", severity: "info" },
  { id: "9", type: "document_access", actor: "marcus.johnson@govdraft.io", target: "security-audit-q3.pdf", ip: "192.168.1.105", timestamp: "6 hours ago", severity: "warning" },
  { id: "10", type: "session_revoked", actor: "system", target: "Family 550e84... (Edge / Windows) — Expired", ip: "—", timestamp: "8 hours ago", severity: "info" },
];

const eventConfig = {
  login: { icon: Lock, color: "text-emerald-400", bg: "bg-emerald-500/10", label: "Login" },
  logout: { icon: Lock, color: "text-slate-400", bg: "bg-slate-500/10", label: "Logout" },
  document_access: { icon: FileText, color: "text-cyan-400", bg: "bg-cyan-500/10", label: "Document Access" },
  document_edit: { icon: FileText, color: "text-blue-400", bg: "bg-blue-500/10", label: "Document Edit" },
  session_revoked: { icon: RefreshCw, color: "text-amber-400", bg: "bg-amber-500/10", label: "Session Revoked" },
  password_change: { icon: Shield, color: "text-violet-400", bg: "bg-violet-500/10", label: "Password Change" },
  permission_change: { icon: AlertTriangle, color: "text-red-400", bg: "bg-red-500/10", label: "Permission Change" },
};

const severityConfig = {
  info: { dot: "bg-emerald-400", label: "Info" },
  warning: { dot: "bg-amber-400", label: "Warning" },
  critical: { dot: "bg-red-400", label: "Critical" },
};

export default function AuditLogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const filtered = mockEvents.filter((event) => {
    const matchesSearch = event.actor.toLowerCase().includes(searchQuery.toLowerCase()) || event.target.toLowerCase().includes(searchQuery.toLowerCase()) || event.ip.includes(searchQuery);
    const matchesType = filterType === "all" || event.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/dashboard' }, { label: 'Audit Logs' }]}>
      <PageHeader
        title="Audit Logs"
        subtitle="Complete security and activity audit trail for your workspace."
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-8">
        {[
          { label: "Total Events", value: "1,247", color: "cyan" },
          { label: "Last 24h", value: "48", color: "emerald" },
          { label: "Warnings", value: "12", color: "amber" },
          { label: "Critical", value: "3", color: "red" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.35 }}
            className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-5">
            <p className="text-[11px] font-medium text-white/40 uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input type="text" placeholder="Search events, actors, IPs..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 transition-all" />
        </div>
        <div className="flex items-center gap-3">
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
            className="bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 cursor-pointer">
            <option value="all" className="bg-[#0a0f1c]">All Events</option>
            <option value="login" className="bg-[#0a0f1c]">Login</option>
            <option value="logout" className="bg-[#0a0f1c]">Logout</option>
            <option value="document_access" className="bg-[#0a0f1c]">Document Access</option>
            <option value="document_edit" className="bg-[#0a0f1c]">Document Edit</option>
            <option value="session_revoked" className="bg-[#0a0f1c]">Session Revoked</option>
            <option value="password_change" className="bg-[#0a0f1c]">Password Change</option>
            <option value="permission_change" className="bg-[#0a0f1c]">Permission Change</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-white/[0.1] rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/[0.05] transition-all">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Event", "Actor", "Target", "IP Address", "Severity", "Time"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-[11px] font-medium text-white/40 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((event, i) => {
                const config = eventConfig[event.type];
                const EventIcon = config.icon;
                const sev = severityConfig[event.severity];
                return (
                  <motion.tr key={event.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03, duration: 0.3 }}
                    className="border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center`}>
                          <EventIcon className={`w-4 h-4 ${config.color}`} />
                        </div>
                        <span className="text-sm font-medium text-white">{config.label}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-white/70">{event.actor}</td>
                    <td className="px-6 py-4 text-sm text-white/60">{event.target}</td>
                    <td className="px-6 py-4 text-xs text-white/50 font-mono">{event.ip}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${sev.dot}`} />
                        <span className="text-xs text-white/50">{sev.label}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-white/40 font-mono">{event.timestamp}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-16 text-center text-white/30 text-sm">No audit events match your criteria.</div>
        )}
      </div>
    </AppShell>
  );
}
