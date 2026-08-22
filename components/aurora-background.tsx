"use client";

import React from "react";

export function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base dark background */}
      <div className="absolute inset-0 bg-[#030712]" />
      
      {/* Animated aurora layers */}
      <div className="absolute inset-0">
        {/* Purple aurora */}
        <div 
          className="absolute w-[700px] h-[500px] rounded-full blur-[60px] opacity-50"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.6) 0%, rgba(124,58,237,0.3) 40%, transparent 70%)",
            top: "-5%",
            left: "-5%",
            animation: "aurora-purple 15s ease-in-out infinite alternate"
          }}
        />
        
        {/* Cyan aurora */}
        <div 
          className="absolute w-[600px] h-[450px] rounded-full blur-[50px] opacity-40"
          style={{
            background: "radial-gradient(circle, rgba(34,211,238,0.5) 0%, rgba(6,182,212,0.25) 40%, transparent 70%)",
            top: "5%",
            right: "-10%",
            animation: "aurora-cyan 17s ease-in-out infinite alternate"
          }}
        />
        
        {/* Rose aurora */}
        <div 
          className="absolute w-[800px] h-[500px] rounded-full blur-[70px] opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(251,113,133,0.45) 0%, rgba(244,63,94,0.2) 40%, transparent 70%)",
            bottom: "-10%",
            left: "20%",
            animation: "aurora-rose 20s ease-in-out infinite alternate"
          }}
        />
      </div>
    </div>
  );
}
