"use client";

import { motion } from "motion/react";
import { TrendingUp, TrendingDown, AlertTriangle, Clock, Zap, BarChart3, Target, Users, FileText } from "lucide-react";

interface Prediction {
  metric: string;
  current: number;
  predicted: number;
  unit: string;
  trend: "up" | "down" | "stable";
  confidence: number;
  insight: string;
}

interface Bottleneck {
  stage: string;
  avgDelay: number;
  unit: string;
  severity: "critical" | "warning" | "info";
  recommendation: string;
}

const predictions: Prediction[] = [
  { metric: "Avg. Approval Time", current: 12, predicted: 8, unit: "days", trend: "down", confidence: 87, insight: "New parallel review process reducing bottlenecks" },
  { metric: "Documents at Risk", current: 23, predicted: 7, unit: "docs", trend: "down", confidence: 92, insight: "Automated reminders reducing deadline misses" },
  { metric: "Compliance Score", current: 78, predicted: 91, unit: "%", trend: "up", confidence: 84, insight: "Upcoming policy updates expected to improve scores" },
  { metric: "Active Workload", current: 142, predicted: 198, unit: "docs", trend: "up", confidence: 79, insight: "Q4 filing season approaching — prepare resources" },
];

const bottlenecks: Bottleneck[] = [
  { stage: "Ministerial Sign-off", avgDelay: 18, unit: "days", severity: "critical", recommendation: "Consider delegation to Joint Secretary for routine approvals" },
  { stage: "Legal Review", avgDelay: 9, unit: "days", severity: "warning", recommendation: "Hire 2 additional legal officers — backlog growing" },
  { stage: "Inter-Department Consultation", avgDelay: 14, unit: "days", severity: "warning", recommendation: "Enable async review — reduce sync meeting dependency" },
];

const recentDocs = [
  { title: "Defence Procurement Amendment", status: "At Risk", eta: "2 days overdue", confidence: 34 },
  { title: "GST Circular 2024/45", status: "On Track", eta: "Due in 5 days", confidence: 89 },
  { title: "Cyber Security Directive", status: "Delayed", eta: "3 days behind", confidence: 52 },
  { title: "RTI Response Batch 12", status: "On Track", eta: "Due in 12 days", confidence: 94 },
];

export function PredictiveDocumentAnalytics() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-warning" />
          <h3 className="text-lg font-semibold text-foreground">Predictive Analytics</h3>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">Model: E-Sutraधार-Prophet v1.2</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {predictions.map((p, i) => (
          <motion.div
            key={p.metric}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4"
          >
            <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-2">{p.metric}</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-2xl font-bold text-foreground font-mono">{p.current}</span>
              <span className="text-xs text-muted-foreground/80 mb-1">{p.unit}</span>
              <div className="flex items-center gap-1 ml-auto">
                {p.trend === "down" ? (
                  <TrendingDown className="w-4 h-4 text-success" />
                ) : p.trend === "up" ? (
                  <TrendingUp className="w-4 h-4 text-warning" />
                ) : null}
                <span className={`text-sm font-bold font-mono ${p.trend === "down" ? "text-success" : p.trend === "up" ? "text-warning" : "text-muted-foreground/80"}`}>
                  {p.predicted}
                </span>
                <span className="text-[10px] text-muted-foreground/70">pred.</span>
              </div>
            </div>
            <div className="h-1.5 bg-card/[0.06] rounded-full overflow-hidden mb-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${p.confidence}%` }}
                transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                className={`h-full rounded-full ${p.confidence >= 85 ? "bg-success" : p.confidence >= 60 ? "bg-warning" : "bg-destructive"}`}
              />
            </div>
            <p className="text-[11px] text-muted-foreground/80 leading-relaxed">{p.insight}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-4 h-4 text-destructive" />
          <h4 className="text-sm font-medium text-foreground">Identified Bottlenecks</h4>
        </div>
        <div className="space-y-2">
          {bottlenecks.map((b, i) => (
            <motion.div
              key={b.stage}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-3 rounded-xl border ${
                b.severity === "critical" ? "bg-destructive/5 border-destructive/15" :
                b.severity === "warning" ? "bg-warning/5 border-warning/15" :
                "bg-accent/5 border-accent/15"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-foreground">{b.stage}</span>
                <span className={`text-xs font-mono font-bold ${
                  b.severity === "critical" ? "text-destructive" :
                  b.severity === "warning" ? "text-warning" : "text-accent"
                }`}>
                  {b.avgDelay} {b.unit}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground/80">{b.recommendation}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="w-4 h-4 text-accent" />
          <h4 className="text-sm font-medium text-foreground">Document Health Forecast</h4>
        </div>
        <div className="space-y-2">
          {recentDocs.map((doc, i) => (
            <motion.div
              key={doc.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-2.5 bg-card/[0.04] rounded-xl"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-muted-foreground/70" />
                <div>
                  <div className="text-sm text-foreground">{doc.title}</div>
                  <div className="text-[11px] text-muted-foreground/80">{doc.eta}</div>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${
                  doc.status === "At Risk" ? "bg-destructive/10 text-destructive border-destructive/20" :
                  doc.status === "Delayed" ? "bg-warning/10 text-warning border-warning/20" :
                  "bg-success/10 text-success border-success/20"
                }`}>
                  {doc.status}
                </span>
                <div className="text-[10px] text-muted-foreground/70 font-mono mt-1">{doc.confidence}% on-time</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
