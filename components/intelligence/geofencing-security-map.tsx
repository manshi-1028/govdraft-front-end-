"use client";

import { motion } from "motion/react";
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
  allowed: { icon: <CheckCircle2 className="w-4 h-4" />, color: "text-success", bg: "bg-success/10", border: "border-success/20", label: "ALLOWED" },
  restricted: { icon: <AlertTriangle className="w-4 h-4" />, color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", label: "RESTRICTED" },
  blocked: { icon: <Lock className="w-4 h-4" />, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/20", label: "BLOCKED" },
};

const riskConfig = {
  low: { color: "text-success", dot: "bg-success" },
  medium: { color: "text-warning", dot: "bg-warning" },
  high: { color: "text-destructive", dot: "bg-destructive" },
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
          <Globe className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Geofencing Security</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
          </span>
          <span className="text-xs text-success font-mono">Monitoring Active</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Active Users", value: totalActive, icon: <Users className="w-3 h-3" />, color: "text-accent" },
          { label: "Blocked Regions", value: totalBlocked, icon: <Lock className="w-3 h-3" />, color: "text-destructive" },
          { label: "Restricted", value: totalRestricted, icon: <AlertTriangle className="w-3 h-3" />, color: "text-warning" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card/[0.03] border border-border rounded-xl p-3 text-center"
          >
            <div className={`text-xl font-bold font-mono ${s.color}`}>{s.value}</div>
            <div className="flex items-center justify-center gap-1 text-[10px] text-muted-foreground/70 mt-1">
              {s.icon}
              <span className="uppercase tracking-wider">{s.label}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-popover border border-border rounded-2xl p-4 font-mono text-xs relative overflow-hidden">
        <div className="text-[10px] text-muted-foreground/70 uppercase tracking-wider mb-3 flex items-center gap-1">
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
                  isSelected ? `${st.bg} ${st.border}` : "bg-card/[0.03] border-border hover:bg-card/[0.05]"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-foreground font-medium">{geo.location}</span>
                  <div className={`w-2 h-2 rounded-full ${rk.dot}`} />
                </div>
                <div className={`text-[10px] ${st.color} mb-1`}>{st.label}</div>
                <div className="text-[10px] text-muted-foreground/70">{geo.activeUsers > 0 ? `${geo.activeUsers} users` : "No access"}</div>
              </motion.button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-success" />
            <span className="text-[10px] text-muted-foreground/70">Low Risk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-warning" />
            <span className="text-[10px] text-muted-foreground/70">Medium Risk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-destructive" />
            <span className="text-[10px] text-muted-foreground/70">High Risk</span>
          </div>
        </div>
      </div>

      {selectedRegion && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-card/[0.03] backdrop-blur-xl border border-border rounded-2xl p-4"
        >
          {(() => {
            const geo = geoData.find((g) => g.id === selectedRegion)!;
            const st = statusConfig[geo.status];
            return (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    <h4 className="text-sm font-medium text-foreground">{geo.location}, {geo.region}</h4>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${st.bg} ${st.color} ${st.border}`}>
                    {st.label}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-card/[0.04] rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-foreground font-mono">{geo.activeUsers}</div>
                    <div className="text-[10px] text-muted-foreground/70">Active Users</div>
                  </div>
                  <div className="bg-card/[0.04] rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-foreground font-mono">{geo.documentCount}</div>
                    <div className="text-[10px] text-muted-foreground/70">Documents</div>
                  </div>
                  <div className="bg-card/[0.04] rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-foreground font-mono">{geo.lastAccess}</div>
                    <div className="text-[10px] text-muted-foreground/70">Last Access</div>
                  </div>
                </div>
              </div>
            );
          })()}
        </motion.div>
      )}

      <div className="flex items-center gap-2 p-3 bg-accent/5 border border-accent/15 rounded-xl">
        <Shield className="w-4 h-4 text-accent shrink-0" />
        <p className="text-xs text-accent/70">
          Geofencing policy: Documents classified SECRET and above are accessible only from NCR, Mumbai, and Bangalore offices. All foreign IPs auto-blocked.
        </p>
      </div>
    </div>
  );
}
