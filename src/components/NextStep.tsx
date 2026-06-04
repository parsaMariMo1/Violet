import React from "react";
import { Coffee, ArrowRight, CornerDownRight, Layers } from "lucide-react";
import { PxlartText } from "./PxlartText";

interface NextStepProps {
  onReviewRoadmap: () => void;
  onStartDiscoverySprint: () => void;
}

export function NextStep({ onReviewRoadmap, onStartDiscoverySprint }: NextStepProps) {
  return (
    <section 
      id="next-step" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative scroll-mt-24 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,transparent_55%,#000000_95%)] pointer-events-none" />

      {/* Grid Pattern overlays */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Core Conversion Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border border-white/10 rounded-2xl bg-zinc-950/70 p-6 sm:p-12 relative overflow-hidden liquid-glass-heavy">
          
          <div className="absolute top-4 left-4 flex items-center gap-1.5 font-mono text-[8px] text-zinc-500">
            <span>CASE SPRINT CALL TO ACTION</span>
          </div>

          <div className="absolute top-4 right-4 font-mono text-[8.5px] text-zinc-400 flex items-center gap-1">
            © <PxlartText text="PXLART" className="text-[8.5px]" /> 2026
          </div>

          {/* Left Description column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">
              RECOMMENDED INITIATIVE
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.95] text-white">
              <PxlartText text="PXLART" className="text-3xl sm:text-5xl font-extrabold" /> Starts <br />
              with Discovery
            </h3>
            <p className="text-zinc-350 font-sans text-sm sm:text-base mt-2 font-light leading-relaxed max-w-xl">
              The recommended next step is a focused Discovery Sprint. Before final pricing and full-scale production, <PxlartText text="PXLART" className="text-sm" /> will audit the existing watch catalogs, construct actual sample Figma wireframe layouts, map custom Arab translation RTL systems, and solidify our performance budgets.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-2">
              <button
                onClick={onStartDiscoverySprint}
                className="px-6 py-3.5 bg-white text-black font-semibold font-mono text-xs uppercase tracking-widest rounded hover:bg-zinc-200 transition-all cursor-pointer flex items-center gap-2 group"
              >
                Start the Discovery Sprint
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={onReviewRoadmap}
                className="px-6 py-3.5 bg-black text-white hover:text-black hover:bg-white border border-white/15 font-semibold font-mono text-xs uppercase tracking-widest rounded transition-all cursor-pointer flex items-center gap-2 group"
              >
                Review the Roadmap Again
                <Layers size={13} />
              </button>
            </div>
          </div>

          {/* Right Summary checklist columns */}
          <div className="lg:col-span-5 bg-black/60 border border-white/5 p-6 rounded-xl space-y-4 font-mono text-xs text-zinc-400 text-left">
            <div className="flex items-center gap-2 pb-2 border-b border-white/10 text-zinc-300">
              <Coffee size={13} className="text-zinc-400 animate-bounce" />
              <span className="font-bold uppercase tracking-wider">Discovery Phase Inputs:</span>
            </div>

            <div className="space-y-3 font-light text-[11px] sm:text-xs">
              <div className="flex items-start gap-2">
                <CornerDownRight size={11} className="text-zinc-500 shrink-0 mt-0.5" />
                <p>1-on-1 workshops to map operational wholesale workflows.</p>
              </div>
              <div className="flex items-start gap-2">
                <CornerDownRight size={11} className="text-zinc-500 shrink-0 mt-0.5" />
                <p>Establishing detailed PIM watch catalog fields and taxonomy lists.</p>
              </div>
              <div className="flex items-start gap-2">
                <CornerDownRight size={11} className="text-zinc-500 shrink-0 mt-0.5" />
                <p>Visual presentation direction &amp; motion curve speed confirmations.</p>
              </div>
              <div className="flex items-start gap-2">
                <CornerDownRight size={11} className="text-zinc-500 shrink-0 mt-0.5" />
                <p>Mitigating critical launch latency, scale creep, &amp; Cyrillic translation gaps.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Master Case Study footer metadata */}
        <footer className="mt-24 border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 font-mono text-[9px] text-zinc-500 tracking-wider">
          <div className="flex flex-col gap-2">
            <h4 className="font-display font-black text-xs text-zinc-350 uppercase tracking-widest flex items-center gap-1">
              <PxlartText text="PXLART" className="text-xs font-black" /> CREATIVE STUDIO
            </h4>
            <p className="font-light">Premium Digital Case Presentations &amp; System Choreography</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-left">
            <div>
              <span className="text-zinc-600 block mb-0.5 uppercase">CLIENT PRESENTED</span>
              <p className="text-zinc-400 font-bold uppercase">Parham Norouzi</p>
            </div>
            <div>
              <span className="text-zinc-600 block mb-0.5 uppercase">ECOSYSTEM SCOPE</span>
              <p className="text-zinc-400 font-bold uppercase">Violet Brand &amp; B2B</p>
            </div>
            <div>
              <span className="text-zinc-600 block mb-0.5 uppercase">PRESENTATION</span>
              <p className="text-zinc-400 font-bold uppercase">Violet Ecosystem</p>
            </div>
            <div>
              <span className="text-zinc-600 block mb-0.5 uppercase">CALENDAR INDEX</span>
              <p className="text-zinc-400 font-bold uppercase">Presentation 2026</p>
            </div>
          </div>
        </footer>

        {/* Final tiny credit line */}
        <div className="mt-8 text-center sm:text-left text-[9px] text-zinc-600 font-mono flex items-center gap-1 flex-wrap">
          © 2026 <PxlartText text="PXLART" className="text-[9px]" /> - Prepared with absolute operational pride for the Violet team. All Rights Reserved.
        </div>

      </div>
    </section>
  );
}
