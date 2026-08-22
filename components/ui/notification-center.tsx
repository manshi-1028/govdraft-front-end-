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
  security: { icon: <Shield className="w-4 h-4" />, color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" },
  approval: { icon: <CheckCircle2 className="w-4 h-4" />, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  system: { icon: <Info className="w-4 h-4" />, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  document: { icon: <FileText className="w-4 h-4" />, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
};

const priorityDot = {
  high: "bg-rose-500",
  normal: "bg-amber-500",
  low: "bg-blue-500",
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
        className="relative p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
      >
        <Bell className="w-5 h-5" />
        <AnimatePresence>
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#030712]"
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
            className="absolute right-0 top-14 w-[380px] rounded-2xl border border-white/[0.08] bg-[#030712]/98 backdrop-blur-2xl shadow-2xl shadow-black/50 overflow-hidden z-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center">
                  <Bell className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Notifications</h3>
                  <p className="text-[10px] text-white/30 font-mono">
                    {unreadCount} unread · {notifications.length} total
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={markAllRead}
                  className="p-1.5 rounded-lg text-white/30 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                  title="Mark all read"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={clearAll}
                  className="p-1.5 rounded-lg text-white/30 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title="Clear all"
                >
                  <Trash2 className="w-
