"use client";

import { motion } from "motion/react";
import { EyeOff, Eye, Shield, Search, CheckCircle2, AlertTriangle, Type, Hash, Phone, User, FileText, MapPin } from "lucide-react";
import { useState } from "react";

interface RedactionItem {
  id: string;
  type: "aadhaar" | "pan" | "phone" | "email" | "name" | "address" | "bank";
  original: string;
  redacted: string;
  confidence: number;
  occurrences: number;
  page: number;
}

const detectedItems: RedactionItem[] = [
  { id: "1", type: "aadhaar", original: "1234 5678 9012", redacted: "XXXX XXXX 9012", confidence: 99.4, occurrences: 3, page: 1 },
  { id: "2", type: "pan", original: "ABCDE1234F", redacted: "XXXXX1234X", confidence: 98.7, occurrences: 2, page: 2 },
  { id: "3", type: "phone", original: "+91 98765 43210", redacted: "+91 XXXXX 43210", confidence: 97.2, occurrences: 5, page: 1 },
  { id: "4", type: "email", original: "minister@gov.in", redacted: "m*******@gov.in", confidence: 96.8, occurrences: 4, page: 3 },
  { id: "5", type: "name", original: "Shri Rajesh Kumar Iyer", redacted: "Shri R. K. Iyer", confidence: 94.1, occurrences: 8, page: 1 },
  { id: "6", type: "bank", original: "SBIN0001234", redacted: "SBINXXXX234", confidence: 93.5, occurrences: 1, page: 5 },
  { id: "7", type: "address", original: "7, Lok Kalyan Marg, New Delhi", redacted: "7, L. K. Marg, New Delhi", confidence: 91.3, occurrences: 2, page: 4 },
];

const typeConfig = {
  aadhaar: { icon: <Hash className="w-4 h-4" />, label: "Aadhaar", color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20" },
  pan: { icon: <FileText className="w-4 h-4" />, label: "PAN", color: "text-warning", bg: "bg-warning/10", border: "border-warning/20" },
  phone: { icon: <Phone className="w-4 h-4" />, label: "Phone", color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
  email: { icon: <Type className="w-4 h-4" />, label: "Email", color: "text-hover", bg: "bg-gold/10", border: "border-gold/20" },
  name: { icon: <User className="w-4 h-4" />, label: "Name", color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
  bank: { icon: <FileText className="w-4 h-4" />, label: "Bank A/C", color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  address: { icon: <MapPin className="w-4 h-4" />, label: "Address", color: "text-hover", bg: "bg-gold/10", border: "border-gold/20" },
};

export function AIRedactionEngine() {
  const [previewMode, setPreviewMode] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["aadhaar", "pan", "phone"]);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const filtered = detectedItems.filter((item) => selectedTypes.includes(item.type));
  const totalRedacted = filtered.reduce((acc, item) => acc + item.occurrences, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <EyeOff className="w-5 h-5 text-destructive" />
          <h3 className="text-lg font-semibold text-foreground">AI Redaction Engine</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPreviewMode(!previewMode)}
            className={`flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-lg border transition-all ${
              previewMode
                ? "bg-accent/20 text-accent border-accent/30"
                : "bg-card/[0.05] text-muted-foreground border-border hover:text-foreground/75"
            }`}
          >
            {previewMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {previewMode ? "Show Original" : "Preview Redacted"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "Detected", value: detectedItems.length, color: "text-accent" },
          { label: "Occurrences", value: detectedItems.reduce((a, b) => a + b.occurrences, 0), color: "text-warning" },
          { label: "To Redact", value: totalRedacted, color: "text-destructive" },
          { label: "Avg Confidence", value: "95.7%", color: "text-success" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card/[0.03] border border-border rounded-xl p-3 text-center"
          >
            <div className={`text-lg font-bold font-mono ${s.color}`}>{s.value}</div>
            <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="text-[11px] text-muted-foreground/80 flex items-center gap-1 mr-1">
          <Search className="w-3 h-3" /> Detect:
        </span>
        {Object.entries(typeConfig).map(([key, config]) => (
          <button
            key={key}
            onClick={() => toggleType(key)}
            className={`flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-full border transition-all ${
              selectedTypes.includes(key)
                ? `${config.bg} ${config.color} ${config.border}`
                : "bg-card/[0.04] text-muted-foreground/70 border-border"
            }`}
          >
            {config.icon}
            {config.label}
          </button>
        ))}
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
        {filtered.map((item, index) => {
          const config = typeConfig[item.type];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-card/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${config.border} hover:bg-card/[0.05] transition-colors`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg ${config.bg} ${config.color}`}>{config.icon}</div>
                  <span className={`text-xs font-bold uppercase tracking-wider ${config.color}`}>{config.label}</span>
                  <span className="text-[10px] text-muted-foreground/70 font-mono">Page {item.page}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-1.5 w-16 bg-card/[0.06] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.confidence >= 95 ? "bg-success" : item.confidence >= 90 ? "bg-accent" : "bg-warning"
                      }`}
                      style={{ width: `${item.confidence}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-muted-foreground/70 font-mono">{item.confidence}%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-card/[0.04] rounded-xl p-2.5">
                  <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-1">Original</div>
                  <div className="text-sm text-muted-foreground font-mono">{item.original}</div>
                </div>
                <div className="bg-destructive/5 rounded-xl p-2.5 border border-destructive/10">
                  <div className="text-[10px] text-destructive/60 uppercase tracking-wider mb-1">Redacted</div>
                  <div className="text-sm text-destructive font-mono">{item.redacted}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-2 text-[11px] text-muted-foreground/70">
                <span>{item.occurrences} occurrence{item.occurrences > 1 ? "s" : ""}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Auto-detected
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 p-3 bg-warning/5 border border-warning/15 rounded-xl">
        <AlertTriangle className="w-4 h-4 text-warning shrink-0" />
        <p className="text-xs text-warning/70">
          Review all redactions before publishing. AI detection is not 100% accurate — manual verification required for TOP SECRET documents.
        </p>
      </div>
    </div>
  );
}
