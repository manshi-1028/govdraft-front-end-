"use client";

import { motion } from "motion/react";
import { Link2, ShieldCheck, Hash, Clock, Copy, CheckCircle2, AlertTriangle } from "lucide-react";
import { useState } from "react";

interface Block {
  index: number;
  timestamp: string;
  document: string;
  action: string;
  user: string;
  previousHash: string;
  hash: string;
  nonce: number;
  verified: boolean;
}

const chain: Block[] = [
  {
    index: 1042,
    timestamp: "2024-11-21 14:32:18 IST",
    document: "DEF-PROC-2024-AMENDMENT",
    action: "Document Signed",
    user: "Dr. Sunita Menon",
    previousHash: "0x7a3f...e9d2",
    hash: "0x9b2c...f4a1",
    nonce: 2847,
    verified: true,
  },
  {
    index: 1041,
    timestamp: "2024-11-21 14:28:05 IST",
    document: "DEF-PROC-2024-AMENDMENT",
    action: "Approval Granted",
    user: "Vikram Rao",
    previousHash: "0x4e8d...b7c3",
    hash: "0x7a3f...e9d2",
    nonce: 1923,
    verified: true,
  },
  {
    index: 1040,
    timestamp: "2024-11-21 14:15:33 IST",
    document: "DEF-PROC-2024-AMENDMENT",
    action: "Document Edited",
    user: "Priya Sharma",
    previousHash: "0x1f6a...d8e5",
    hash: "0x4e8d...b7c3",
    nonce: 3102,
    verified: true,
  },
  {
    index: 1039,
    timestamp: "2024-11-21 13:58:12 IST",
    document: "DEF-PROC-2024-AMENDMENT",
    action: "Document Created",
    user: "Ananya Patel",
    previousHash: "0x8c2b...a4f7",
    hash: "0x1f6a...d8e5",
    nonce: 1567,
    verified: true,
  },
  {
    index: 1038,
    timestamp: "2024-11-21 13:45:00 IST",
    document: "Q3-EXPENDITURE-REPORT",
    action: "Document Published",
    user: "Finance Dept",
    previousHash: "0x3d9e...c6b1",
    hash: "0x8c2b...a4f7",
    nonce: 2891,
    verified: true,
  },
];

function BlockCard({ block, index }: { block: Block; index: number }) {
  const [copied, setCopied] = useState(false);

  const copyHash = () => {
    navigator.clipboard.writeText(block.hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="relative"
    >
      {index < chain.length - 1 && (
        <div className="absolute left-[27px] top-[72px] w-0.5 h-8 bg-success/30" />
      )}

      <div className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4 hover:bg-card/[0.05] transition-colors">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-[54px] h-[54px] rounded-full bg-success/10 border border-success/20 flex flex-col items-center justify-center">
              <span className="text-[10px] text-success font-mono">BLOCK</span>
              <span className="text-sm font-bold text-success font-mono">#{block.index}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">{block.action}</span>
                {block.verified && (
                  <span className="flex items-center gap-1 text-[10px] text-success bg-success/10 px-1.5 py-0.5 rounded border border-success/20">
                    <ShieldCheck className="w-3 h-3" /> VERIFIED
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground/80 mt-0.5">
                <span>{block.user}</span>
                <span>·</span>
                <span className="font-mono">{block.document}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground/70">
              <Clock className="w-3 h-3" /> {block.timestamp}
            </div>
            <div className="text-[10px] text-muted-foreground/50 font-mono mt-1">Nonce: {block.nonce}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-card/[0.04] rounded-xl p-2.5">
            <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Link2 className="w-3 h-3" /> Previous Hash
            </div>
            <div className="text-xs font-mono text-muted-foreground/80 truncate">{block.previousHash}</div>
          </div>
          <div className="bg-card/[0.04] rounded-xl p-2.5 flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Hash className="w-3 h-3" /> Block Hash
              </div>
              <div className="text-xs font-mono text-success/80 truncate">{block.hash}</div>
            </div>
            <button
              onClick={copyHash}
              className="ml-2 p-1.5 hover:bg-card/[0.08] rounded-lg transition-colors shrink-0"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground/70" />}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function BlockchainAuditChain() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link2 className="w-5 h-5 text-success" />
          <h3 className="text-lg font-semibold text-foreground">Blockchain Audit Chain</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
          </span>
          <span className="text-xs text-success font-mono">Chain Valid</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "Blocks", value: "1,042", color: "text-success" },
          { label: "Documents", value: "847", color: "text-accent" },
          { label: "Users", value: "234", color: "text-hover" },
          { label: "Tamper Checks", value: "0", color: "text-destructive" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card/[0.03] border border-border rounded-xl p-3 text-center"
          >
            <div className={`text-lg font-bold font-mono ${stat.color}`}>{stat.value}</div>
            <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-2 p-3 bg-success/5 border border-success/15 rounded-xl">
        <ShieldCheck className="w-4 h-4 text-success shrink-0" />
        <p className="text-xs text-success/70">
          All <span className="font-mono font-bold">1,042</span> blocks cryptographically verified. SHA-256 hashing with 4-digit nonce proof-of-work.
        </p>
      </div>

      <div className="space-y-4">
        {chain.map((block, index) => (
          <BlockCard key={block.index} block={block} index={index} />
        ))}
      </div>
    </div>
  );
}
