"use client";

import { motion } from "motion/react";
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
  DSC: { icon: <PenTool className="w-3.5 h-3.5" />, color: "text-success", bg: "bg-success/10", border: "border-success/20" },
  "Aadhaar eSign": { icon: <Fingerprint className="w-3.5 h-3.5" />, color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
  Token: { icon: <BadgeCheck className="w-3.5 h-3.5" />, color: "text-hover", bg: "bg-gold/10", border: "border-gold/20" },
  Pending: { icon: <Clock className="w-3.5 h-3.5" />, color: "text-muted-foreground/70", bg: "bg-foreground/[0.04]", border: "border-border" },
};

const statusConfig = {
  completed: { icon: <CheckCircle2 className="w-5 h-5 text-success" />, dot: "bg-success border-success", line: "bg-success" },
  current: { icon: <FileSignature className="w-5 h-5 text-accent animate-pulse" />, dot: "bg-accent border-accent animate-pulse", line: "bg-accent/30" },
  pending: { icon: <Clock className="w-5 h-5 text-muted-foreground/50" />, dot: "bg-foreground/[0.07] border-foreground/15", line: "bg-foreground/[0.07]" },
  rejected: { icon: <XCircle className="w-5 h-5 text-destructive" />, dot: "bg-destructive border-destructive", line: "bg-destructive" },
};

export function DigitalSignatureWorkflow() {
  const [showDetails, setShowDetails] = useState<string | null>(null);

  const progress = (signers.filter((s) => s.status === "completed").length / signers.length) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileSignature className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Digital Signature Workflow</h3>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">Document: IT-POLICY-AMENDMENT-2024</span>
      </div>

      <div className="bg-card/[0.03] border border-border rounded-2xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground/80">Signing Progress</span>
          <span className="text-sm font-bold text-accent font-mono">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-card/[0.06] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-accent rounded-full"
          />
        </div>
        <div className="flex justify-between mt-2 text-[11px] text-muted-foreground/70">
          <span>{signers.filter((s) => s.status === "completed").length} of {signers.length} signed</span>
          <span>Est. completion: Nov 25, 2024</span>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-card/[0.06]" />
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
                    className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4 hover:bg-card/[0.05] transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{signer.name}</span>
                          {signer.status === "current" && (
                            <span className="text-[10px] px-1.5 py-0.5 bg-accent/20 text-accent rounded border border-accent/30 animate-pulse">
                              AWAITING SIGNATURE
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground/80 mt-0.5">{signer.role}</div>
                      </div>
                      <div className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded-full border ${mt.bg} ${mt.color} ${mt.border}`}>
                        {mt.icon}
                        <span>{signer.method}</span>
                      </div>
                    </div>

                    {signer.signedAt && (
                      <div className="flex items-center gap-1 text-[11px] text-muted-foreground/70 mt-2">
                        <Calendar className="w-3 h-3" /> Signed: {signer.signedAt}
                      </div>
                    )}

                    {isExpanded && signer.certificateId && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-3 pt-3 border-t border-border space-y-2"
                      >
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground/70">Certificate ID</span>
                          <span className="text-muted-foreground font-mono">{signer.certificateId}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground/70">Valid Until</span>
                          <span className="text-muted-foreground">{signer.expiry}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-success/70">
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

      <div className="flex items-center gap-2 p-3 bg-accent/5 border border-accent/15 rounded-xl">
        <AlertCircle className="w-4 h-4 text-accent shrink-0" />
        <p className="text-xs text-accent/70">
          All digital signatures comply with IT Act 2000 (as amended 2008). Aadhaar eSign enabled via eMudhra/C-DAC.
        </p>
      </div>
    </div>
  );
}
