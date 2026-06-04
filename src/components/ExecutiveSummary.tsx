import React from "react";
import { Layers, Database, Monitor } from "lucide-react";
import { GlassCard } from "./GlassCard";

export function ExecutiveSummary() {
  const stats = [
    { value: "1000+ Models", desc: "Dynamic Watch Collections", label: "Horology Catalog Complexity", icon: <Layers size={16} className="text-zinc-400" /> },
    { value: "4000+ Frames", desc: "Product media rendering sets", label: "Media Assets Governed", icon: <Database size={16} className="text-zinc-400" /> },
    { value: "One Unified Core", desc: "No duplicated catalog sheets", label: "Operational Architecture Slogan", icon: <Monitor size={16} className="text-zinc-400" /> }
  ];

  return (
    <section 
      id="executive-summary" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative scroll-mt-24 border-b border-white/5"
    >
      <div className="absolute top-0 right-[25%] w-[300px] h-[300px] bg-zinc-800/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Core Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Large Headline Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">
              EXECUTIVE BRIEFING STATEMENT
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.95] text-white">
              PXLART Frames <br />
              the Opportunity
            </h3>
            <p className="text-zinc-350 font-sans text-base sm:text-lg lg:text-xl font-light leading-relaxed mt-4 max-w-2xl">
              Violet does not need a simple website. Violet needs a scalable digital ecosystem: one shared product and content core powering two different experiences — a cinematic public brand website and a practical B2B wholesale portal.
            </p>
            <div className="h-[1px] w-24 bg-zinc-700 my-2" />
            <p className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest">
              Unified Core. Modular Experiences. Cinematic Frontend. Operational Backend.
            </p>
          </div>

          {/* Right Metrics Cards Column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <GlassCard
                  className="bg-zinc-900/30 border border-white/5 p-6 flex items-start gap-4"
                  hoverDistortion={false}
                >
                  <div className="w-10 h-10 border border-white/10 rounded flex items-center justify-center bg-black/50">
                    {stat.icon}
                  </div>
                  <div>
                    <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-[2px]">
                      {stat.label}
                    </span>
                    <h4 className="font-display font-extrabold text-xl sm:text-2xl text-white mt-1 uppercase">
                      {stat.value}
                    </h4>
                    <p className="font-sans text-xs text-zinc-400 mt-1">
                      {stat.desc}
                    </p>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>

        </div>

        {/* Ambient block info */}
        <div className="border border-white/5 px-6 py-4 rounded-lg bg-zinc-950/40 mt-16 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] text-zinc-500 uppercase">SYSTEM DIAGRAM FOCUS:</span>
            <span className="text-zinc-300 font-bold uppercase">Multi-Tenant Brand Synchronization</span>
          </div>
          <p className="text-zinc-400 font-light max-w-lg text-left leading-normal">
            By avoiding system fragmentation, Violet staff saves approximately 40 hours per month in copy revisions, asset link updates, and proforma calculation sheets.
          </p>
        </div>

      </div>
    </section>
  );
}

