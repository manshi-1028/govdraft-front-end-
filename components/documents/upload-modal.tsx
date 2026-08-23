"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  UploadCloud,
  X,
  FileText,
  FileSpreadsheet,
  FileImage,
  Trash2,
  Loader2,
  CheckCircle2,
} from "lucide-react";

type UploadStage = "idle" | "uploading" | "success";

interface SelectedFile {
  id: string;
  name: string;
  size: number;
  kind: "pdf" | "docx" | "xlsx" | "jpg";
}

const ACCEPT = ".pdf,.docx,.xlsx,.jpg,.jpeg";

const kindMeta = {
  pdf: { icon: FileText, color: "text-red-400", bg: "bg-red-500/10", label: "PDF" },
  docx: { icon: FileText, color: "text-blue-400", bg: "bg-blue-500/10", label: "DOCX" },
  xlsx: { icon: FileSpreadsheet, color: "text-emerald-400", bg: "bg-emerald-500/10", label: "XLSX" },
  jpg: { icon: FileImage, color: "text-violet-400", bg: "bg-violet-500/10", label: "JPG" },
} as const;

function getKind(name: string): SelectedFile["kind"] | null {
  const ext = name.split(".").pop()?.toLowerCase();
  if (ext === "pdf") return "pdf";
  if (ext === "docx") return "docx";
  if (ext === "xlsx") return "xlsx";
  if (ext === "jpg" || ext === "jpeg") return "jpg";
  return null;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function UploadModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [files, setFiles] = useState<SelectedFile[]>([]);
  const [stage, setStage] = useState<UploadStage>("idle");
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);

  // Reset state whenever the modal is re-opened.
  useEffect(() => {
    if (open) {
      setFiles([]);
      setStage("idle");
      setDragging(false);
      setRejected(0);
      dragDepth.current = 0;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const addFiles = useCallback((incoming: FileList | null) => {
    if (!incoming?.length) return;
    let skipped = 0;
    const accepted: SelectedFile[] = [];

    Array.from(incoming).forEach((file) => {
      const kind = getKind(file.name);
      if (!kind) {
        skipped += 1;
        return;
      }
      accepted.push({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        size: file.size,
        kind,
      });
    });

    setRejected(skipped);
    if (accepted.length) {
      setFiles((prev) => [...prev, ...accepted]);
      setStage("idle");
    }
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const startUpload = () => {
    if (!files.length || stage !== "idle") return;
    setStage("uploading");
    // Simulated upload — no backend call.
    window.setTimeout(() => setStage("success"), 2000);
  };

  const totalSize = files.reduce((sum, f) => sum + f.size, 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="upload-modal-title"
            className="w-full max-w-lg mx-4 rounded-2xl border border-white/[0.08] bg-[#030712]/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center">
                  <UploadCloud className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <h3 id="upload-modal-title" className="text-sm font-semibold text-white">
                    Upload Documents
                  </h3>
                  <p className="text-[10px] text-white/30 font-mono">PDF · DOCX · XLSX · JPG</p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close upload dialog"
                className="p-1.5 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {stage === "success" ? (
              /* Success state */
              <div className="px-5 py-10 flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 14, stiffness: 260 }}
                  className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4"
                >
                  <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                </motion.div>
                <h4 className="text-base font-semibold text-white mb-1">Upload complete</h4>
                <p className="text-xs text-white/40 mb-6">
                  {files.length} {files.length === 1 ? "file" : "files"} · {formatBytes(totalSize)} queued for
                  processing
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setFiles([]);
                      setStage("idle");
                      setRejected(0);
                    }}
                    className="px-4 py-2 rounded-xl border border-white/[0.1] bg-white/[0.03] text-xs font-medium text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
                  >
                    Upload more
                  </button>
                  <button
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-xs font-medium text-white transition-all"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Dropzone */}
                <div className="px-5 pt-5">
                  <div
                    onDragEnter={(e) => {
                      e.preventDefault();
                      dragDepth.current += 1;
                      setDragging(true);
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    onDragLeave={(e) => {
                      e.preventDefault();
                      dragDepth.current -= 1;
                      if (dragDepth.current <= 0) {
                        dragDepth.current = 0;
                        setDragging(false);
                      }
                    }}
                    onDrop={handleDrop}
                    onClick={() => stage === "idle" && inputRef.current?.click()}
                    className={`relative rounded-xl border border-dashed p-7 flex flex-col items-center text-center transition-colors ${
                      stage === "uploading" ? "cursor-default" : "cursor-pointer"
                    } ${
                      dragging
                        ? "border-cyan-400/60 bg-cyan-500/[0.07]"
                        : "border-white/[0.12] bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                        dragging ? "bg-cyan-500/15" : "bg-white/[0.04]"
                      }`}
                    >
                      <UploadCloud
                        className={`w-5 h-5 transition-colors ${dragging ? "text-cyan-300" : "text-white/40"}`}
                      />
                    </div>
                    <p className="text-sm text-white/80 font-medium">
                      {dragging ? "Drop files to add them" : "Drag and drop files here"}
                    </p>
                    <p className="text-[11px] text-white/35 mt-1">
                      or <span className="text-cyan-400">browse</span> from your device
                    </p>
                    <input
                      ref={inputRef}
                      type="file"
                      multiple
                      accept={ACCEPT}
                      className="sr-only"
                      onChange={(e) => {
                        addFiles(e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </div>

                  {rejected > 0 && (
                    <p className="mt-2 text-[11px] text-amber-400/80">
                      {rejected} {rejected === 1 ? "file was" : "files were"} skipped — unsupported format.
                    </p>
                  )}
                </div>

                {/* File list */}
                {files.length > 0 && (
                  <div className="px-5 pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-white/35">
                        Selected · {files.length}
                      </p>
                      <p className="text-[10px] font-mono text-white/35">{formatBytes(totalSize)}</p>
                    </div>
                    <ul className="space-y-2 max-h-52 overflow-y-auto pr-1">
                      <AnimatePresence initial={false}>
                        {files.map((file) => {
                          const meta = kindMeta[file.kind];
                          const Icon = meta.icon;
                          return (
                            <motion.li
                              key={file.id}
                              layout
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: -12 }}
                              transition={{ duration: 0.18 }}
                              className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5"
                            >
                              <div
                                className={`w-9 h-9 shrink-0 rounded-lg ${meta.bg} flex items-center justify-center`}
                              >
                                <Icon className={`w-4 h-4 ${meta.color}`} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-medium text-white/90">{file.name}</p>
                                <p className="text-[10px] font-mono text-white/35">
                                  {meta.label} · {formatBytes(file.size)}
                                </p>
                              </div>
                              <button
                                onClick={() => setFiles((prev) => prev.filter((f) => f.id !== file.id))}
                                disabled={stage === "uploading"}
                                aria-label={`Remove ${file.name}`}
                                className="p-1.5 rounded-lg text-white/25 hover:text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white/25"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </motion.li>
                          );
                        })}
                      </AnimatePresence>
                    </ul>
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between gap-3 px-5 py-4 mt-4 border-t border-white/[0.06]">
                  <p className="text-[10px] font-mono text-white/30">
                    {files.length ? `${files.length} ready` : "No files selected"}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl border border-white/[0.1] bg-white/[0.03] text-xs font-medium text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={startUpload}
                      disabled={!files.length || stage === "uploading"}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-xs font-medium text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:from-cyan-500 disabled:hover:to-violet-600"
                    >
                      {stage === "uploading" ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading…
                        </>
                      ) : (
                        <>
                          <UploadCloud className="w-3.5 h-3.5" /> Upload
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
