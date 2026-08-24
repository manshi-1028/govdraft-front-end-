"use client";

import { motion, AnimatePresence } from "motion/react";
import { Search, Sparkles, Clock, X, Filter, Bookmark, TrendingUp, FileText, User, Calendar } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface SearchSuggestion {
  type: "trending" | "recent" | "saved" | "document" | "person";
  text: string;
  meta?: string;
  icon?: React.ReactNode;
}

const trendingSearches: SearchSuggestion[] = [
  { type: "trending", text: "Defence procurement amendment 2024", meta: "142 results" },
  { type: "trending", text: "Cyber security directive compliance", meta: "89 results" },
  { type: "trending", text: "RTI response template", meta: "234 results" },
];

const recentSearches: SearchSuggestion[] = [
  { type: "recent", text: "Budget allocation Q3 FY25", meta: "2 hours ago" },
  { type: "recent", text: "Minister meeting minutes Nov 15", meta: "Yesterday" },
  { type: "recent", text: "GST circular 2024", meta: "3 days ago" },
];

const savedSearches: SearchSuggestion[] = [
  { type: "saved", text: "All SECRET documents — Defence", meta: "Saved 2 weeks ago" },
  { type: "saved", text: "Pending approvals > 7 days", meta: "Saved 1 month ago" },
];

const filterChips = [
  { label: "Date: Last 7 days", active: false },
  { label: "Type: Policy", active: false },
  { label: "Author: MeitY", active: false },
  { label: "Classification: SECRET", active: false },
  { label: "Status: Approved", active: false },
];

export function AdvancedAISearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleFilter = (label: string) => {
    setActiveFilters((prev) =>
      prev.includes(label) ? prev.filter((f) => f !== label) : [...prev, label]
    );
  };

  return (
    <div className="space-y-4" ref={containerRef}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Advanced AI Search</h3>
        </div>
      </div>

      <div className="relative">
        <div
          className={`flex items-center gap-3 bg-card/[0.05] backdrop-blur-xl border rounded-2xl px-4 py-3 transition-all ${
            isOpen ? "border-accent/40 ring-1 ring-accent/20" : "border-border"
          }`}
        >
          <Search className="w-5 h-5 text-muted-foreground/70" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder="Search documents, people, or ask AI..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 outline-none"
          />
          {query && (
            <button onClick={() => setQuery("")} className="text-muted-foreground/70 hover:text-muted-foreground">
              <X className="w-4 h-4" />
            </button>
          )}
          <div className="flex items-center gap-1 px-2 py-1 bg-card/[0.06] rounded-lg border border-border">
            <span className="text-[10px] text-muted-foreground/80 font-mono">⌘K</span>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-2xl overflow-hidden shadow-2xl z-50"
            >
              {query && (
                <div className="px-4 py-3 border-b border-border">
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <Sparkles className="w-4 h-4" />
                    <span>AI Suggestion: &ldquo;{query}&rdquo; in all classified documents</span>
                  </div>
                </div>
              )}

              <div className="px-4 py-2">
                <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Trending
                </div>
                {trendingSearches.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => { setQuery(s.text); setIsOpen(false); }}
                    className="w-full flex items-center justify-between py-2 hover:bg-card/[0.04] rounded-lg px-2 transition-colors"
                  >
                    <span className="text-sm text-foreground/75">{s.text}</span>
                    <span className="text-xs text-muted-foreground/70 font-mono">{s.meta}</span>
                  </button>
                ))}
              </div>

              <div className="px-4 py-2 border-t border-border">
                <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Recent
                </div>
                {recentSearches.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => { setQuery(s.text); setIsOpen(false); }}
                    className="w-full flex items-center justify-between py-2 hover:bg-card/[0.04] rounded-lg px-2 transition-colors"
                  >
                    <span className="text-sm text-foreground/75">{s.text}</span>
                    <span className="text-xs text-muted-foreground/70">{s.meta}</span>
                  </button>
                ))}
              </div>

              <div className="px-4 py-2 border-t border-border">
                <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Bookmark className="w-3 h-3" /> Saved Searches
                </div>
                {savedSearches.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => { setQuery(s.text); setIsOpen(false); }}
                    className="w-full flex items-center justify-between py-2 hover:bg-card/[0.04] rounded-lg px-2 transition-colors"
                  >
                    <span className="text-sm text-foreground/75">{s.text}</span>
                    <Bookmark className="w-3 h-3 text-accent/60" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-1 text-xs text-muted-foreground/80 mr-1">
          <Filter className="w-3 h-3" /> Filters:
        </div>
        {filterChips.map((chip) => (
          <button
            key={chip.label}
            onClick={() => toggleFilter(chip.label)}
            className={`text-[11px] px-3 py-1.5 rounded-full border transition-all ${
              activeFilters.includes(chip.label)
                ? "bg-accent/20 text-accent border-accent/40"
                : "bg-card/[0.04] text-muted-foreground border-border hover:bg-card/[0.08]"
            }`}
          >
            {chip.label}
          </button>
        ))}
        {activeFilters.length > 0 && (
          <button
            onClick={() => setActiveFilters([])}
            className="text-[11px] px-3 py-1.5 text-muted-foreground/70 hover:text-muted-foreground transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4">
        <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-3">Quick Results</div>
        <div className="space-y-2">
          {[
            { title: "Defence Procurement Policy 2024", type: "Policy", author: "MoD", date: "Nov 18", match: 98 },
            { title: "Cyber Security Compliance Checklist", type: "Checklist", author: "MeitY", date: "Nov 15", match: 94 },
            { title: "RTI Act Amendment Draft", type: "Draft", author: "DoPT", date: "Nov 12", match: 91 },
          ].map((result, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between p-3 bg-card/[0.04] rounded-xl hover:bg-card/[0.06] transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-muted-foreground/70" />
                <div>
                  <div className="text-sm text-foreground group-hover:text-accent transition-colors">{result.title}</div>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground/80">
                    <span>{result.type}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {result.author}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {result.date}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-mono text-accent">{result.match}%</div>
                <div className="text-[10px] text-muted-foreground/70">match</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
