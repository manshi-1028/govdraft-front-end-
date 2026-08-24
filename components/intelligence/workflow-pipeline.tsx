"use client";

import { motion } from "motion/react";
import { GitBranch, CheckCircle2, Clock, XCircle, User, Calendar, MessageSquare, ArrowRight } from "lucide-react";

interface WorkflowStage {
  id: string;
  name: string;
  status: "completed" | "active" | "pending" | "rejected";
  assignee: {
    name: string;
    avatar: string;
    role: string;
  };
  date: string;
  comment?: string;
}

const pipeline: WorkflowStage[] = [
  {
    id: "1",
    name: "Draft Created",
    status: "completed",
    assignee: { name: "Ananya Patel", avatar: "AP", role: "Legal Officer" },
    date: "Nov 18, 2024",
    comment: "Initial draft based on ministry circular 45/2024",
  },
  {
    id: "2",
    name: "Legal Review",
    status: "completed",
    assignee: { name: "Vikram Rao", avatar: "VR", role: "Senior Legal Advisor" },
    date: "Nov 20, 2024",
    comment: "Clause 3.2 requires amendment per new IT Act",
  },
  {
    id: "3",
    name: "Department Head Approval",
    status: "active",
    assignee: { name: "Dr. Sunita Menon", avatar: "SM", role: "Joint Secretary" },
    date: "Pending",
    comment: "Under review — awaiting compliance sign-off",
  },
  {
    id: "4",
    name: "Ministerial Sign-off",
    status: "pending",
    assignee: { name: "Shri Ramesh Iyer", avatar: "RI", role: "Minister of IT" },
    date: "Scheduled: Nov 25",
  },
  {
    id: "5",
    name: "Gazette Publication",
    status: "pending",
    assignee: { name: "Publication Cell", avatar: "PC", role: "Gazette Office" },
    date: "TBD",
  },
];

const statusConfig = {
  completed: {
    icon: <CheckCircle2 className="w-5 h-5 text-success" />,
    line: "bg-success",
    dot: "bg-success border-success",
    bg: "bg-success/5 border-success/20",
  },
  active: {
    icon: <Clock className="w-5 h-5 text-accent" />,
    line: "bg-accent",
    dot: "bg-accent border-accent animate-pulse",
    bg: "bg-accent/5 border-accent/20",
  },
  pending: {
    icon: <div className="w-5 h-5 rounded-full border-2 border-foreground/15" />,
    line: "bg-foreground/[0.07]",
    dot: "bg-foreground/[0.07] border-foreground/15",
    bg: "bg-card/[0.02] border-border",
  },
  rejected: {
    icon: <XCircle className="w-5 h-5 text-destructive" />,
    line: "bg-destructive",
    dot: "bg-destructive border-destructive",
    bg: "bg-destructive/5 border-destructive/20",
  },
};

export function WorkflowPipeline() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-hover" />
          <h3 className="text-lg font-semibold text-foreground">Workflow Pipeline</h3>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">Document: IT-Policy-Amendment-2024</span>
      </div>

      <div className="relative">
        <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-card/[0.06]" />

        <div className="space-y-4">
          {pipeline.map((stage, index) => {
            const config = statusConfig[stage.status];
            const isLast = index === pipeline.length - 1;

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className="relative flex gap-4"
              >
                <div className="relative z-10 flex flex-col items-center">
                  <div className={`w-[54px] h-[54px] rounded-full border-2 flex items-center justify-center ${config.dot} ${config.bg}`}>
                    {config.icon}
                  </div>
                  {!isLast && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "100%" }}
                      transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                      className={`w-0.5 flex-1 mt-2 ${config.line}`}
                      style={{ maxHeight: 40 }}
                    />
                  )}
                </div>

                <div className={`flex-1 bg-card/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${config.bg}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-medium text-foreground">{stage.name}</h4>
                        {stage.status === "active" && (
                          <span className="text-[10px] px-1.5 py-0.5 bg-accent/20 text-accent rounded border border-accent/30 animate-pulse">
                            IN PROGRESS
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground/80">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {stage.date}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center text-[10px] font-bold text-hover">
                        {stage.assignee.avatar}
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-foreground/75">{stage.assignee.name}</div>
                        <div className="text-[10px] text-muted-foreground/80">{stage.assignee.role}</div>
                      </div>
                    </div>
                  </div>

                  {stage.comment && (
                    <div className="mt-3 p-2.5 bg-card/[0.04] rounded-xl border border-border">
                      <div className="flex items-center gap-1.5 mb-1">
                        <MessageSquare className="w-3 h-3 text-muted-foreground/70" />
                        <span className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">Note</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{stage.comment}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
