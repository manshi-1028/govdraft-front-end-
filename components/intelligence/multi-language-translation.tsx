"use client";

import { motion } from "motion/react";
import { Languages, CheckCircle2, AlertCircle, ArrowRightLeft, Type, Clock, Star, FileText } from "lucide-react";
import { useState } from "react";

interface TranslationSegment {
  id: string;
  original: string;
  translated: string;
  accuracy: number;
  status: "verified" | "pending" | "flagged";
  section: string;
}

const translations: TranslationSegment[] = [
  {
    id: "1",
    original: "All government documents shall be classified according to the following hierarchy",
    translated: "सभी सरकारी दस्तावेज़ निम्नलिखित श्रेणीबद्ध तरीके से वर्गीकृत किए जाएंगे",
    accuracy: 97.3,
    status: "verified",
    section: "Section 3.2",
  },
  {
    id: "2",
    original: "Defence contractors must hold ISO 27001 certification",
    translated: "रक्षा ठेकेदारों के पास ISO 27001 प्रमाणन होना अनिवार्य है",
    accuracy: 95.8,
    status: "verified",
    section: "Section 4.1",
  },
  {
    id: "3",
    original: "Penalty clause: ₹50 lakh fine + 3-year blacklist",
    translated: "दंड खंड: ₹50 लाख जुर्माना + 3 वर्ष की ब्लैकलिस्ट",
    accuracy: 99.1,
    status: "verified",
    section: "Section 7.3",
  },
  {
    id: "4",
    original: "Need-to-know clearance required for SECRET classification",
    translated: "गुप्त वर्गीकरण के लिए आवश्यक-जानकारी clearance आवश्यक है",
    accuracy: 88.4,
    status: "flagged",
    section: "Section 5.1",
  },
  {
    id: "5",
    original: "Cabinet-level access only for TOP SECRET documents",
    translated: "सर्वोच्च गुप्त दस्तावेज़ों के लिए केवल मंत्रिमंडल स्तर की पहुंच",
    accuracy: 94.2,
    status: "pending",
    section: "Section 5.2",
  },
];

const languages = [
  { code: "en", name: "English", flag: "🇮🇳", accuracy: "Base" },
  { code: "hi", name: "Hindi", flag: "🇮🇳", accuracy: "96.4%" },
  { code: "ta", name: "Tamil", flag: "🇮🇳", accuracy: "93.1%" },
  { code: "te", name: "Telugu", flag: "🇮🇳", accuracy: "91.8%" },
  { code: "bn", name: "Bengali", flag: "🇮🇳", accuracy: "92.5%" },
  { code: "mr", name: "Marathi", flag: "🇮🇳", accuracy: "90.2%" },
];

const statusConfig = {
  verified: { icon: <CheckCircle2 className="w-3.5 h-3.5" />, color: "text-success", bg: "bg-success/10", border: "border-success/20", label: "Verified" },
  pending: { icon: <Clock className="w-3.5 h-3.5" />, color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", label: "Pending Review" },
  flagged: { icon: <AlertCircle className="w-3.5 h-3.5" />, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20", label: "Flagged" },
};

export function MultiLanguageTranslation() {
  const [targetLang, setTargetLang] = useState("hi");
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);

  const selectedLang = languages.find((l) => l.code === targetLang)!;
  const avgAccuracy = (translations.reduce((a, b) => a + b.accuracy, 0) / translations.length).toFixed(1);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Languages className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Multi-Language Translation</h3>
        </div>
        <span className="text-xs text-muted-foreground/80 font-mono">Bhashini API + E-Sutraधार NLP</span>
      </div>

      <div className="bg-card/[0.03] border border-border rounded-2xl p-4">
        <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-2">Target Language</div>
        <div className="flex gap-2 flex-wrap">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setTargetLang(lang.code)}
              className={`flex items-center gap-2 text-[11px] px-3 py-2 rounded-xl border transition-all ${
                targetLang === lang.code
                  ? "bg-accent/10 text-accent border-accent/30"
                  : "bg-card/[0.04] text-muted-foreground border-border hover:bg-card/[0.06]"
              }`}
            >
              <span>{lang.flag}</span>
              <span className="font-medium">{lang.name}</span>
              <span className="text-muted-foreground/70 font-mono">{lang.accuracy}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Segments", value: translations.length, icon: <FileText className="w-3 h-3" />, color: "text-accent" },
          { label: "Avg Accuracy", value: `${avgAccuracy}%`, icon: <Star className="w-3 h-3" />, color: "text-warning" },
          { label: "Flagged", value: translations.filter((t) => t.status === "flagged").length, icon: <AlertCircle className="w-3 h-3" />, color: "text-destructive" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card/[0.03] border border-border rounded-xl p-3 text-center"
          >
            <div className={`text-lg font-bold font-mono ${s.color}`}>{s.value}</div>
            <div className="flex items-center justify-center gap-1 text-[10px] text-muted-foreground/70 mt-1">
              {s.icon}
              <span className="uppercase tracking-wider">{s.label}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="space-y-2">
        {translations.map((segment, index) => {
          const st = statusConfig[segment.status];
          const isSelected = selectedSegment === segment.id;

          return (
            <motion.div
              key={segment.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedSegment(isSelected ? null : segment.id)}
              className={`bg-card/[0.03] backdrop-blur-xl border rounded-2xl p-4 cursor-pointer transition-all ${
                isSelected ? "border-accent/30 bg-accent/5" : "border-border hover:bg-card/[0.05]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-muted-foreground/80">{segment.section}</span>
                  <span className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${st.bg} ${st.color} ${st.border}`}>
                    {st.icon}
                    {st.label}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-1.5 w-12 bg-card/[0.06] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        segment.accuracy >= 95 ? "bg-success" : segment.accuracy >= 90 ? "bg-warning" : "bg-destructive"
                      }`}
                      style={{ width: `${segment.accuracy}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-muted-foreground/70 font-mono">{segment.accuracy}%</span>
                </div>
              </div>

              <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-center">
                <div className="bg-card/[0.04] rounded-xl p-2.5">
                  <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-1">English</div>
                  <p className="text-xs text-foreground/75 leading-relaxed">{segment.original}</p>
                </div>
                <ArrowRightLeft className="w-4 h-4 text-muted-foreground/50 shrink-0" />
                <div className="bg-accent/5 rounded-xl p-2.5 border border-accent/10">
                  <div className="text-[10px] text-accent/60 uppercase tracking-wider mb-1">{selectedLang.name}</div>
                  <p className="text-xs text-accent/80 leading-relaxed font-medium">{segment.translated}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
