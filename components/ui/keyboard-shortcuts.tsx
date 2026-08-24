"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Keyboard,
  X,
  Search,
  FileText,
  Shield,
  Bell,
  Settings,
  LogOut,
  Command,
  ArrowUp,
  ArrowDown,
  CornerDownLeft,
  XCircle,
} from "lucide-react";

interface Shortcut {
  keys: string[];
  label: string;
  icon: React.ReactNode;
  scope: "Global" | "Intelligence" | "Documents";
}

const shortcuts: Shortcut[] = [
  { keys: ["?"], label: "Open shortcuts", icon: <Keyboard className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: ["Cmd", "K"], label: "AI Search", icon: <Search className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: ["Cmd", "N"], label: "New Document", icon: <FileText className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: ["Cmd", "B"], label: "Toggle sidebar", icon: <Command className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: ["G", "D"], label: "Go to Dashboard", icon: <ArrowUp className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: ["G", "I"], label: "Go to Intelligence", icon: <Shield className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: ["G", "S"], label: "Go to Security", icon: <Shield className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: ["Esc"], label: "Close panel / Cancel",   icon: <XCircle className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: ["↑", "↓"], label: "Navigate items", icon: <ArrowUp className="w-3.5 h-3.5" />, scope: "Intelligence" },
  { keys: ["Enter"], label: "Select / Open", icon: <CornerDownLeft className="w-3.5 h-3.5" />, scope: "Intelligence" },
  { keys: ["Cmd", "E"], label: "Export PDF", icon: <FileText className="w-3.5 h-3.5" />, scope: "Documents" },
  { keys: ["Cmd", "Shift", "R"], label: "Redact sensitive data", icon: <Shield className="w-3.5 h-3.5" />, scope: "Documents" },
  { keys: ["N"], label: "Open notifications", icon: <Bell className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: [","], label: "Open settings", icon: <Settings className="w-3.5 h-3.5" />, scope: "Global" },
  { keys: ["Cmd", "Shift", "Q"], label: "Logout", icon: <LogOut className="w-3.5 h-3.5" />, scope: "Global" },
];

export function KeyboardShortcuts() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<string>("All");

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "?" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      setOpen((prev) => !prev);
    }
    if (e.key === "Escape") {
      setOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const scopes = ["All", ...Array.from(new Set(shortcuts.map((s) => s.scope)))];
  const filtered = filter === "All" ? shortcuts : shortcuts.filter((s) => s.scope === filter);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg mx-4 rounded-2xl border border-border bg-popover/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-card/[0.03] border border-border flex items-center justify-center">
                  <Keyboard className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Keyboard Shortcuts</h3>
                  <p className="text-[10px] text-muted-foreground/70 font-mono">Press ? anytime to toggle</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground/70 hover:text-muted-foreground hover:bg-foreground/[0.04] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scope Filter */}
            <div className="flex gap-1 px-5 pt-3 pb-1">
              {scopes.map((scope) => (
                <button
                  key={scope}
                  onClick={() => setFilter(scope)}
                  className={`text-[10px] px-2.5 py-1 rounded-full border transition-all font-mono uppercase tracking-wider
                    ${filter === scope
                      ? "bg-accent/10 text-accent border-accent/20"
                      : "bg-transparent text-muted-foreground/70 border-border hover:text-muted-foreground hover:bg-foreground/[0.04]"
                    }`}
                >
                  {scope}
                </button>
              ))}
            </div>

            {/* Shortcuts List */}
            <div className="px-5 py-3 max-h-[360px] overflow-y-auto space-y-1">
              {filtered.map((shortcut, i) => (
                <motion.div
                  key={`${shortcut.label}-${i}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-card/[0.02] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground/70 group-hover:text-accent/60 transition-colors">
                      {shortcut.icon}
                    </span>
                    <span className="text-[13px] text-foreground/75">{shortcut.label}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {shortcut.keys.map((key, j) => (
                      <span key={j} className="flex items-center">
                        <kbd className="min-w-[24px] h-6 px-1.5 inline-flex items-center justify-center rounded-md bg-card/[0.04] border border-border text-[10px] text-muted-foreground font-mono shadow-sm">
                          {key}
                        </kbd>
                        {j < shortcut.keys.length - 1 && (
                          <span className="text-muted-foreground/50 mx-0.5 text-[10px]">+</span>
                        )}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-border bg-card/[0.01]">
              <p className="text-[10px] text-muted-foreground/50 text-center font-mono">
                E-Sutraधार SIH · Secure Keyboard Navigation
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
