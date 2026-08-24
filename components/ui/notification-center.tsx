"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  X,
  CheckCircle2,
  AlertTriangle,
  Info,
  Shield,
  Clock,
  Trash2,
  Settings,
  Eye,
  FileText,
  UserPlus,
  Lock,
} from "lucide-react";

interface Notification {
  id: string;
  type: "security" | "approval" | "system" | "document";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: "high" | "normal" | "low";
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "security",
    title: "Unauthorized Access Attempt",
    message: "Failed login from IP 203.192.12.44 (Kolkata)",
    timestamp: "2 min ago",
    read: false,
    priority: "high",
  },
  {
    id: "2",
    type: "approval",
    title: "Document Approved",
    message: "Defence Procurement Guidelines approved by Dr. Sunita Menon",
    timestamp: "5 min ago",
    read: false,
    priority: "normal",
  },
  {
    id: "3",
    type: "document",
    title: "Classification Upgraded",
    message: "Cabinet Meeting Minutes upgraded to TOP SECRET",
    timestamp: "18 min ago",
    read: false,
    priority: "high",
  },
  {
    id: "4",
    type: "system",
    title: "Backup Complete",
    message: "Daily encrypted backup to National Data Centre finished",
    timestamp: "1 hour ago",
    read: true,
    priority: "low",
  },
  {
    id: "5",
    type: "security",
    title: "New Device Registered",
    message: "Secure terminal registered for Rajesh Kumar (MoD)",
    timestamp: "2 hours ago",
    read: true,
    priority: "normal",
  },
];

const typeConfig = {
  security: { icon: <Shield className="w-4 h-4" />, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20" },
  approval: { icon: <CheckCircle2 className="w-4 h-4" />, color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  system: { icon: <Info className="w-4 h-4" />, color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
  document: { icon: <FileText className="w-4 h-4" />, color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
};

const priorityDot = {
  high: "bg-destructive",
  normal: "bg-warning",
  low: "bg-accent",
};

export function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [filter, setFilter] = useState<string>("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filtered = filter === "all"
    ? notifications
    : filter === "unread"
    ? notifications.filter((n) => !n.read)
    : notifications.filter((n) => n.type === filter);

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-notification-center]")) {
        setOpen(false);
      }
    };
    if (open) window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [open]);

  return (
    <div className="relative" data-notification-center>
      {/* Bell Trigger */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="relative p-2.5 rounded-xl bg-card/[0.03] border border-border text-muted-foreground hover:text-foreground hover:bg-card/[0.06] transition-colors"
      >
        <Bell className="w-5 h-5" />
        <AnimatePresence>
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center border-2 border-background"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="absolute right-0 top-14 w-[380px] rounded-2xl border border-border bg-popover/98 backdrop-blur-2xl shadow-2xl shadow-foreground/10 overflow-hidden z-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-card/[0.03] border border-border flex items-center justify-center">
                  <Bell className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
                  <p className="text-[10px] text-muted-foreground/70 font-mono">
                    {unreadCount} unread · {notifications.length} total
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={markAllRead}
                  className="p-1.5 rounded-lg text-muted-foreground/70 hover:text-success hover:bg-success/10 transition-colors"
                  title="Mark all read"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={clearAll}
                  className="p-1.5 rounded-lg text-muted-foreground/70 hover:text-destructive hover:bg-destructive/10 transition-colors"
                  title="Clear all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1 px-5 pt-3 pb-1">
              {[
                { key: "all", label: "All" },
                { key: "unread", label: "Unread" },
                { key: "security", label: "Security" },
                { key: "approval", label: "Approvals" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`text-[10px] px-2.5 py-1 rounded-full border transition-all font-mono uppercase tracking-wider
                    ${filter === tab.key
                      ? "bg-accent/10 text-accent border-accent/20"
                      : "bg-transparent text-muted-foreground/70 border-border hover:text-muted-foreground hover:bg-foreground/[0.04]"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* List */}
            <div className="max-h-[320px] overflow-y-auto px-3 py-2 space-y-1">
              <AnimatePresence mode="popLayout">
                {filtered.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-8 text-center"
                  >
                    <Bell className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground/50">No notifications</p>
                  </motion.div>
                ) : (
                  filtered.map((n) => {
                    const cfg = typeConfig[n.type];
                    return (
                      <motion.div
                        key={n.id}
                        layout
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        onClick={() => markAsRead(n.id)}
                        className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer group
                          ${n.read
                            ? "bg-transparent border-transparent hover:bg-card/[0.02]"
                            : `${cfg.bg} ${cfg.border} hover:brightness-110`
                          }`}
                      >
                        <div className={`mt-0.5 ${cfg.color}`}>{cfg.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-medium ${n.read ? "text-muted-foreground" : "text-foreground"}`}>
                              {n.title}
                            </span>
                            {!n.read && (
                              <span className={`w-1.5 h-1.5 rounded-full ${priorityDot[n.priority]}`} />
                            )}
                          </div>
                          <p className={`text-[11px] mt-0.5 ${n.read ? "text-muted-foreground/60" : "text-muted-foreground"}`}>
                            {n.message}
                          </p>
                          <div className="flex items-center gap-1 mt-1.5">
                            <Clock className="w-2.5 h-2.5 text-muted-foreground/50" />
                            <span className="text-[9px] text-muted-foreground/50 font-mono">{n.timestamp}</span>
                          </div>
                        </div>
                        {!n.read && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              markAsRead(n.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 p-1 rounded-md text-muted-foreground/50 hover:text-success hover:bg-success/10 transition-all"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-border bg-card/[0.01] flex items-center justify-between">
              <button className="flex items-center gap-1.5 text-[10px] text-muted-foreground/70 hover:text-muted-foreground transition-colors font-mono">
                <Settings className="w-3 h-3" /> Preferences
              </button>
              <span className="text-[9px] text-muted-foreground/40 font-mono">E-Sutraधार SIH v2.4</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
