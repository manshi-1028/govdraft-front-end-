"use client";

import { motion } from "framer-motion";
import { PenTool, ShieldCheck, Clock, CheckCircle2, XCircle, FileSignature, Fingerprint, BadgeCheck, AlertCircle, User, Calendar } from "lucide-react";
import { useState } from "react";

interface SignatureStage {
  id: string;
  name: string;
  role: string;
  status: "completed" | "pending" | "rejected" | "current";
  signedAt?: string;
  method: "DSC" | "Aadhaar eSign" | "Token" | "Pending";
  certificateId?: string;
  expiry?: string;
}

const signers: SignatureStage[] = [
  {
    id: "1",
    name: "Ananya Patel",
    role: "Legal Officer",
    status: "completed",
    signedAt: "Nov 18, 2024 10:30 AM",
    method: "DSC",
    certificateId: "DSC-AP-2024-8847",
    expiry: "Dec 31, 2025",
  },
  {
    id: "2",
    name: "Vikram Rao",
    role: "Senior Legal Advisor",
    status: "completed",
    signedAt: "Nov 20, 2024 02:15 PM",
    method: "Aadhaar eSign",
    certificateId: "AAD-VR-2024-1293",
    expiry: "N/A",
  },
  {
    id: "3",
    name: "Dr. Sunita Menon",
    role: "Joint Secretary",
    status: "current",
    method: "Pending",
  },
  {
    id: "4",
    name: "Shri Ramesh Iyer",
    role: "Minister of IT",
    status: "pending",
    method: "Pending",
  },
];

const methodConfig = {
  DSC: { icon: <PenTool className="w-3.5 h-3.5" />, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  "Aadhaar eSign": { icon: <Fingerprint className="w-3.5 h-3.5" />, color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  Token: { icon: <BadgeCheck className="w-3.5 h-3.5" />, color: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20" },
  Pending: { icon: <Clock className="w-3.5 h-3.5" />, color: "text-white/30", bg: "bg-white/5", border: "border-white/10" },
};

const statusConfig = {
  completed: { icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />, dot: "bg-emerald-500 border-emerald-400", line: "bg-emerald-500" },
  current: { icon: <FileSignature className="w-5 h-5 text-cyan-400 animate-pulse" />, dot: "bg-cyan-500 border-cyan-400 animate-pulse", line: "bg-cyan-500/30" },
  pending: { icon: <Clock className="w-5 h-5 text-white/20" />, dot: "bg-white/10 border-white/20", line: "bg-white/10" },
  rejected: { icon: <XCircle className="w-5 h-5 text-rose-400" />, dot: "bg-rose-500 border-rose-400", line: "bg-rose-500" },
};

export function DigitalSignatureWorkflow() {
  const [showDetails, setShowDetails] = useState<string | null>(null);

  const progress = (signers.filter((s) => s.status === "completed").length / signers.length) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileSignature className="w-5 h-5 text-cyan-400" />
          <h3 className="text-lg font-semibold text-white">Digital Signature Workflow</h3>
        </div>
        <span className="text-xs text-white/40 font-mono">Document: IT-POLICY-AMENDMENT-2024</span>
      </div>

      <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-white/40">Signing Progress</span>
          <span className="text-sm font-bold text-cyan-400 font-mono">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-cyan-500 rounded-full"
          />
        </div>
        <div className="flex justify-between mt-2 text-[11px] text-white/30">
          <span>{signers.filter((s) => s.status === "completed").length} of {signers.length} signed</span>
          <span>Est. completion: Nov 25, 2024</span>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-white/[0.06]" />
        <div className="space-y-4">
          {signers.map((signer, index) => {
            const st = statusConfig[signer.status];
            const mt = methodConfig[signer.method];
            const isExpanded = showDetails === signer.id;

            return (
              <motion.div
                key={signer.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex gap-4"
              >
                <div className="relative z-10">
                  <div className={`w-[54px] h-[54px] rounded-full border-2 flex items-center justify-center ${st.dot}`}>
                    {st.icon}
                  </div>
                  {index < signers.length - 1 && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 40 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className={`absolute left-1/2 -translate-x-1/2 top-[58px] w-0.5 ${st.line}`}
                    />
                  )}
                </div>

                <div className="flex-1">
                  <div
                    onClick={() => setShowDetails(isExpanded ? null : signer.id)}
                    className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-4 hover:bg-white/[0.05] transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-white">{signer.name}</span>
                          {signer.status === "current" && (
                            <span className="text-[10px] px-1.5 py-0.5 bg-cyan-500/20 text-cyan-400 rounded border border-cyan-500/30 animate-pulse">
                              AWAITING SIGNATURE
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-white/40 mt-0.5">{signer.role}</div>
                      </div>
                      <div className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded-full border ${mt.bg} ${mt.color} ${mt.border}`}>
                        {mt.icon}
                        <span>{signer.method}</span>
                      </div>
                    </div>

                    {signer.signedAt && (
                      <div className="flex items-center gap-1 text-[11px] text-white/30 mt-2">
                        <Calendar className="w-3 h-3" /> Signed: {signer.signedAt}
                      </div>
                    )}

                    {isExpanded && signer.certificateId && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-3 pt-3 border-t border-white/[0.06] space-y-2"
                      >
                        <div className="flex justify-between text-xs">
                          <span className="text-white/30">Certificate ID</span>
                          <span className="text-white/60 font-mono">{signer.certificateId}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-white/30">Valid Until</span>
                          <span className="text-white/60">{signer.expiry}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-emerald-400/70">
                          <ShieldCheck className="w-3 h-3" /> Cryptographically verified by CCA India
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 p-3 bg-cyan-500/5 border border-cyan-500/15 rounded-xl">
        <AlertCircle className="w-4 h-4 text-cyan-400 shrink-0" />
        <p className="text-xs text-cyan-400/70">
          All digital signatures comply with IT Act 2000 (as amended 2008). Aadhaar eSign enabled via eMudhra/C-DAC.
        </p>
      </div>
    </div>
  );
}
