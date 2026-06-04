import React from "react";
import { Compass, Sparkles, CheckSquare, Layers, Code, HardDrive, Cpu, HelpCircle, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { GlassCard } from "./GlassCard";

interface PhaseSelectorProps {
  onSelectPhase: (phaseId: string) => void;
}

const PHASES_LIST = [
  { id: "phase-1", num: "01", title: "Discovery & Scope Control", icon: Comp => <Compass size={16} {...Comp} />, risk: "Scope creep risk control" },
  { id: "phase-2", num: "02", title: "Digital Brand System", icon: Comp => <Sparkles size={16} {...Comp} />, risk: "Creative status asset standard" },
  { id: "phase-3", num: "03", title: "Product Data Architecture", icon: Comp => <HardDrive size={16} {...Comp} />, risk: "Database structure mapping" },
  { id: "phase-4", num: "04", title: "Cinematic Website Prototype", icon: Comp => <Layers size={16} {...Comp} />, risk: "Interface look proof" },
  { id: "phase-5", num: "05", title: "Brand Website MVP", icon: Comp => <Code size={16} {...Comp} />, risk: "Public launch validation" },
  { id: "phase-6", num: "06", title: "B2B Portal MVP", icon: Comp => <Cpu size={16} {...Comp} />, risk: "Operational friction solver" },
  { id: "phase-7", num: "07", title: "Launch, Training & Growth", icon: Comp => <CheckSquare size={16} {...Comp} />, risk: "SLA handover & analytics sync" }
];

export function PhaseSelector({ onSelectPhase }: PhaseSelectorProps) {
  return (
    <section id="phase-selector" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950 relative border-b border-white/5 scroll-mt-12">
      {/* Visual background lines */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px] block mb-2">PROJECT MILESTONES</span>
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight">
            Choose the PXLART Build Phase
          </h3>
          <p className="text-zinc-400 font-sans text-sm sm:text-base mt-2 font-light">
            Every phase is connected to a specific business risk, design decision, and delivery milestone. Clicking on any card will deep-link and scroll you smoothly down to that active phase's detailed technical scope.
          </p>
        </div>

        {/* Phase Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {PHASES_LIST.map((phase, idx) => (
            <GlassCard
              id={`selector-chip-${phase.id}`}
              onClick={() => onSelectPhase(phase.id)}
              key={phase.id}
              className="flex flex-col justify-between h-[210px] bg-black/45 border border-white/5 p-5 relative cursor-pointer hover:border-white/20 transition-all rounded-lg"
              hoverDistortion={true}
            >
              {/* Dynamic Connecting Line Tracker Effect (progress visual) */}
              <div className="absolute top-4 right-4 text-zinc-600 font-mono text-[10px] font-bold group-hover:text-white transition-colors">
                {phase.icon({ className: "text-zinc-500 group-hover:text-white transition-colors" })}
              </div>

              <div>
                <span className="font-mono text-xl sm:text-2xl font-bold text-zinc-600 group-hover:text-white transition-colors block mb-1">
                  {phase.num}
                </span>
                <span className="font-mono text-[7px] text-zinc-500 uppercase tracking-wider block mb-3">
                  STREAK DE-RISK
                </span>
                <h4 className="font-display font-semibold text-xs sm:text-[13px] text-zinc-300 group-hover:text-white tracking-tight uppercase leading-tight">
                  {phase.title}
                </h4>
              </div>

              <div className="mt-4">
                <p className="font-mono text-[8px] text-zinc-500 uppercase tracking-tight leading-normal group-hover:text-zinc-400">
                  {phase.risk}
                </p>
                <div className="flex items-center gap-1 font-mono text-[9px] text-zinc-300 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Explore</span>
                  <ArrowRight size={10} />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Dynamic Interactive Progress Trail Line */}
        <div className="mt-12 flex justify-between items-center text-left py-4 px-6 border border-white/5 rounded-lg bg-black/30">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-ping" />
            <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest leading-none">
              ACTIVE PROGRESS TRACE PIPELINE
            </p>
          </div>
          <div className="flex-1 mx-6 h-[1px] bg-dashed bg-zinc-800" />
          <span className="font-mono text-[9px] text-zinc-400">
            Connected to #roadmap interactive timeline
          </span>
        </div>
      </div>
    </section>
  );
}
