"use client";

import { motion } from "motion/react";
import { ShieldAlert, ShieldCheck, AlertTriangle, FileCheck, Lock, Eye, Server, TrendingUp, TrendingDown } from "lucide-react";

interface ComplianceCategory {
  name: string;
  score: number;
  weight: number;
  status: "pass" | "warning" | "critical";
  icon: React.ReactNode;
  details: string[];
}

const categories: ComplianceCategory[] = [
  {
    name: "Data Privacy",
    score: 92,
    weight: 25,
    status: "pass",
    icon: <Eye className="w-4 h-4" />,
    details: ["GDPR compliant", "Consent tracking active", "Retention policy enforced"],
  },
  {
    name: "Access Control",
    score: 78,
    weight: 20,
    status: "warning",
    icon: <Lock className="w-4 h-4" />,
    details: ["MFA enabled for 94%", "Stale accounts detected", "RBAC review pending"],
  },
  {
    name: "Encryption",
    score: 96,
    weight: 20,
    status: "pass",
    icon: <Server className="w-4 h-4" />,
    details: ["AES-256 at rest", "TLS 1.3 in transit", "Key rotation automated"],
  },
  {
    name: "Audit Trail",
    score: 85,
    weight: 15,
    status: "pass",
    icon: <FileCheck className="w-4 h-4" />,
    details: ["100% log coverage", "7-year retention", "Tamper-proof hashing"],
  },
  {
    name: "Incident Response",
    score: 64,
    weight: 20,
    status: "critical",
    icon: <ShieldAlert className="w-4 h-4" />,
    details: ["Playbook outdated", "Drill overdue by 45 days", "Escalation chain broken"],
  },
];

const overallScore = Math.round(
  categories.reduce((acc, cat) => acc + cat.score * cat.weight, 0) / 100
);

function CircularScore({ score, size = 120 }: { score: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let color = "#10b981";
  if (score < 80) color = "#f59e0b";
  if (score < 60) color = "#f43f5e";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={6}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-foreground font-mono">{score}</span>
        <span className="text-[10px] text-muted-foreground/80 uppercase tracking-wider">Score</span>
      </div>
    </div>
  );
}

function CategoryCard({ category, index }: { category: ComplianceCategory; index: number }) {
  const statusColors = {
    pass: "border-success/20 bg-success/5",
    warning: "border-warning/20 bg-warning/5",
    critical: "border-destructive/20 bg-destructive/5",
  };

  const statusIcons = {
    pass: <ShieldCheck className="w-4 h-4 text-success" />,
    warning: <AlertTriangle className="w-4 h-4 text-warning" />,
    critical: <ShieldAlert className="w-4 h-4 text-destructive" />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`bg-card/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${statusColors[category.status]}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-card/[0.06] rounded-lg text-muted-foreground">
            {category.icon}
          </div>
          <span className="text-sm font-medium text-foreground">{category.name}</span>
        </div>
        <div className="flex items-center gap-2">
          {statusIcons[category.status]}
          <span className="text-lg font-bold text-foreground font-mono">{category.score}</span>
        </div>
      </div>

      <div className="h-1.5 bg-card/[0.06] rounded-full overflow-hidden mb-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${category.score}%` }}
          transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
          className={`h-full rounded-full ${
            category.score >= 80 ? "bg-success" : category.score >= 60 ? "bg-warning" : "bg-destructive"
          }`}
        />
      </div>

      <div className="space-y-1">
        {category.details.map((detail, i) => (
          <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className={`w-1 h-1 rounded-full ${
              category.status === "pass" ? "bg-success" :
              category.status === "warning" ? "bg-warning" : "bg-destructive"
            }`} />
            {detail}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function ComplianceRiskDashboard() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Compliance & Risk Dashboard</h3>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">Last audited: 2 hours ago</span>
      </div>

      <div className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-6 flex items-center gap-6">
        <CircularScore score={overallScore} />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-xl font-semibold text-foreground">
              {overallScore >= 80 ? "Compliant" : overallScore >= 60 ? "At Risk" : "Critical"}
            </h4>
            {overallScore >= 80 ? (
              <TrendingUp className="w-4 h-4 text-success" />
            ) : (
              <TrendingDown className="w-4 h-4 text-destructive" />
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            {overallScore >= 80
              ? "Your organization meets all mandatory security requirements."
              : overallScore >= 60
              ? "Several areas require immediate attention to maintain compliance."
              : "Critical vulnerabilities detected. Immediate action required."}
          </p>
          <div className="flex gap-4 text-xs font-mono">
            <span className="text-success">{categories.filter((c) => c.status === "pass").length} Passing</span>
            <span className="text-warning">{categories.filter((c) => c.status === "warning").length} Warning</span>
            <span className="text-destructive">{categories.filter((c) => c.status === "critical").length} Critical</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {categories.map((cat, index) => (
          <CategoryCard key={cat.name} category={cat} index={index} />
        ))}
      </div>
    </div>
  );
}
