"use client";

import { motion } from "motion/react";
import {
  AISimilarityEngine,
  DocumentDiffViewer,
  ComplianceRiskDashboard,
  ThreatIntelligenceFeed,
  WorkflowPipeline,
  DataClassificationSystem,
  AdvancedAISearch,
  RealTimeActivityStream,
  AIDocumentSummarizer,
  BlockchainAuditChain,
  AnomalyDetectionPanel,
  DigitalSignatureWorkflow,
  PredictiveDocumentAnalytics,
  GeofencingSecurityMap,
  AIRedactionEngine,
  MultiLanguageTranslation,
  DocumentVersionTree,
  StakeholderRACIMatrix,
  RegulatoryImpactAnalyzer,
  EmergencyBroadcastSystem,
  DocumentExportWatermark,
} from "@/components/intelligence";
import { Brain } from "lucide-react";

export default function IntelligencePage() {
  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-violet-500/10 rounded-xl border border-violet-500/20">
            <Brain className="w-6 h-6 text-violet-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Sutradhar Intelligence Center</h1>
            <p className="text-sm text-muted-foreground">21 AI-powered components</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-2xl border bg-card p-6"><AdvancedAISearch /></div>
        <div className="rounded-2xl border bg-card p-6"><RealTimeActivityStream /></div>
        <div className="rounded-2xl border bg-card p-6"><ComplianceRiskDashboard /></div>
        <div className="rounded-2xl border bg-card p-6"><ThreatIntelligenceFeed /></div>
        <div className="rounded-2xl border bg-card p-6"><AISimilarityEngine /></div>
        <div className="rounded-2xl border bg-card p-6"><DocumentDiffViewer /></div>
        <div className="rounded-2xl border bg-card p-6"><WorkflowPipeline /></div>
        <div className="rounded-2xl border bg-card p-6"><DataClassificationSystem /></div>
        <div className="rounded-2xl border bg-card p-6"><AIDocumentSummarizer /></div>
        <div className="rounded-2xl border bg-card p-6"><BlockchainAuditChain /></div>
        <div className="rounded-2xl border bg-card p-6"><AnomalyDetectionPanel /></div>
        <div className="rounded-2xl border bg-card p-6"><DigitalSignatureWorkflow /></div>
        <div className="rounded-2xl border bg-card p-6"><PredictiveDocumentAnalytics /></div>
        <div className="rounded-2xl border bg-card p-6"><GeofencingSecurityMap /></div>
        <div className="rounded-2xl border bg-card p-6"><AIRedactionEngine /></div>
        <div className="rounded-2xl border bg-card p-6"><MultiLanguageTranslation /></div>
        <div className="rounded-2xl border bg-card p-6"><DocumentVersionTree /></div>
        <div className="rounded-2xl border bg-card p-6"><StakeholderRACIMatrix /></div>
        <div className="rounded-2xl border bg-card p-6"><RegulatoryImpactAnalyzer /></div>
        <div className="rounded-2xl border bg-card p-6"><EmergencyBroadcastSystem /></div>
        <div className="rounded-2xl border bg-card p-6"><DocumentExportWatermark /></div>
      </div>
    </div>
  );
}
