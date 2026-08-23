"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast-provider"

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoggedIn) return;
    const timer = setTimeout(() => router.push("/dashboard"), 1200);
    return () => clearTimeout(timer);
  }, [isLoggedIn, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      // Store session
      localStorage.setItem("govdraft_token", data.token);
      localStorage.setItem("govdraft_user", JSON.stringify(data.user));

      setIsLoading(false);
      toast("Authentication successful. Welcome to E-sutradhar.", "success");
      setIsLoggedIn(true);
    } catch (err) {
      setIsLoading(false);
      toast("Authentication failed. Check credentials.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] relative overflow-hidden flex items-center justify-center">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[#030712]" />
        <div className="absolute inset-0">
          <div className="absolute w-[700px] h-[500px] rounded-full blur-[80px] opacity-40"
            style={{ background: "radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)", top: "10%", left: "20%", animation: "aurora-purple 15s ease-in-out infinite alternate" }} />
          <div className="absolute w-[600px] h-[450px] rounded-full blur-[70px] opacity-30"
            style={{ background: "radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)", top: "40%", right: "10%", animation: "aurora-cyan 17s ease-in-out infinite alternate" }} />
          <div className="absolute w-[800px] h-[500px] rounded-full blur-[90px] opacity-25"
            style={{ background: "radial-gradient(circle, rgba(251,113,133,0.35) 0%, transparent 70%)", bottom: "10%", left: "30%", animation: "aurora-rose 20s ease-in-out infinite alternate" }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          <motion.div key="login" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }} className="w-full max-w-[420px] mx-4">
            <motion.div className="flex items-center justify-center gap-3 mb-10"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-tight">E-sutradhar</h1>
                <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">सुरक्षित कार्यस्थल · Digital Document Coordinator</p>
              </div>
            </motion.div>

            <motion.div className="bg-white/[0.03] backdrop-blur-2xl border border-white/[0.08] rounded-2xl p-8 shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.5 }}>
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-white mb-1">Welcome back</h2>
                <p className="text-sm text-white/50">Sign in to your secure workspace</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="relative">
                  <label className="block text-xs font-medium text-white/60 uppercase tracking-wider mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya.sharma@meity.gov.in"
                      className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all duration-200 text-sm" required />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-xs font-medium text-white/60 uppercase tracking-wider mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full bg-white/[0.05] border border-white/[0.1] rounded-xl py-3 pl-10 pr-10 text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all duration-200 text-sm" required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button type="button" className="text-xs text-cyan-400/80 hover:text-cyan-400 transition-colors">Forgot password?</button>
                </div>

                <motion.button type="submit" disabled={isLoading}
                  className="w-full bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20"
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  {isLoading ? (
                    <motion.div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
                  ) : (
                    <>Sign In <ArrowRight className="w-4 h-4" /></>
                  )}
                </motion.button>
              </form>

              <div className="mt-6 pt-6 border-t border-white/[0.06] flex items-center justify-center gap-2">
                <Shield className="w-3 h-3 text-emerald-400/60" />
                <span className="text-[10px] text-white/30 uppercase tracking-wider">Government of India · Digital India</span>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
            <motion.div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4"
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }}>
              <Shield className="w-8 h-8 text-emerald-400" />
            </motion.div>
            <h2 className="text-2xl font-semibold text-white mb-2">Authentication Successful</h2>
            <p className="text-white/50 mb-6">Redirecting to your dashboard...</p>
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
              Go to Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
