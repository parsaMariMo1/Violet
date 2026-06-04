import React from "react";
import { Award } from "lucide-react";
import { WHY_PXLART_CAPABILITIES } from "../data";
import { GlassCard } from "./GlassCard";
import { PxlartText } from "./PxlartText";

export function WhyPXLART() {
  return (
    <section 
      id="why-pxlart" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative scroll-mt-24 border-b border-white/5 overflow-hidden"
    >
      <div className="absolute top-0 left-[25%] w-[450px] h-[450px] bg-zinc-800/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Core Slogan positioning row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Large Headline Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px] flex items-center gap-1">
              <PxlartText text="PXLART" className="text-[9px]" /> BRAND DNA
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.95] text-white">
              Why <PxlartText text="PXLART" className="text-3xl sm:text-5xl font-extrabold inline" />,<br />Why This Build
            </h3>
            <div className="text-zinc-300 font-sans text-base sm:text-lg lg:text-xl font-light leading-relaxed mt-4 max-w-2xl">
              <PxlartText text="PXLART" className="text-base sm:text-lg lg:text-xl inline-flex font-sans" /> <span className="text-zinc-400">Creative Studio is not approaching Violet as a simple website request. We are approaching it as a brand, product, content, and operations ecosystem. This is where design quality, product architecture, motion, frontend execution, and strategic clarity must work together.</span>
            </div>
          </div>

          {/* Right Strong Positioning statement sticker */}
          <div className="lg:col-span-5 pt-0 lg:pt-14">
            <div className="p-8 border border-white/15 rounded-xl bg-gradient-to-br from-zinc-900/30 to-black relative overflow-hidden liquid-glass">
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[3px] block mb-2">CREATIVE PROMISE</span>
              <p className="font-display text-md sm:text-lg font-bold text-white uppercase tracking-tight leading-normal">
                “<PxlartText text="PXLART" className="text-md sm:text-lg font-bold inline-flex" /> creates the screen experience that makes the brand feel bigger — and the system logic that keeps it scalable.”
              </p>
              <div className="absolute top-0 right-0 h-16 w-16 bg-radial opacity-10 pointer-events-none" />
            </div>
          </div>

        </div>

        {/* Capabilities grid list of cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_PXLART_CAPABILITIES.map((cap, idx) => (
            <div key={idx}>
              <GlassCard
                className="bg-zinc-950 border border-white/5 p-6 h-[190px] flex flex-col justify-between"
                hoverDistortion={true}
              >
                <div>
                  <span className="font-mono text-[8.5px] text-zinc-600 block mb-1">
                    0{idx + 1}
                  </span>
                  <h4 className="font-display font-display font-extrabold text-xs sm:text-[13.5px] text-white tracking-tight uppercase leading-snug">
                    {cap.title}
                  </h4>
                </div>

                <p className="font-sans text-[11.5px] text-zinc-400 mt-4 leading-normal font-light">
                   {cap.desc}
                </p>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* Design values footer audit details */}
        <div className="mt-12 text-center py-4 px-6 border border-white/5 rounded-lg bg-zinc-950/40 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Award size={12} className="text-zinc-500" />
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
              Awwwards-Grade Creative Vibe Design
            </span>
          </div>
          <span className="font-mono text-[9px] text-zinc-500 uppercase">
            ESTABLISHED IN 2026 WITH HIGH PRESTIGE
          </span>
        </div>

      </div>
    </section>
  );
}

