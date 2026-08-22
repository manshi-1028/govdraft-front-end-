"use client";

import { motion } from "framer-motion";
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
} from "@/components/intelligence";
import { Brain } from "lucide-react";

export default function IntelligencePage() {
  return (
    <div className="min-h-screen bg-[#030712] text-white p-6">
      {/* Header */}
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
            <h1 className="text-2xl font-bold text-white">Intelligence Center</h1>
            <p className="text-sm text-white/40">20 AI-powered components</p>
          </div>
        </div>
      </motion.div>

      {/* Components Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <AdvancedAISearch />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <RealTimeActivityStream />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <ComplianceRiskDashboard />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <ThreatIntelligenceFeed />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <AISimilarityEngine />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <DocumentDiffViewer />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <WorkflowPipeline />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <DataClassificationSystem />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <AIDocumentSummarizer />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <BlockchainAuditChain />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <AnomalyDetectionPanel />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <DigitalSignatureWorkflow />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <PredictiveDocumentAnalytics />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <GeofencingSecurityMap />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <AIRedactionEngine />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <MultiLanguageTranslation />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <DocumentVersionTree />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <StakeholderRACIMatrix />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <RegulatoryImpactAnalyzer />
        </div>
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
          <EmergencyBroadcastSystem />
        </div>
      </div>
    </div>
  );
}
