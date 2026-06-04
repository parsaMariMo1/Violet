import React from "react";
import { ShieldCheck, Flame, Scale } from "lucide-react";
import { RISKS_AND_CONTROLS } from "../data";

export function Risks() {
  return (
    <section id="risks" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950 relative scroll-mt-24 border-b border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,transparent_60%,#000000_95%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Title module */}
        <div className="mb-16">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">ACCRIED LIABILITY &amp; SECURITY</span>
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase mt-1">
            PXLART De-Risks the Build
          </h3>
          <p className="font-sans text-sm text-zinc-400 font-light mt-1 max-w-2xl">
            Our strategic and operational mitigation protocol to maintain calendar deadlines and absolute UI consistency.
          </p>
        </div>

        {/* Risk / Control Matrix Block */}
        <div className="bg-black/50 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
          
          <div className="bg-zinc-900 px-6 py-4 border-b border-white/10 hidden md:grid grid-cols-12 gap-4 font-mono text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
            <div className="col-span-5 flex items-center gap-1.5">
              <Flame size={12} className="text-zinc-500" />
              <span>Identified build threat</span>
            </div>
            <div className="col-span-7 flex items-center gap-1.5">
              <ShieldCheck size={12} className="text-zinc-500" />
              <span>PXLART Architectural Safeguard Mitigation</span>
            </div>
          </div>

          <div className="divide-y divide-white/5">
            {RISKS_AND_CONTROLS.map((item, idx) => (
              <div
                key={item.id}
                className="p-6 md:grid md:grid-cols-12 md:gap-6 items-center hover:bg-white/2 transition-colors relative"
              >
                {/* Mobile labels */}
                <div className="col-span-5 pr-4 pb-3 md:pb-0">
                  <div className="flex items-center gap-2 font-mono text-[9px] text-zinc-600 mb-1">
                    <span>SECURITY CRIT 0{idx + 1}</span>
                  </div>
                  <h4 className="font-display text-xs sm:text-[13px] font-extrabold text-white uppercase tracking-tight">
                    {item.risk}
                  </h4>
                </div>

                <div className="col-span-1 border-t border-dashed border-white/5 my-2 md:hidden" />

                <div className="col-span-7 pl-0 md:pl-4 md:border-l md:border-white/5">
                  <div className="md:hidden font-mono text-[8px] text-zinc-500 uppercase mb-1">
                    Operational Control:
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
                    {item.control}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom scale credential label */}
        <div className="mt-8 flex justify-end">
          <div className="inline-flex items-center gap-2 font-mono text-[9px] text-zinc-500">
            <Scale size={11} className="text-zinc-600" />
            <span>LIABILITY FACTOR: 0.00 | COMPLETE MITIGATION CONTROL IN EFFECT</span>
          </div>
        </div>

      </div>
    </section>
  );
}
