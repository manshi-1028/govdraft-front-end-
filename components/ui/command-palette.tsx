"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, FileText, Shield, LayoutDashboard, Brain, Settings, LogOut, User } from "lucide-react"
import { useRouter } from "next/navigation"

const commands = [
  { id: "dash", label: "Go to Dashboard", icon: LayoutDashboard, href: "/dashboard", shortcut: "G D" },
  { id: "docs", label: "Go to Documents", icon: FileText, href: "/documents", shortcut: "G D O" },
  { id: "intel", label: "Go to Intelligence", icon: Brain, href: "/intelligence", shortcut: "G I" },
  { id: "sec", label: "Go to Security", icon: Shield, href: "/security", shortcut: "G S" },
  { id: "set", label: "Settings", icon: Settings, href: "/settings", shortcut: "G M" },
  { id: "prof", label: "Profile", icon: User, href: "/settings", shortcut: "G P" },
  { id: "out", label: "Logout", icon: LogOut, action: () => { localStorage.clear(); window.location.href = "/login" }, shortcut: "G L" },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", down)
    return () => window.removeEventListener("keydown", down)
  }, [])

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  )

  const run = (cmd: typeof commands[0]) => {
    setOpen(false)
    setQuery("")
    if (cmd.href) router.push(cmd.href)
    else if (cmd.action) cmd.action()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-foreground/40 backdrop-blur-sm flex items-start justify-center pt-[20vh]"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg mx-4 rounded-2xl border border-border bg-popover/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
              <Search className="w-5 h-5 text-muted-foreground/70" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands, pages, documents..."
                className="flex-1 bg-transparent text-foreground text-sm outline-none placeholder:text-muted-foreground/50"
              />
              <kbd className="px-2 py-1 rounded-md bg-card/[0.05] border border-border text-[10px] text-muted-foreground/70 font-mono">ESC</kbd>
            </div>
            <div className="max-h-[320px] overflow-y-auto py-2">
              {filtered.length === 0 && (
                <div className="py-8 text-center text-muted-foreground/50 text-sm">No commands found</div>
              )}
              {filtered.map((cmd, i) => (
                <button
                  key={cmd.id}
                  onClick={() => run(cmd)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-card/[0.04] transition-colors group"
                >
                  <cmd.icon className="w-4 h-4 text-muted-foreground/70 group-hover:text-accent transition-colors" />
                  <span className="flex-1 text-left text-sm text-foreground/75 group-hover:text-foreground">{cmd.label}</span>
                  <span className="text-[10px] text-muted-foreground/50 font-mono">{cmd.shortcut}</span>
                </button>
              ))}
            </div>
            <div className="px-4 py-2.5 border-t border-border bg-card/[0.01] flex items-center gap-3 text-[10px] text-muted-foreground/50 font-mono">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>⌘K Toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
