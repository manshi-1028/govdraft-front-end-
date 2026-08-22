"use client";

import React from "react";

export function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base dark background */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Animated aurora layers using CSS */}
      <div className="absolute inset-0">
        {/* Purple aurora */}
        <div 
          className="absolute w-[800px] h-[600px] rounded-full opacity-20 blur-[120px]"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)",
            top: "-10%",
            left: "-5%",
            animation: "aurora-purple 20s ease-in-out infinite alternate"
          }}
        />

        {/* Cyan aurora */}
        <div 
          className="absolute w-[700px] h-[500px] rounded-full opacity-15 blur-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.20) 0%, transparent 70%)",
            top: "5%",
            right: "-10%",
            animation: "aurora-cyan 18s ease-in-out infinite alternate"
          }}
        />

        {/* Rose aurora */}
        <div 
          className="absolute w-[900px] h-[550px] rounded-full opacity-12 blur-[130px]"
          style={{
            background: "radial-gradient(circle, rgba(244,63,94,0.18) 0%, transparent 70%)",
            bottom: "-15%",
            left: "20%",
            animation: "aurora-rose 22s ease-in-out infinite alternate"
          }}
        />
      </div>

      {/* Subtle grain/noise overlay for texture */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px"
        }}
      />
    </div>
  );
}
