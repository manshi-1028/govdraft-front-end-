"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowUpDown, Globe, Smartphone, Monitor, LogOut } from "lucide-react";
import { useToast, RevokeDrawer } from "@/components/ui/toast-drawer-system";

interface Session {
  id: string;
  device: string;
  os: string;
  browser: string;
  sessionFamilyId: string;
  createdAt: string;
  lastActive: string;
  status: "active" | "revoked";
  isCurrentDevice: boolean;
}

const mockSessions: Session[] = [
  { id: "1", device: "Chrome", os: "Windows", browser: "Chrome", sessionFamilyId: "550e8400-e29b-41d4-a716-446655440001", createdAt: "Today, 09:42", lastActive: "Just now", status: "active", isCurrentDevice: true },
  { id: "2", device: "Safari", os: "iPhone", browser: "Safari", sessionFamilyId: "550e8400-e29b-41d4-a716-446655440002", createdAt: "Today, 07:18", lastActive: "12 min ago", status: "active", isCurrentDevice: false },
  { id: "3", device: "Chrome", os: "macOS", browser: "Chrome", sessionFamilyId: "550e8400-e29b-41d4-a716-446655440003", createdAt: "Yesterday, 18:24", lastActive: "1 hour ago", status: "active", isCurrentDevice: false },
  { id: "4", device: "Firefox", os: "Linux", browser: "Firefox", sessionFamilyId: "550e8400-e29b-41d4-a716-446655440004", createdAt: "20 Aug 2026, 14:10", lastActive: "Yesterday", status: "active", isCurrentDevice: false },
  { id: "5", device: "Edge", os: "Windows", browser: "Edge", sessionFamilyId: "550e8400-e29b-41d4-a716-446655440005", createdAt: "18 Aug 2026, 11:32", lastActive: "2 days ago", status: "active", isCurrentDevice: false },
];

export function ActiveSessionsInteractive() {
  const { addToast } = useToast();
  const [sessions, setSessions] = useState<Session[]>(mockSessions);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<keyof Session>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  const filteredSessions = useMemo(() => {
    return sessions.filter((session) => {
      const query = searchQuery.toLowerCase();
      return (
        session.device.toLowerCase().includes(query) ||
        session.os.toLowerCase().includes(query) ||
        session.sessionFamilyId.toLowerCase().includes(query) ||
        session.lastActive.toLowerCase().includes(query)
      );
    });
  }, [sessions, searchQuery]);

  const sortedSessions = useMemo(() => {
    return [...filteredSessions].sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      if (sortOrder === "asc") return String(aVal).localeCompare(String(bVal));
      return String(bVal).localeCompare(String(aVal));
    });
  }, [filteredSessions, sortBy, sortOrder]);

  const handleSort = (column: keyof Session) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("desc");
    }
  };

  const handleRevoke = (session: Session) => {
    setSelectedSession(session);
    setDrawerOpen(true);
  };

  const confirmRevoke = () => {
    if (!selectedSession) return;
    setSessions((prev) => prev.filter((s) => s.id !== selectedSession.id));
    addToast(
      "Session revoked",
      "success",
      `Family ${selectedSession.sessionFamilyId.slice(0, 8)}... invalidated`
    );
  };

  const handleLogoutAll = () => {
    const count = sessions.filter((s) => !s.isCurrentDevice).length;
    setSessions((prev) => prev.filter((s) => s.isCurrentDevice));
    addToast(
      "All other devices logged out",
      "info",
      `${count} session${count !== 1 ? "s" : ""} invalidated`
    );
  };

  const getDeviceIcon = (browser: string) => {
    if (browser === "Safari") return <Smartphone className="w-4 h-4" />;
    if (browser === "Chrome" || browser === "Edge") return <Globe className="w-4 h-4" />;
    return <Monitor className="w-4 h-4" />;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input type="text" placeholder="Search sessions..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 transition-all" />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button onClick={handleLogoutAll}
          className="flex items-center gap-2 px-4 py-2.5 border border-white/[0.1] rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/[0.05] hover:border-red-500/30 transition-all">
          <LogOut className="w-4 h-4" /> Logout all other devices
        </button>
      </div>

      <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {[{ key: "device" as keyof Session, label: "Device" }, { key: "sessionFamilyId" as keyof Session, label: "Session Family ID" }, { key: "createdAt" as keyof Session, label: "Created At" }, { key: "lastActive" as keyof Session, label: "Last Active" }, { key: "status" as keyof Session, label: "Status" }, { key: "id" as keyof Session, label: "Action" }].map((col) => (
                  <th key={String(col.key)} onClick={() => col.key !== "id" && handleSort(col.key)}
                    className="text-left px-6 py-4 text-[11px] font-medium text-white/40 uppercase tracking-wider cursor-pointer hover:text-white/60 transition-colors select-none">
                    <div className="flex items-center gap-1">{col.label}{col.key !== "id" && <ArrowUpDown className={`w-3 h-3 ${sortBy === col.key ? "text-cyan-400" : ""}`} />}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {sortedSessions.map((session, index) => (
                  <motion.tr key={session.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    className={`border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors ${session.isCurrentDevice ? "border-l-2 border-l-cyan-500/60 bg-cyan-500/[0.03]" : ""}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center text-white/50">{getDeviceIcon(session.browser)}</div>
                        <div>
                          <div className="text-sm font-medium text-white">{session.device}</div>
                          <div className="text-[11px] text-white/40 uppercase tracking-wider">{session.os}</div>
                          {session.isCurrentDevice && <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-medium text-cyan-400 bg-cyan-500/10 rounded-full border border-cyan-500/20">This Device</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4"><code className="text-xs text-white/50 font-mono">{session.sessionFamilyId.slice(0, 12)}...</code></td>
                    <td className="px-6 py-4 text-sm text-white/60">{session.createdAt}</td>
                    <td className="px-6 py-4 text-sm text-white/60">{session.lastActive}</td>
                    <td className="px-6 py-4"><div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /><span className="text-sm text-white/60">Active</span></div></td>
                    <td className="px-6 py-4">
                      {session.isCurrentDevice ? (
                        <span className="text-xs text-white/30">This Device</span>
                      ) : (
                        <button onClick={() => handleRevoke(session)}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white/50 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all border border-transparent hover:border-red-500/20">
                          <X className="w-3 h-3" /> Revoke
                        </button>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {sortedSessions.length === 0 && <div className="py-12 text-center text-white/30 text-sm">No sessions found matching your search.</div>}
      </div>

      <RevokeDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onConfirm={confirmRevoke}
        sessionInfo={selectedSession}
      />
    </div>
  );
}
