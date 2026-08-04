// @flow strict
"use client";

import React from "react";

export default function BackgroundMesh() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none select-none">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-bg-overlay opacity-60" />

      {/* Top Left Teal Ambient Light */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#16f2b3]/15 rounded-full blur-[120px] animate-pulse-glow" />

      {/* Top Right Violet Ambient Light */}
      <div className="absolute top-10 -right-40 w-[30rem] h-[30rem] bg-violet-600/15 rounded-full blur-[140px] animate-pulse-glow" style={{ animationDelay: "2s" }} />

      {/* Middle Center Floating Gradient Mesh Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-pink-500/10 rounded-full blur-[160px] animate-float-mesh" />

      {/* Bottom Left Deep Purple Light */}
      <div className="absolute -bottom-40 -left-20 w-[32rem] h-[32rem] bg-indigo-600/15 rounded-full blur-[130px] animate-pulse-glow" style={{ animationDelay: "4s" }} />

      {/* Subtle Radial Vignette Fade */}
      <div className="absolute inset-0 bg-radial-vignette opacity-70" />
    </div>
  );
}
