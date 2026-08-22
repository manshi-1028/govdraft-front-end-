"use client";

import { motion } from "framer-motion";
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
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
    line: "bg-emerald-500",
    dot: "bg-emerald-500 border-emerald-400",
    bg: "bg-emerald-500/5 border-emerald-500/20",
  },
  active: {
    icon: <Clock className="w-5 h-5 text-cyan-400" />,
    line: "bg-cyan-500",
    dot: "bg-cyan-500 border-cyan-400 animate-pulse",
    bg: "bg-cyan-500/5 border-cyan-500/20",
  },
  pending: {
    icon: <div className="w-5 h-5 rounded-full border-2 border-white/20" />,
    line: "bg-white/10",
    dot: "bg-white/10 border-white/20",
    bg: "bg-white/[0.02] border-white/[0.06]",
  },
  rejected: {
    icon: <XCircle className="w-5 h-5 text-rose-400" />,
    line: "bg-rose-500",
    dot: "bg-rose-500 border-rose-400",
    bg: "bg-rose-500/5 border-rose-500/20",
  },
};

export function WorkflowPipeline() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-violet-400" />
          <h3 className="text-lg font-semibold text-white">Workflow Pipeline</h3>
        </div>
        <span className="text-xs text-white/40 font-mono">Document: IT-Policy-Amendment-2024</span>
      </div>

      <div className="relative">
        <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-white/[0.06]" />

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

                <div className={`flex-1 bg-white/[0.03] backdrop-blur-xl border rounded-2xl p-4 ${config.bg}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-medium text-white">{stage.name}</h4>
                        {stage.status === "active" && (
                          <span className="text-[10px] px-1.5 py-0.5 bg-cyan-500/20 text-cyan-400 rounded border border-cyan-500/30 animate-pulse">
                            IN PROGRESS
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-white/40">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {stage.date}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-[10px] font-bold text-violet-300">
                        {stage.assignee.avatar}
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-white/70">{stage.assignee.name}</div>
                        <div className="text-[10px] text-white/40">{stage.assignee.role}</div>
                      </div>
                    </div>
                  </div>

                  {stage.comment && (
                    <div className="mt-3 p-2.5 bg-white/[0.04] rounded-xl border border-white/[0.06]">
                      <div className="flex items-center gap-1.5 mb-1">
                        <MessageSquare className="w-3 h-3 text-white/30" />
                        <span className="text-[10px] text-white/30 uppercase tracking-wider">Note</span>
                      </div>
                      <p className="text-xs text-white/50">{stage.comment}</p>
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
