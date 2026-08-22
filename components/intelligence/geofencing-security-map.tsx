"use client";

import { motion } from "framer-motion";
import { MapPin, Shield, Globe, Lock, AlertTriangle, CheckCircle2, Radio, Users } from "lucide-react";
import { useState } from "react";

interface GeoAccess {
  id: string;
  location: string;
  region: string;
  status: "allowed" | "restricted" | "blocked";
  activeUsers: number;
  lastAccess: string;
  documentCount: number;
  riskLevel: "low" | "medium" | "high";
}

const geoData: GeoAccess[] = [
  { id: "1", location: "New Delhi", region: "NCR", status: "allowed", activeUsers: 47, lastAccess: "Active now", documentCount: 1240, riskLevel: "low" },
  { id: "2", location: "Mumbai", region: "Maharashtra", status: "allowed", activeUsers: 23, lastAccess: "2 min ago", documentCount: 890, riskLevel: "low" },
  { id: "3", location: "Bangalore", region: "Karnataka", status: "allowed", activeUsers: 31, lastAccess: "5 min ago", documentCount: 756, riskLevel: "low" },
  { id: "4", location: "Chennai", region: "Tamil Nadu", status: "allowed", activeUsers: 18, lastAccess: "12 min ago", documentCount: 432, riskLevel: "medium" },
  { id: "5", location: "Hyderabad", region: "Telangana", status: "restricted", activeUsers: 0, lastAccess: "Blocked", documentCount: 0, riskLevel: "high" },
  { id: "6", location: "Kolkata", region: "West Bengal", status: "allowed", activeUsers: 12, lastAccess: "8 min ago", documentCount: 312, riskLevel: "low" },
  { id: "7", location: "Foreign IP Range", region: "International", status: "blocked", activeUsers: 0, lastAccess: "Auto-blocked", documentCount: 0, riskLevel: "high" },
];

const statusConfig = {
  allowed: { icon: <CheckCircle2 className="w-4 h-4" />, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", label: "ALLOWED" },
  restricted: { icon: <AlertTriangle className="w-4 h-4" />, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20", label: "RESTRICTED" },
  blocked: { icon: <Lock className="w-4 h-4" />, color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20", label: "BLOCKED" },
};

const riskConfig = {
  low: { color: "text-emerald-400", dot: "bg-emerald-500" },
  medium: { color: "text-amber-400", dot: "bg-amber-500" },
  high: { color: "text-rose-400", dot: "bg-rose-500" },
};

export function GeofencingSecurityMap() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const totalActive = geoData.filter((g) => g.status === "allowed").reduce((acc, g) => acc + g.activeUsers, 0);
  const totalBlocked = geoData.filter((g) => g.status === "blocked").length;
  const totalRestricted = geoData.filter((g) => g.status === "restricted").length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-cyan-400" />
          <h3 className="text-lg font-semibold text-white">Geofencing Security</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs text-emerald-400 font-mono">Monitoring Active</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Active Users", value: totalActive, icon: <Users className="w-3 h-3" />, color: "text-cyan-400" },
          { label: "Blocked Regions", value: totalBlocked, icon: <Lock className="w-3 h-3" />, color: "text-rose-400" },
          { label: "Restricted", value: totalRestricted, icon: <AlertTriangle className="w-3 h-3" />, color: "text-amber-400" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-3 text-center"
          >
            <div className={`text-xl font-bold font-mono ${s.color}`}>{s.value}</div>
            <div className="flex items-center justify-center gap-1 text-[10px] text-white/30 mt-1">
              {s.icon}
              <span className="uppercase tracking-wider">{s.label}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-[#0a0f1c] border border-white/[0.08] rounded-2xl p-4 font-mono text-xs relative overflow-hidden">
        <div className="text-[10px] text-white/30 uppercase tracking-wider mb-3 flex items-center gap-1">
          <MapPin className="w-3 h-3" /> Access Map — India
        </div>
        <div className="grid grid-cols-4 gap-2">
          {geoData.map((geo, i) => {
            const st = statusConfig[geo.status];
            const rk = riskConfig[geo.riskLevel];
            const isSelected = selectedRegion === geo.id;

            return (
              <motion.button
                key={geo.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedRegion(isSelected ? null : geo.id)}
                className={`p-3 rounded-xl border transition-all text-left ${
                  isSelected ? `${st.bg} ${st.border}` : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-white font-medium">{geo.location}</span>
                  <div className={`w-2 h-2 rounded-full ${rk.dot}`} />
                </div>
                <div className={`text-[10px] ${st.color} mb-1`}>{st.label}</div>
                <div className="text-[10px] text-white/30">{geo.activeUsers > 0 ? `${geo.activeUsers} users` : "No access"}</div>
              </motion.button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] text-white/30">Low Risk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-[10px] text-white/30">Medium Risk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="text-[10px] text-white/30">High Risk</span>
          </div>
        </div>
      </div>

      {selectedRegion && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-4"
        >
          {(() => {
            const geo = geoData.find((g) => g.id === selectedRegion)!;
            const st = statusConfig[geo.status];
            return (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <h4 className="text-sm font-medium text-white">{geo.location}, {geo.region}</h4>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${st.bg} ${st.color} ${st.border}`}>
                    {st.label}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-white font-mono">{geo.activeUsers}</div>
                    <div className="text-[10px] text-white/30">Active Users</div>
                  </div>
                  <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-white font-mono">{geo.documentCount}</div>
                    <div className="text-[10px] text-white/30">Documents</div>
                  </div>
                  <div className="bg-white/[0.04] rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-white font-mono">{geo.lastAccess}</div>
                    <div className="text-[10px] text-white/30">Last Access</div>
                  </div>
                </div>
              </div>
            );
          })()}
        </motion.div>
      )}

      <div className="flex items-center gap-2 p-3 bg-cyan-500/5 border border-cyan-500/15 rounded-xl">
        <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
        <p className="text-xs text-cyan-400/70">
          Geofencing policy: Documents classified SECRET and above are accessible only from NCR, Mumbai, and Bangalore offices. All foreign IPs auto-blocked.
        </p>
      </div>
    </div>
  );
}
