"use client";

import { motion } from "motion/react";
import { Sparkles, FileText, CheckCircle2, AlertCircle, Lightbulb, Type, Clock, BarChart3 } from "lucide-react";
import { useState } from "react";

interface SummarySection {
  type: "overview" | "key_point" | "action_item" | "risk" | "deadline";
  content: string;
  confidence: number;
}

const mockSummary: SummarySection[] = [
  { type: "overview", content: "This amendment to the Defence Procurement Policy introduces mandatory cybersecurity clauses for all vendors handling classified data, effective January 2025.", confidence: 98 },
  { type: "key_point", content: "All defence contractors must now hold ISO 27001 certification and undergo annual security audits by CERT-In accredited agencies.", confidence: 96 },
  { type: "action_item", content: "Ministry to publish updated vendor eligibility criteria within 30 days of gazette notification.", confidence: 94 },
  { type: "risk", content: "Smaller MSME vendors may face compliance barriers — consider phased implementation with 6-month grace period.", confidence: 89 },
  { type: "deadline", content: "Final draft must reach Cabinet Secretariat by December 15, 2024 for Winter Session tabling.", confidence: 99 },
  { type: "key_point", content: "Penalty clause added: ₹50 lakh fine + 3-year blacklist for data breach by contracted vendors.", confidence: 97 },
];

const sectionConfig = {
  overview: { icon: <FileText className="w-4 h-4" />, color: "text-accent", bg: "bg-accent/10", border: "border-accent/20", label: "Overview" },
  key_point: { icon: <Lightbulb className="w-4 h-4" />, color: "text-hover", bg: "bg-gold/10", border: "border-gold/20", label: "Key Point" },
  action_item: { icon: <CheckCircle2 className="w-4 h-4" />, color: "text-success", bg: "bg-success/10", border: "border-success/20", label: "Action Item" },
  risk: { icon: <AlertCircle className="w-4 h-4" />, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20", label: "Risk Alert" },
  deadline: { icon: <Clock className="w-4 h-4" />, color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", label: "Deadline" },
};

const docStats = {
  pages: 142,
  words: 28450,
  readingTime: "45 min",
  complexity: "High",
  sentiment: "Neutral",
  entities: 34,
};

export function AIDocumentSummarizer() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">AI Document Summarizer</h3>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">Document: DEF-PROC-2024-AMENDMENT</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Pages", value: docStats.pages, icon: <FileText className="w-3 h-3" /> },
          { label: "Words", value: docStats.words.toLocaleString(), icon: <Type className="w-3 h-3" /> },
          { label: "Read Time", value: docStats.readingTime, icon: <Clock className="w-3 h-3" /> },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card/[0.03] border border-border rounded-xl p-3 text-center"
          >
            <div className="flex items-center justify-center gap-1 text-muted-foreground/70 mb-1">
              {stat.icon}
              <span className="text-[10px] uppercase tracking-wider">{stat.label}</span>
            </div>
            <div className="text-lg font-bold text-foreground font-mono">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-2">
        <div className="flex-1 bg-card/[0.03] border border-border rounded-xl p-3 flex items-center gap-3">
          <BarChart3 className="w-4 h-4 text-hover" />
          <div>
            <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">Complexity</div>
            <div className="text-sm font-medium text-hover">{docStats.complexity}</div>
          </div>
        </div>
        <div className="flex-1 bg-card/[0.03] border border-border rounded-xl p-3 flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-warning/20 border border-warning/30" />
          <div>
            <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">Sentiment</div>
            <div className="text-sm font-medium text-warning">{docStats.sentiment}</div>
          </div>
        </div>
        <div className="flex-1 bg-card/[0.03] border border-border rounded-xl p-3 flex items-center gap-3">
          <div className="text-sm font-bold text-accent font-mono">{docStats.entities}</div>
          <div>
            <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">Named Entities</div>
            <div className="text-sm font-medium text-muted-foreground">Detected</div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {mockSummary.map((section, index) => {
          const config = sectionConfig[section.type];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.08 }}
              className={`bg-card/[0.03] backdrop-blur-xl border rounded-2xl p-4 cursor-pointer hover:bg-card/[0.05] transition-all ${config.border}`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-1.5 rounded-lg ${config.bg} ${config.color} shrink-0 mt-0.5`}>
                  {config.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${config.color}`}>{config.label}</span>
                    <div className="flex-1 h-1 bg-card/[0.06] rounded-full overflow-hidden max-w-[80px]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${section.confidence}%` }}
                        transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                        className={`h-full rounded-full ${
                          section.confidence >= 95 ? "bg-success" :
                          section.confidence >= 85 ? "bg-accent" : "bg-warning"
                        }`}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground/70 font-mono">{section.confidence}%</span>
                  </div>
                  <p className="text-sm text-foreground/75 leading-relaxed">{section.content}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 p-3 bg-accent/5 border border-accent/15 rounded-xl">
        <Sparkles className="w-4 h-4 text-accent shrink-0" />
        <p className="text-xs text-accent/70">
          AI confidence score: <span className="font-mono font-bold">94.8%</span> — Summary generated using E-Sutraधार NLP engine. Always verify critical details.
        </p>
      </div>
    </div>
  );
}
