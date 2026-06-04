import React, { useEffect, useRef } from "react";
import { Check, ClipboardList, Milestone, CalendarRange, Goal } from "lucide-react";
import { ROADMAP_PHASES } from "../data";
import { GlassCard } from "./GlassCard";

interface RoadmapProps {
  activePhaseId: string;
  onPhaseChange: (phaseId: string) => void;
}

export function Roadmap({ activePhaseId, onPhaseChange }: RoadmapProps) {
  // We can automatically scroll an active phase into view if triggered outwardly
  const phaseRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    // If we have an outwardly requested phase, highlight it
    if (activePhaseId && phaseRefs.current[activePhaseId]) {
      // Do not auto scroll here since the parent onSelectPhase handles parent window scrolling.
    }
  }, [activePhaseId]);

  return (
    <section id="roadmap" className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative scroll-mt-24 border-b border-white/5">
      <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-zinc-800/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Title Block */}
        <div className="mb-16 max-w-2xl">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">IMPLEMENTATION BLUEPRINT</span>
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase mt-1">
            PXLART Builds in Phases
          </h3>
          <p className="font-sans text-sm text-zinc-400 font-light mt-1">
            We operate through a series of delivery gates. Each sprint completes a validated set of objectives, ensuring budget-control, visual precision, and operational safety.
          </p>
        </div>

        {/* Master Roadmap Stack Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Dense sticky milestones list tracking active state */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-2">
            <div className="flex items-center gap-1.5 font-mono text-[9.5px] text-zinc-500 uppercase tracking-widest pb-3 border-b border-white/5 mb-4">
              <Milestone size={11} />
              <span>DELIVERY SPRINT GATES</span>
            </div>

            <div className="space-y-1.5">
              {ROADMAP_PHASES.map((phase) => {
                const isActive = activePhaseId === phase.id;
                return (
                  <button
                    key={phase.id}
                    onClick={() => onPhaseChange(phase.id)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between text-xs font-mono uppercase tracking-wider ${
                      isActive
                        ? "bg-white text-black font-semibold border-transparent"
                        : "bg-zinc-950 border-white/5 text-zinc-400 hover:bg-zinc-900/50 hover:text-white"
                    }`}
                  >
                    <span>PHASE {phase.numberLabel} — {phase.title.split(" ")[0]}</span>
                    <span className={`text-[8.5px] ${isActive ? "text-neutral-600" : "text-zinc-600"}`}>
                      {isActive ? "ACTIVE" : "REVIEW"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="p-4 border border-white/5 rounded-lg bg-zinc-950 mt-6 text-xs text-zinc-400">
              <span className="font-mono text-zinc-200 block uppercase font-bold mb-1">STAKEHOLDER GATE:</span>
              Before proceeding to subsequent phases, deliverables must be audited, signed, and locked.
            </div>
          </div>

          {/* Right Column: Detailed deliverables list for active phase */}
          <div className="lg:col-span-8 space-y-6">
            
            {ROADMAP_PHASES.map((phase) => {
              const isSelected = activePhaseId === phase.id;
              
              // Only render details if it matches the active/selected phase
              return (
                <div
                  key={phase.id}
                  ref={(el) => { phaseRefs.current[phase.id] = el; }}
                  className={`transition-all duration-500 ${
                    isSelected ? "opacity-100 scale-100 block" : "hidden opacity-10 pointer-events-none"
                  }`}
                >
                  <GlassCard
                    className="bg-zinc-900/30 border border-white/10 p-8 flex flex-col gap-6"
                    hoverDistortion={false}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-white/5">
                      <div>
                        <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">
                          PHASE GATE SPECIFICATION
                        </span>
                        <h4 className="font-display font-black text-2xl text-white mt-1 uppercase">
                          PHASE {phase.numberLabel}: {phase.title}
                        </h4>
                        <p className="font-mono text-[10.5px] text-zinc-400 mt-1 uppercase font-semibold">
                          {phase.subtitle}
                        </p>
                      </div>
                      <span className="font-mono text-[36px] font-black text-zinc-800 leading-none select-none">
                        {phase.numberLabel}
                      </span>
                    </div>

                    {/* Phase Goal section */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Goal size={14} className="text-zinc-500 font-bold" />
                        <h5 className="font-mono text-[10px] text-zinc-400 font-semibold uppercase tracking-widest">
                          Sprint Core Objective
                        </h5>
                      </div>
                      <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
                        {phase.goal}
                      </p>
                    </div>

                    {/* Deliverables Checklist list */}
                    <div className="space-y-4 mt-2">
                      <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                        <ClipboardList size={14} className="text-zinc-500 font-bold" />
                        <h5 className="font-mono text-[10px] text-zinc-400 font-semibold uppercase tracking-widest">
                          Contractual Deliverables Included
                        </h5>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {phase.deliverables.map((item, index) => (
                          <div
                            key={index}
                            className="p-3.5 rounded border border-white/5 bg-black/50 hover:bg-black/80 transition-all duration-300 flex items-start gap-3.5 group"
                          >
                            <div className="w-5 h-5 rounded-full border border-white/10 flex items-center justify-center bg-zinc-900 group-hover:bg-white group-hover:text-black transition-colors shrink-0 mt-0.5">
                              <Check size={11} className="stroke-[2.5]" />
                            </div>
                            <span className="font-sans text-[12px] sm:text-[13px] text-zinc-300 font-light leading-snug">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-white/5 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[10px] text-zinc-500 font-mono">
                      <div className="flex items-center gap-1.5">
                        <CalendarRange size={11} className="text-zinc-500 animate-pulse" />
                        <span>ESTIMATED PHASE DURATION: 14 BUSINESS DAYS</span>
                      </div>
                      <span>RELEASE STATUS: VETTED FOR DEPLOY</span>
                    </div>
                  </GlassCard>
                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}
