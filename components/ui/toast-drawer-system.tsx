"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Shield, AlertTriangle, CheckCircle, Info, Trash2 } from "lucide-react";

type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
  description?: string;
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (message: string, type: ToastType, description?: string) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: ToastType, description?: string) => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message, type, description }]);
    setTimeout(() => { setToasts((prev) => prev.filter((t) => t.id !== id)); }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}

const toastIcons = {
  success: <CheckCircle className="w-4 h-4 text-success" />,
  error: <X className="w-4 h-4 text-destructive" />,
  warning: <AlertTriangle className="w-4 h-4 text-warning" />,
  info: <Info className="w-4 h-4 text-accent" />,
};

const toastBorders = {
  success: "border-l-emerald-500",
  error: "border-l-red-500",
  warning: "border-l-amber-500",
  info: "border-l-cyan-500",
};

function ToastContainer({ toasts, removeToast }: { toasts: Toast[]; removeToast: (id: string) => void }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div key={toast.id} initial={{ opacity: 0, x: 100, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`bg-card/[0.08] backdrop-blur-xl border border-border border-l-4 ${toastBorders[toast.type]} rounded-xl p-4 shadow-2xl`}>
            <div className="flex items-start gap-3">
              {toastIcons[toast.type]}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{toast.message}</p>
                {toast.description && <p className="text-xs text-muted-foreground mt-1">{toast.description}</p>}
              </div>
              <button onClick={() => removeToast(toast.id)} className="text-muted-foreground/70 hover:text-muted-foreground transition-colors"><X className="w-4 h-4" /></button>
            </div>
            <motion.div className={`h-0.5 mt-3 rounded-full ${toast.type === "success" ? "bg-success/30" : toast.type === "error" ? "bg-destructive/30" : toast.type === "warning" ? "bg-warning/30" : "bg-accent/30"}`}
              initial={{ width: "100%" }} animate={{ width: "0%" }} transition={{ duration: 4, ease: "linear" }} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  sessionInfo: { device: string; os: string; sessionFamilyId: string; lastActive: string; } | null;
}

export function RevokeDrawer({ isOpen, onClose, onConfirm, sessionInfo }: DrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && sessionInfo && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-40" onClick={onClose} />
          <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-popover border-l border-border z-50 shadow-2xl">
            <div className="p-6 h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center"><Shield className="w-5 h-5 text-destructive" /></div>
                  <div><h2 className="text-lg font-semibold text-foreground">Revoke Session</h2><p className="text-xs text-muted-foreground/80">Confirm session invalidation</p></div>
                </div>
                <button onClick={onClose} className="w-8 h-8 rounded-lg bg-card/[0.05] flex items-center justify-center text-muted-foreground/80 hover:text-foreground hover:bg-card/[0.1] transition-colors"><X className="w-4 h-4" /></button>
              </div>

              <div className="flex-1 space-y-6">
                <div className="bg-card/[0.03] border border-border rounded-xl p-5 space-y-4">
                  <div><label className="text-[10px] font-medium text-muted-foreground/80 uppercase tracking-wider">Device</label><p className="text-sm text-foreground mt-1">{sessionInfo.device} on {sessionInfo.os}</p></div>
                  <div><label className="text-[10px] font-medium text-muted-foreground/80 uppercase tracking-wider">Session Family ID</label><code className="block text-xs text-muted-foreground font-mono mt-1">{sessionInfo.sessionFamilyId}</code></div>
                  <div><label className="text-[10px] font-medium text-muted-foreground/80 uppercase tracking-wider">Last Active</label><p className="text-sm text-muted-foreground mt-1">{sessionInfo.lastActive}</p></div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-warning/5 border border-warning/20">
                  <AlertTriangle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                  <p className="text-xs text-warning/70 leading-relaxed">This will immediately invalidate all tokens associated with this session family. The user will be signed out on this device and will need to re-authenticate.</p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-border">
                <button onClick={() => { onConfirm(); onClose(); }}
                  className="w-full bg-destructive/10 hover:bg-destructive/20 border border-destructive/30 text-destructive font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-all">
                  <Trash2 className="w-4 h-4" /> Revoke & Invalidate Tokens
                </button>
                <button onClick={onClose} className="w-full bg-card/[0.05] hover:bg-card/[0.08] border border-border text-foreground/75 font-medium py-3 rounded-xl transition-all">Cancel</button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
