"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileDown,
  Eye,
  EyeOff,
  Shield,
  CheckCircle2,
  FileText,
  Lock,
  Clock,
  User,
  Download,
  X,
  Settings,
} from "lucide-react";

interface WatermarkConfig {
  text: string;
  opacity: number;
  diagonal: boolean;
  classification: boolean;
  userStamp: boolean;
  timestamp: boolean;
}

export function DocumentExportWatermark() {
  const [showPreview, setShowPreview] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [done, setDone] = useState(false);
  const [config, setConfig] = useState<WatermarkConfig>({
    text: "भारत सरकार · GOVERNMENT OF INDIA · CONFIDENTIAL",
    opacity: 12,
    diagonal: true,
    classification: true,
    userStamp: true,
    timestamp: true,
  });

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      setDone(true);
      setTimeout(() => setDone(false), 3000);
    }, 2500);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileDown className="w-5 h-5 text-violet-400" />
          <h3 className="text-lg font-semibold text-white">Export & Watermark</h3>
        </div>
        <span className="text-xs text-white/40 font-mono">PDF/A-3 COMPLIANT</span>
      </div>

      {/* Preview Card */}
      <div className="relative rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
        {/* Document Mockup */}
        <div className="p-6 space-y-3">
          <div className="h-4 w-3/4 rounded bg-white/5" />
          <div className="h-3 w-full rounded bg-white/[0.03]" />
          <div className="h-3 w-5/6 rounded bg-white/[0.03]" />
          <div className="h-3 w-4/5 rounded bg-white/[0.03]" />
          <div className="h-3 w-full rounded bg-white/[0.03]" />
          <div className="h-20 w-full rounded bg-white/[0.02] border border-white/[0.04] mt-2" />
        </div>

        {/* Watermark Overlay */}
        <AnimatePresence>
          {showPreview && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
            >
              {config.diagonal && (
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ transform: "rotate(-35deg)" }}
                >
                  <span
                    className="text-[28px] font-bold tracking-[0.3em] uppercase whitespace-nowrap text-rose-500/20 font-mono"
                    style={{ opacity: config.opacity / 100 }}
                  >
                    {config.text}
                  </span>
                </div>
              )}
              {!config.diagonal && (
                <span
                  className="text-xl font-bold tracking-widest uppercase text-rose-500/20 font-mono"
                  style={{ opacity: config.opacity / 100 }}
                >
                  {config.text}
                </span>
              )}

              {/* Classification Badge */}
              {config.classification && (
                <div className="absolute top-4 right-4 px-2 py-1 rounded border border-rose-500/30 bg-rose-500/10">
                  <span className="text-[9px] font-mono text-rose-400 uppercase tracking-wider">SECRET</span>
                </div>
              )}

              {/* Footer Stamps */}
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                {config.userStamp && (
                  <span className="text-[8px] text-white/20 font-mono">EXPORTED BY: PRIYA_SHARMA@MEITY.GOV.IN</span>
                )}
                {config.timestamp && (
                  <span className="text-[8px] text-white/20 font-mono">{new Date().toISOString()}</span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Preview Toggle */}
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/40 border border-white/[0.08] text-white/50 hover:text-white/80 transition-colors backdrop-blur-md"
        >
          {showPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Controls */}
      <div className="space-y-3 p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
        <div className="flex items-center gap-2 mb-3">
          <Settings className="w-3.5 h-3.5 text-white/30" />
          <span className="text-[11px] text-white/40 font-mono uppercase tracking-wider">Watermark Config</span>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs text-white/60 flex items-center gap-2">
              <Shield className="w-3 h-3 text-violet-400" /> Watermark Text
            </label>
            <input
              value={config.text}
              onChange={(e) => setConfig({ ...config, text: e.target.value })}
              className="w-48 bg-white/[0.03] border border-white/[0.08] rounded-lg px-2.5 py-1 text-[11px] text-white/80 outline-none focus:border-violet-500/30 font-mono"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-xs text-white/60 flex items-center gap-2">
              <Eye className="w-3 h-3 text-cyan-400" /> Opacity ({config.opacity}%)
            </label>
            <input
              type="range"
              min={5}
              max={30}
              value={config.opacity}
              onChange={(e) => setConfig({ ...config, opacity: Number(e.target.value) })}
              className="w-32 accent-violet-500"
            />
          </div>

          {[
            { key: "diagonal", label: "Diagonal overlay", icon: <FileText className="w-3 h-3 text-amber-400" /> },
            { key: "classification", label: "Classification badge", icon: <Lock className="w-3 h-3 text-rose-400" /> },
            { key: "userStamp", label: "User ID stamp", icon: <User className="w-3 h-3 text-emerald-400" /> },
            { key: "timestamp", label: "ISO timestamp", icon: <Clock className="w-3 h-3 text-blue-400" /> },
          ].map((item) => (
            <label key={item.key} className="flex items-center justify-between cursor-pointer group">
              <span className="text-xs text-white/60 flex items-center gap-2 group-hover:text-white/80 transition-colors">
                {item.icon} {item.label}
              </span>
              <div
                className={`w-8 h-4 rounded-full transition-colors relative ${
                  (config as Record<string, boolean>)[item.key] ? "bg-violet-500/40" : "bg-white/5"
                }`}
                onClick={() =>
                  setConfig({ ...config, [item.key]: !(config as Record<string, boolean>)[item.key] })
                }
              >
                <div
                  className={`absolute top-0.5 w-3 h-3 rounded-full transition-all ${
                    (config as Record<string, boolean>)[item.key]
                      ? "left-[18px] bg-violet-400"
                      : "left-0.5 bg-white/30"
                  }`}
                />
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Export Button */}
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleExport}
        disabled={exporting || done}
        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all
          ${done
            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
            : "bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20"
          }`}
      >
        {exporting ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <Download className="w-4 h-4" />
            </motion.div>
            Generating PDF/A-3...
          </>
        ) : done ? (
          <>
            <CheckCircle2 className="w-4 h-4" />
            Exported with audit trail
          </>
        ) : (
          <>
            <FileDown className="w-4 h-4" />
            Export Classified PDF
          </>
        )}
      </motion.button>
    </div>
  );
}
