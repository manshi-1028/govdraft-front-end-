"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { User, Shield, Bell, Key, Globe, Monitor, Smartphone, Fingerprint, Save, AlertTriangle, CheckCircle } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "security" | "notifications" | "devices">("profile");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppShell breadcrumb={[{ label: 'Workspace', href: '/dashboard' }, { label: 'Settings' }]}>
      <PageHeader
        title="Settings"
        subtitle="Manage your account, security preferences, and workspace configuration."
      />

      <div className="flex flex-col gap-6 mt-6 lg:flex-row lg:gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full shrink-0 lg:w-64">
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-2">
            {[
              { id: "profile" as const, label: "Profile", icon: User },
              { id: "security" as const, label: "Security", icon: Shield },
              { id: "notifications" as const, label: "Notifications", icon: Bell },
              { id: "devices" as const, label: "Devices", icon: Monitor },
            ].map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-white/[0.08] text-white"
                    : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
                }`}>
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
            className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">

            {activeTab === "profile" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-white mb-1">Profile Information</h2>
                  <p className="text-sm text-white/40">Update your personal details and public profile.</p>
                </div>

                <div className="flex items-center gap-4 pb-6 border-b border-white/[0.06]">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-white text-xl font-bold">
                    AW
                  </div>
                  <div>
                    <p className="text-base font-medium text-white">Amara Whitfield</p>
                    <p className="text-sm text-white/40">Security Administrator</p>
                    <p className="text-xs text-white/30 mt-0.5">amara.whitfield@govdraft.io</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white/60 uppercase tracking-wider mb-2">First Name</label>
                    <input defaultValue="Amara" className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/60 uppercase tracking-wider mb-2">Last Name</label>
                    <input defaultValue="Whitfield" className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-white/60 uppercase tracking-wider mb-2">Email Address</label>
                    <input defaultValue="amara.whitfield@govdraft.io" className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-white/60 uppercase tracking-wider mb-2">Department</label>
                    <input defaultValue="Information Security" className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-white mb-1">Security Settings</h2>
                  <p className="text-sm text-white/40">Manage authentication and access controls.</p>
                </div>

                <div className="space-y-4">
                  <SettingRow icon={Key} title="Password" description="Last changed 3 days ago" action="Change Password" />
                  <SettingRow icon={Fingerprint} title="Two-Factor Authentication" description="Enabled via Authenticator App" action="Manage 2FA" active />
                  <SettingRow icon={Shield} title="Session Timeout" description="15 minutes of inactivity" action="Configure" />
                  <SettingRow icon={Globe} title="Login Notifications" description="Email alerts for new devices" action="Configure" active />
                </div>

                <div className="pt-4 border-t border-white/[0.06]">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                    <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-amber-200/80">Security Recommendation</p>
                      <p className="text-xs text-amber-200/50 mt-1">Enable hardware security key for admin accounts to meet FedRAMP Moderate requirements.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-white mb-1">Notification Preferences</h2>
                  <p className="text-sm text-white/40">Control how and when you receive alerts.</p>
                </div>

                <div className="space-y-3">
                  <ToggleRow label="Security Alerts" description="Login attempts, password changes, session events" defaultOn />
                  <ToggleRow label="Document Updates" description="When documents you own are edited or reviewed" defaultOn />
                  <ToggleRow label="Team Activity" description="New members, role changes, workspace updates" />
                  <ToggleRow label="System Maintenance" description="Scheduled downtime and platform updates" defaultOn />
                  <ToggleRow label="Email Digest" description="Daily summary of all activity" />
                </div>
              </div>
            )}

            {activeTab === "devices" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-white mb-1">Trusted Devices</h2>
                  <p className="text-sm text-white/40">Manage devices authorized to access your account.</p>
                </div>

                <div className="space-y-3">
                  <DeviceRow device="Chrome / Windows" location="Washington, DC" current />
                  <DeviceRow device="Safari / iPhone" location="Washington, DC" />
                  <DeviceRow device="Chrome / macOS" location="Arlington, VA" />
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t border-white/[0.06]">
              {saved && (
                <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-sm text-emerald-400">
                  <CheckCircle className="w-4 h-4" /> Saved successfully
                </motion.div>
              )}
              <button onClick={handleSave}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white text-sm font-medium rounded-xl transition-all">
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AppShell>
  );
}

function SettingRow({ icon: Icon, title, description, action, active }: { icon: any; title: string; description: string; action: string; active?: boolean }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.1] transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-white/[0.06] flex items-center justify-center">
          <Icon className="w-5 h-5 text-white/50" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">{title}</p>
          <p className="text-xs text-white/40">{description}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {active && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
        <button className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">{action}</button>
      </div>
    </div>
  );
}

function ToggleRow({ label, description, defaultOn }: { label: string; description: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn ?? false);
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
      <div>
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="text-xs text-white/40 mt-0.5">{description}</p>
      </div>
      <button onClick={() => setOn(!on)}
        className={`w-11 h-6 rounded-full transition-colors relative ${on ? "bg-cyan-500" : "bg-white/10"}`}>
        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${on ? "left-6" : "left-1"}`} />
      </button>
    </div>
  );
}

function DeviceRow({ device, location, current }: { device: string; location: string; current?: boolean }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-white/[0.06] flex items-center justify-center">
          {device.includes("iPhone") ? <Smartphone className="w-5 h-5 text-white/50" /> : <Monitor className="w-5 h-5 text-white/50" />}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-white">{device}</p>
            {current && <span className="px-2 py-0.5 text-[10px] font-medium text-cyan-400 bg-cyan-500/10 rounded-full border border-cyan-500/20">Current</span>}
          </div>
          <p className="text-xs text-white/40">{location}</p>
        </div>
      </div>
      <button className="text-sm text-white/40 hover:text-red-400 transition-colors">Revoke</button>
    </div>
  );
}
