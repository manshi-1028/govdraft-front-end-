"use client"

import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { FileText, ArrowLeft, Shield, Clock, User, Download, Lock, Eye } from "lucide-react"
import Link from "next/link"

const DOC_DETAIL = {
  doc_001: {
    title: "IT Security Policy v4.0",
    content: "This policy outlines the security measures for all government IT infrastructure including encryption standards, access controls, and incident response protocols. All departments must comply by Q4 2026.\n\nSection 1: Scope\nThis policy applies to all government employees, contractors, and third-party vendors with access to classified information systems.\n\nSection 2: Encryption Standards\nAll data at rest must use AES-256-GCM encryption. Data in transit must use TLS 1.3 minimum.\n\nSection 3: Access Control\nMulti-factor authentication is mandatory for all systems handling CONFIDENTIAL and above classifications.\n\nSection 4: Incident Response\nAll security incidents must be reported within 1 hour to the CERT-In coordination centre.",
    classification: "TOP_SECRET",
    department: "MeitY",
    author: "Priya Sharma",
    status: "APPROVED",
    wordCount: 2450,
    updatedAt: "2026-08-22T14:15:00Z",
    views: 142,
    downloads: 23,
  },
}

export default function DocumentDetailPage() {
  const { id } = useParams()
  const doc = DOC_DETAIL[id as keyof typeof DOC_DETAIL] || DOC_DETAIL.doc_001

  const classificationColors: Record<string, string> = {
    PUBLIC: "text-success border-success/20 bg-success/10",
    INTERNAL: "text-accent border-accent/20 bg-accent/10",
    CONFIDENTIAL: "text-warning border-warning/20 bg-warning/10",
    SECRET: "text-destructive border-destructive/20 bg-destructive/10",
    TOP_SECRET: "text-hover border-gold/20 bg-gold/10",
  }

  return (
    <div className="min-h-screen p-6 bg-background">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Link href="/documents" className="inline-flex items-center gap-2 text-sm text-muted-foreground/80 hover:text-foreground/75 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Documents
        </Link>

        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-card/[0.03] border border-border flex items-center justify-center">
                <FileText className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{doc.title}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[11px] text-muted-foreground/70 font-mono">{doc.department}</span>
                  <span className="text-muted-foreground/50">·</span>
                  <span className="text-[11px] text-muted-foreground/70 font-mono">{doc.wordCount.toLocaleString()} words</span>
                </div>
              </div>
            </div>
          </div>
          <span className={`text-[10px] px-3 py-1.5 rounded-full border font-mono uppercase tracking-wider ${classificationColors[doc.classification]}`}>
            {doc.classification.replace("_", " ")}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-card/[0.02] backdrop-blur-xl p-8">
              <div className="prose prose-invert prose-sm max-w-none">
                {doc.content.split("\n\n").map((para, i) => (
                  <p key={i} className="text-foreground/75 leading-relaxed mb-4 text-[13px]">{para}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-border bg-card/[0.02] backdrop-blur-xl p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Document Info</h3>
              <div className="space-y-3">
                {[
                  { label: "Status", value: doc.status, icon: Shield },
                  { label: "Author", value: doc.author, icon: User },
                  { label: "Last Updated", value: new Date(doc.updatedAt).toLocaleDateString("en-IN"), icon: Clock },
                  { label: "Views", value: doc.views.toString(), icon: Eye },
                  { label: "Downloads", value: doc.downloads.toString(), icon: Download },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground/80">
                      <item.icon className="w-3.5 h-3.5" />
                      <span className="text-xs">{item.label}</span>
                    </div>
                    <span className="text-xs text-foreground/75 font-mono">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card/[0.02] backdrop-blur-xl p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors text-sm">
                  <Download className="w-4 h-4" /> Download PDF
                </button>
                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-card/[0.03] text-muted-foreground border border-border hover:bg-card/[0.06] transition-colors text-sm">
                  <Lock className="w-4 h-4" /> Request Access
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
