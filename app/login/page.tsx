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
      toast("Authentication successful. Welcome to E-Sutraधार.", "success");
      setIsLoggedIn(true);
    } catch (err) {
      setIsLoading(false);
      toast("Authentication failed. Check credentials.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center">
      <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-background" />
        <div className="grid-lines absolute inset-0 opacity-70" />
      </div>

      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          <motion.div key="login" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }} className="w-full max-w-[420px] mx-4">
            <motion.div className="flex items-center justify-center gap-3 mb-10"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-gold flex items-center justify-center">
                <Shield className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground tracking-tight">E-Sutraधार</h1>
                <p className="text-[10px] text-muted-foreground/80 uppercase tracking-[0.2em]">सुरक्षित कार्यस्थल · Digital Document Coordinator</p>
              </div>
            </motion.div>

            <motion.div className="bg-card/[0.03] backdrop-blur-2xl border border-border rounded-2xl p-8 shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.5 }}>
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-foreground mb-1">Welcome back</h2>
                <p className="text-sm text-muted-foreground">Sign in to your secure workspace</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="relative">
                  <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/70" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya.sharma@meity.gov.in"
                      className="w-full bg-card/[0.05] border border-border rounded-xl py-3 pl-10 pr-4 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all duration-200 text-sm" required />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/70" />
                    <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full bg-card/[0.05] border border-border rounded-xl py-3 pl-10 pr-10 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all duration-200 text-sm" required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/70 hover:text-muted-foreground transition-colors">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button type="button" className="text-xs text-accent/80 hover:text-accent transition-colors">Forgot password?</button>
                </div>

                <motion.button type="submit" disabled={isLoading}
                  className="w-full bg-gradient-to-r from-accent to-gold hover:from-accent hover:to-gold text-accent-foreground font-medium py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-accent/20"
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  {isLoading ? (
                    <motion.div className="w-5 h-5 border-2 border-foreground/20 border-t-white rounded-full"
                      animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
                  ) : (
                    <>Sign In <ArrowRight className="w-4 h-4" /></>
                  )}
                </motion.button>
              </form>

              <div className="mt-6 pt-6 border-t border-border flex items-center justify-center gap-2">
                <Shield className="w-3 h-3 text-success/60" />
                <span className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">Government of India · Digital India</span>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
            <motion.div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4"
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }}>
              <Shield className="w-8 h-8 text-success" />
            </motion.div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">Authentication Successful</h2>
            <p className="text-muted-foreground mb-6">Redirecting to your dashboard...</p>
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-accent hover:text-accent transition-colors">
              Go to Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
