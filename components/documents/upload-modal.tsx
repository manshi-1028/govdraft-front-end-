"use client"

import type React from "react"

import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  X,
  UploadCloud,
  FileText,
  FileSpreadsheet,
  FileImage,
  Trash2,
  Loader2,
  Check,
  AlertCircle,
} from "lucide-react"

type UploadStage = "idle" | "uploading" | "success"

interface SelectedFile {
  id: string
  name: string
  size: number
  ext: string
}

const ACCEPTED = ".pdf,.docx,.xlsx,.jpg,.jpeg"
const ACCEPTED_EXTS = ["pdf", "docx", "xlsx", "jpg", "jpeg"]

function getExt(name: string) {
  return name.split(".").pop()?.toLowerCase() ?? ""
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function FileTypeIcon({ ext }: { ext: string }) {
  if (ext === "xlsx") return <FileSpreadsheet className="w-5 h-5 text-success" />
  if (ext === "jpg" || ext === "jpeg") return <FileImage className="w-5 h-5 text-hover" />
  if (ext === "docx") return <FileText className="w-5 h-5 text-accent" />
  return <FileText className="w-5 h-5 text-destructive" />
}

export function UploadModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [files, setFiles] = useState<SelectedFile[]>([])
  const [dragging, setDragging] = useState(false)
  const [stage, setStage] = useState<UploadStage>("idle")
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const dragDepth = useRef(0)

  const reset = useCallback(() => {
    setFiles([])
    setDragging(false)
    setStage("idle")
    setError(null)
    dragDepth.current = 0
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && stage !== "uploading") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, stage, onClose])

  useEffect(() => {
    if (!open) {
      const t = setTimeout(reset, 250)
      return () => clearTimeout(t)
    }
  }, [open, reset])

  const addFiles = useCallback((incoming: FileList | null) => {
    if (!incoming || incoming.length === 0) return
    const accepted: SelectedFile[] = []
    let rejected = 0

    Array.from(incoming).forEach((file) => {
      const ext = getExt(file.name)
      if (!ACCEPTED_EXTS.includes(ext)) {
        rejected += 1
        return
      }
      accepted.push({
        id: `${file.name}-${file.size}-${file.lastModified}`,
        name: file.name,
        size: file.size,
        ext,
      })
    })

    setError(rejected > 0 ? `${rejected} file${rejected > 1 ? "s" : ""} skipped — only PDF, DOCX, XLSX and JPG are supported.` : null)

    if (accepted.length > 0) {
      setFiles((prev) => {
        const seen = new Set(prev.map((f) => f.id))
        return [...prev, ...accepted.filter((f) => !seen.has(f.id))]
      })
    }
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    dragDepth.current = 0
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  const handleUpload = () => {
    if (files.length === 0 || stage !== "idle") return
    setError(null)
    setStage("uploading")
    setTimeout(() => setStage("success"), 2000)
  }

  const totalSize = files.reduce((sum, f) => sum + f.size, 0)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => stage !== "uploading" && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="upload-modal-title"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-border bg-popover/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div>
                <h2 id="upload-modal-title" className="text-sm font-semibold text-foreground">
                  Upload documents
                </h2>
                <p className="text-[11px] text-muted-foreground/80 mt-0.5">PDF, DOCX, XLSX or JPG</p>
              </div>
              <button
                onClick={onClose}
                disabled={stage === "uploading"}
                className="p-2 rounded-lg text-muted-foreground/80 hover:text-foreground hover:bg-card/[0.06] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <X className="w-4 h-4" />
                <span className="sr-only">Close upload dialog</span>
              </button>
            </div>

            {stage === "success" ? (
              <div className="px-5 py-12 flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="w-16 h-16 rounded-full bg-success/10 border border-success/30 flex items-center justify-center"
                >
                  <Check className="w-8 h-8 text-success" strokeWidth={3} />
                </motion.div>
                <p className="mt-5 text-sm font-semibold text-foreground">
                  {files.length} file{files.length > 1 ? "s" : ""} uploaded
                </p>
                <p className="mt-1 text-xs text-muted-foreground/80 font-mono">{formatBytes(totalSize)} processed</p>
                <div className="flex items-center gap-3 mt-7">
                  <button
                    onClick={reset}
                    className="px-4 py-2 rounded-xl border border-border bg-card/[0.04] text-sm text-foreground/75 hover:text-foreground hover:bg-card/[0.08] transition-colors"
                  >
                    Upload more
                  </button>
                  <button
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-accent to-gold hover:from-accent hover:to-gold text-sm font-medium text-accent-foreground transition-all"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="p-5">
                  {/* Dropzone */}
                  <div
                    onDragEnter={(e) => {
                      e.preventDefault()
                      dragDepth.current += 1
                      setDragging(true)
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    onDragLeave={(e) => {
                      e.preventDefault()
                      dragDepth.current -= 1
                      if (dragDepth.current <= 0) setDragging(false)
                    }}
                    onDrop={handleDrop}
                    onClick={() => stage === "idle" && inputRef.current?.click()}
                    className={`relative flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-9 cursor-pointer transition-all ${
                      dragging
                        ? "border-accent/70 bg-accent/[0.07]"
                        : "border-border bg-card/[0.02] hover:border-foreground/20 hover:bg-card/[0.04]"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        dragging ? "bg-accent/15" : "bg-card/[0.05]"
                      }`}
                    >
                      <UploadCloud className={`w-5 h-5 ${dragging ? "text-accent" : "text-muted-foreground/80"}`} />
                    </div>
                    <p className="mt-3 text-sm text-foreground/75">
                      {dragging ? "Drop files to add them" : "Drag files here or click to browse"}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground/70 font-mono uppercase tracking-wider">
                      pdf · docx · xlsx · jpg
                    </p>
                    <input
                      ref={inputRef}
                      type="file"
                      multiple
                      accept={ACCEPTED}
                      className="hidden"
                      onChange={(e) => {
                        addFiles(e.target.files)
                        e.target.value = ""
                      }}
                    />
                  </div>

                  {error && (
                    <div className="flex items-start gap-2 mt-3 text-[11px] text-warning">
                      <AlertCircle className="w-3.5 h-3.5 mt-px shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* File list */}
                  {files.length > 0 && (
                    <div className="mt-4 max-h-[220px] overflow-y-auto flex flex-col gap-2">
                      <AnimatePresence initial={false}>
                        {files.map((file) => (
                          <motion.div
                            key={file.id}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -12 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center gap-3 rounded-xl border border-border bg-card/[0.03] px-3 py-2.5"
                          >
                            <div className="w-9 h-9 rounded-lg bg-card/[0.06] flex items-center justify-center shrink-0">
                              <FileTypeIcon ext={file.ext} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm text-foreground truncate">{file.name}</p>
                              <p className="text-[11px] text-muted-foreground/80 font-mono">
                                {file.ext.toUpperCase()} · {formatBytes(file.size)}
                              </p>
                            </div>
                            {stage === "uploading" ? (
                              <Loader2 className="w-4 h-4 text-accent animate-spin shrink-0" />
                            ) : (
                              <button
                                onClick={() => setFiles((prev) => prev.filter((f) => f.id !== file.id))}
                                className="p-2 rounded-lg text-muted-foreground/70 hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0"
                              >
                                <Trash2 className="w-4 h-4" />
                                <span className="sr-only">Remove {file.name}</span>
                              </button>
                            )}
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-border bg-card/[0.01]">
                  <p className="text-[11px] text-muted-foreground/80 font-mono">
                    {files.length === 0
                      ? "No files selected"
                      : `${files.length} file${files.length > 1 ? "s" : ""} · ${formatBytes(totalSize)}`}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={onClose}
                      disabled={stage === "uploading"}
                      className="px-4 py-2 rounded-xl border border-border bg-card/[0.04] text-sm text-foreground/75 hover:text-foreground hover:bg-card/[0.08] transition-colors disabled:opacity-40"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleUpload}
                      disabled={files.length === 0 || stage === "uploading"}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-accent to-gold hover:from-accent hover:to-gold text-sm font-medium text-accent-foreground transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {stage === "uploading" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Uploading
                        </>
                      ) : (
                        <>
                          <UploadCloud className="w-4 h-4" /> Upload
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
  )
}
