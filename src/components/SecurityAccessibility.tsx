import React, { useState } from "react";
import { ShieldAlert, Accessibility, CheckCircle2, Lock, EyeOff } from "lucide-react";
import { SECURITY_ACCESSIBILITY } from "../data";
import { GlassCard } from "./GlassCard";

export function SecurityAccessibility() {
  const [completeCheckedIds, setCompleteCheckedIds] = useState<string[]>(
    SECURITY_ACCESSIBILITY.slice(0, 3).map((item) => item.id) // initialize a few as checked for aesthetic realism
  );

  const toggleCheck = (id: string) => {
    if (completeCheckedIds.includes(id)) {
      setCompleteCheckedIds(completeCheckedIds.filter((cid) => cid !== id));
    } else {
      setCompleteCheckedIds([...completeCheckedIds, id]);
    }
  };

  return (
    <section id="security-accessibility" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950 relative scroll-mt-24 border-b border-white/5">
      <div className="absolute top-0 right-[15%] w-[400px] h-[400px] bg-zinc-800/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Title details */}
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">STABILITY &amp; TRUST STANDARD</span>
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase mt-1">
            PXLART Makes It Trustworthy
          </h3>
          <p className="font-sans text-sm text-zinc-400 font-light mt-1">
            Premium digital products must feel visually grand but operate with absolute security, high reliability, and accessibility parameters for all users.
          </p>
        </div>

        {/* Security checklist grid UI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Security Control Board with interactively clickable metrics */}
          <div className="lg:col-span-8 bg-black/50 border border-white/5 rounded-xl p-6 sm:p-8 relative">
            
            <div className="absolute top-4 left-4 flex items-center gap-1.5 font-mono text-[8px] text-zinc-500">
              <Lock size={10} />
              <span>SECURITY &amp; SYSTEM HEALTH CONTROL</span>
            </div>

            <div className="absolute top-4 right-4 font-mono text-[8px] text-zinc-400">
              VETTED ATTRS: {completeCheckedIds.length} / {SECURITY_ACCESSIBILITY.length} APPROVED
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {SECURITY_ACCESSIBILITY.map((item) => {
                const isChecked = completeCheckedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all duration-300 relative select-none ${
                      isChecked
                        ? "bg-zinc-900/60 border-zinc-700/50"
                        : "bg-black/40 border-white/2 hover:border-white/5"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        className={`w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors cursor-pointer ${
                          isChecked ? "bg-white border-transparent text-black" : "border-white/20 bg-transparent text-transparent"
                        }`}
                        aria-label={`Toggle check for ${item.title}`}
                      >
                        <CheckCircle2 size={12} className="stroke-[2.5]" />
                      </button>
                      <div>
                        <h4 className={`font-display font-medium text-xs sm:text-[13px] uppercase tracking-tight ${
                          isChecked ? "text-white" : "text-zinc-405"
                        }`}>
                          {item.title}
                        </h4>
                        <p className="font-sans text-[11px] text-zinc-500 mt-1 font-light leading-normal">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Column: Narrative Card info */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="flex items-center gap-2 mb-2 border-b border-white/10 pb-2">
              <Accessibility size={14} className="text-zinc-400" />
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold">
                Standards Verification
              </h4>
            </div>

            <GlassCard
              className="bg-zinc-900/40 p-8 border border-white/10 flex flex-col justify-between h-[280px] text-left"
              hoverDistortion={false}
            >
              <div>
                <span className="font-mono text-[8.5px] text-zinc-500 uppercase tracking-[4px]">
                  UX AUDIT CRITERIA
                </span>
                
                <h4 className="font-display font-extrabold text-lg sm:text-xl text-white mt-4 uppercase tracking-tight">
                  AAA Accessible Core
                </h4>
                
                <p className="font-sans text-xs sm:text-sm text-zinc-400 mt-3 font-light leading-relaxed">
                  We verify keyboard loops, native focus states, and skip-link targets to make sure high-value B2B partners can carry out volume wholesale purchase tasks with keyboard shortcuts smoothly.
                </p>
              </div>

              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                <span>CONFORMS TO WCAG 2.2</span>
                <span>AAA ACCESSIBLE</span>
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
