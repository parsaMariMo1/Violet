import React, { useState } from "react";
import { AlertTriangle, ArrowRight, ShieldCheck, Database, Layout } from "lucide-react";
import { PROBLEM_RISKS } from "../data";
import { GlassCard } from "./GlassCard";

export function ProblemSection() {
  const [activeHoverId, setActiveHoverId] = useState<number | null>(null);

  return (
    <section 
      id="problem" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950 relative scroll-mt-24 border-b border-white/5"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#000000_90%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Header Title */}
        <div className="mb-16">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">STATUS DIAGNOSTIC</span>
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase mt-2 text-white">
            PXLART Diagnoses the Gap
          </h3>
          <p className="font-sans text-sm text-zinc-400 font-light mt-1 max-w-2xl">
            Identifying technical risks and barriers preventing Violet from achieving international brand prestige.
          </p>
        </div>

        {/* Diagonal Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Current System Risks */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
              <AlertTriangle size={14} className="text-zinc-500" />
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold">
                Identified Architecture Risks
              </h4>
            </div>

            <div className="space-y-3">
              {PROBLEM_RISKS.map((risk, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setActiveHoverId(index)}
                  onMouseLeave={() => setActiveHoverId(null)}
                  className={`p-4 border rounded-lg transition-all duration-300 relative ${
                    activeHoverId === index
                      ? "bg-white/3 border-white/20 pl-6"
                      : "bg-black/20 border-white/5"
                  }`}
                >
                  {/* Subtle index pointer label */}
                  <span className="font-mono text-[8px] text-zinc-500 absolute top-4 left-3 select-none">
                    0{index + 1}
                  </span>
                  
                  <div className="pl-6 flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 mt-1.5 shrink-0" />
                    <p className="font-sans text-xs sm:text-sm text-zinc-300 leading-normal">
                      {risk}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Strategic Opportunity Container */}
          <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-28">
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
              <ShieldCheck size={14} className="text-white" />
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-300 font-bold">
                The Strategic Solitary Core
              </h4>
            </div>

            <GlassCard
              className="bg-zinc-900/40 border border-white/10 p-8 flex flex-col gap-6"
              hoverDistortion={false}
            >
              <span className="font-mono text-[8.5px] text-zinc-500 uppercase tracking-[4px]">
                THE PXLART ADVOCACY
              </span>
              <h4 className="font-display font-black text-xl sm:text-2xl text-white uppercase leading-snug">
                One Shared Product Core Powering Two High-Performance Channels
              </h4>
              <p className="font-sans text-sm text-zinc-300 leading-relaxed font-light">
                “By unifying product taxonomy, high-fidelity media, currency matrices, and certified users into one integrated digital core, Violet can project a supreme brand status and establish an ultra-efficient automated wholesale order channel synchronously.”
              </p>

              {/* Dynamic visual representation box */}
              <div className="p-4 rounded border border-white/5 bg-black/60 font-mono text-[10px] space-y-3">
                <p className="text-zinc-500 border-b border-white/5 pb-2">DATA TRANSMISSION PATHS:</p>
                
                <div className="flex items-center justify-between text-zinc-400 gap-2">
                  <div className="flex items-center gap-1.5">
                    <Database size={11} />
                    <span>Violet Admin Core</span>
                  </div>
                  <ArrowRight size={10} className="text-zinc-500 animate-[pulse_1.5s_infinite]" />
                  <div className="flex items-center gap-1.5 text-white">
                    <Layout size={11} />
                    <span>Public Cinematic Brand Front</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-zinc-400 gap-2">
                  <div className="flex items-center gap-1.5">
                    <Database size={11} />
                    <span>Violet Admin Core</span>
                  </div>
                  <ArrowRight size={10} className="text-zinc-500 animate-[pulse_1.5s_infinite]" />
                  <div className="flex items-center gap-1.5 text-zinc-300">
                    <Database size={11} />
                    <span>Dealer B2B Ordering Portal</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                <span>REDUNDANCY SCORE: 0.0%</span>
                <span>SYNC LATENCY: &lt; 150MS</span>
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}

