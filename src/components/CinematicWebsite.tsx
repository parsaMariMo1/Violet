import React, { useState } from "react";
import { motion } from "motion/react";
import { ChevronRight, ChevronLeft, Eye, Move, Maximize2, Shield } from "lucide-react";
import { VISUAL_DIRECTIONS } from "../data";
import { GlassCard } from "./GlassCard";
import { WatchWireframe } from "./WatchWireframe";
import { PxlartText } from "./PxlartText";

export function CinematicWebsite() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? VISUAL_DIRECTIONS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === VISUAL_DIRECTIONS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section 
      id="cinematic-website" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950 relative scroll-mt-24 border-b border-white/5 overflow-hidden"
    >
      {/* Decorative technical line rails */}
      <div className="absolute top-[15%] inset-x-0 h-[100px] border-t border-b border-white/2 bg-black/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Header information panel */}
        <div className="max-w-3xl mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">VISUAL NARRATIVE &amp; MOTION</span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase mt-1 tracking-tight leading-none text-white">
              <PxlartText text="PXLART" className="text-2xl sm:text-4xl font-extrabold" /> Directs the Screen
            </h3>
            <p className="text-zinc-400 font-sans text-sm sm:text-base mt-2 font-light leading-relaxed max-w-2xl">
              The public Violet website should be a brand-grade cinematic experience — not a standard catalog. We use dramatic product scale, scroll momentum, and bespoke editorial grids to make Violet feel international and visually powerful.
            </p>
          </div>
          <div className="flex md:justify-end gap-2 shrink-0">
            <button
               onClick={prevSlide}
               className="w-10 h-10 rounded border border-white/10 hover:border-white/30 flex items-center justify-center transition-all bg-black cursor-pointer text-white"
               aria-label="Previous core design standard slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button
               onClick={nextSlide}
               className="w-10 h-10 rounded border border-white/10 hover:border-white/30 flex items-center justify-center transition-all bg-black cursor-pointer text-white"
               aria-label="Next core design standard slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Primary Interactive Presentation Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-black/50 border border-white/5 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          
          <div className="absolute top-4 left-4 flex items-center gap-1.5 font-mono text-[8px] text-zinc-500">
            <Maximize2 size={10} />
            <span>CINEMATIC PRESENTATION CONTROLLER</span>
          </div>

          <div className="absolute top-4 right-4 font-mono text-[8.5px] text-zinc-400">
            SLIDE INDEX: 0{activeIndex + 1} / 0{VISUAL_DIRECTIONS.length}
          </div>

          {/* Left Side: Editorial Principle Text Specs */}
          <div className="lg:col-span-5 flex flex-col justify-between h-[340px] py-4 text-left">
            <div>
              <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-[3px] border border-white/10 px-2 py-0.5 rounded bg-white/2">
                PRINCIPLE SPECIFICATION
              </span>
              <h4 className="font-display font-extrabold text-xl sm:text-3xl text-white uppercase tracking-tight mt-4 leading-tight">
                {VISUAL_DIRECTIONS[activeIndex].title}
              </h4>
              <p className="font-sans text-sm text-zinc-300 mt-4 leading-relaxed font-light">
                {VISUAL_DIRECTIONS[activeIndex].description}
              </p>
            </div>

            <div className="border-t border-white/5 pt-4">
              <span className="font-mono text-[7px] text-zinc-500 block uppercase">
                VITE SYSTEM SHADER VARIABLE:
              </span>
              <span className="font-mono text-[10px] text-white mt-1 uppercase font-bold block tracking-wider">
                __{VISUAL_DIRECTIONS[activeIndex].visualLabel}
              </span>
            </div>
          </div>

          {/* Right Side: Interactive Visual Simulation Frame */}
          <div className="lg:col-span-7 bg-zinc-950 border border-white/10 rounded-xl relative aspect-video flex items-center justify-center overflow-hidden p-6">
            
            {/* Visual simulation content depending on active index */}
            {activeIndex === 0 && (
              <div className="w-full h-full flex items-center justify-center relative">
                {/* Extreme Zoom Watch Dial */}
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <WatchWireframe className="w-[180%] md:w-[150%] opacity-25 scale-125" variant="skeleton" glow={false} />
                  <div className="absolute font-display font-black text-white text-[15px] sm:text-[22px] tracking-[5px] uppercase border border-white/15 px-6 py-3 bg-black/60 backdrop-blur-md">
                    MACRO DETAILED SHOT
                  </div>
                </div>
              </div>
            )}

            {activeIndex === 1 && (
              <div className="w-full h-full flex flex-col justify-center items-center text-left max-w-sm font-mono text-[9px] space-y-2">
                <div className="flex items-center gap-2 border-b border-white/5 pb-2 w-full justify-between">
                  <span>MOTION SPEED VALUE</span>
                  <span className="text-white">60 FPS FLUID</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-white"
                    animate={{ width: ["20%", "95%", "40%", "85%"] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  />
                </div>
                <p className="text-[8px] text-zinc-500 uppercase text-center mt-2">
                  PARALLAX SPEED LINKED TO USER SCROLL SPEED
                </p>
              </div>
            )}

            {activeIndex === 2 && (
              <div className="w-full h-full flex items-center justify-center relative">
                {/* Visualizing liquid glass card */}
                <div className="relative w-72 p-6 rounded-xl border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl space-y-3">
                  <span className="font-mono text-[7px] text-zinc-400">COEFFICIENT: BLUR(45PX)</span>
                  <div className="h-2 w-2/3 bg-white/10 rounded" />
                  <div className="h-2 w-1/2 bg-white/5 rounded" />
                  <div className="h-6 w-full bg-white/10 border border-white/10 rounded" />
                </div>
              </div>
            )}

            {activeIndex === 3 && (
              <div className="w-full h-full flex flex-col justify-between p-4 text-left">
                <span className="font-mono text-[8px] text-zinc-500">SECTION COMPOSITION TYPE</span>
                <div className="space-y-2">
                  <h5 className="font-display font-medium text-white text-[15px] uppercase">
                    The Heritage of Vanguard Models
                  </h5>
                  <p className="font-sans text-xs text-zinc-400 max-w-sm font-light">
                    Beautiful oversized title pairing coupled with sparse paragraphs and elegant side notes detailing physical atelier assembly stages.
                  </p>
                </div>
                <span className="font-mono text-[8px] text-zinc-500 text-right">CHAPTER 02 / COLLECTION INDEX</span>
              </div>
            )}

            {activeIndex === 4 && (
              <div className="w-full h-full flex items-center justify-center relative">
                {/* Chrono watch moving skeleton panel */}
                <div className="w-1/2 text-center text-zinc-500 font-mono text-[10px] uppercase tracking-widest space-y-4">
                  <WatchWireframe className="w-40 mx-auto" variant="chrono" />
                  <p>SCROLL DOWN TO SPLIT CHASSIS</p>
                </div>
              </div>
            )}

            {activeIndex === 5 && (
              <div className="w-full h-full bg-black flex flex-col justify-center items-center text-center p-6 space-y-2">
                <div className="h-20 w-20 border border-white/10 rounded-full flex items-center justify-center animate-pulse">
                  <div className="h-10 w-10 bg-white/5 rounded-full" />
                </div>
                <span className="font-mono text-[9px] text-emerald-500">CONTRAST COMPLIANCE PASS: AAA</span>
                <span className="font-mono text-[8px] text-zinc-400">CORE CONTRAST RATE: 21:1</span>
              </div>
            )}

            {activeIndex === 6 && (
              <div className="w-full h-full flex flex-col justify-center items-center font-mono text-center text-[10px] space-y-3">
                <span className="font-display text-2xl font-bold uppercase tracking-tight text-white">SPACE GROTESK</span>
                <span className="text-zinc-500">PAIRED WITH</span>
                <span className="font-mono text-xs font-medium tracking-widest text-zinc-400 underline">JETBRAINS MONO</span>
              </div>
            )}

            {activeIndex === 7 && (
              <div className="w-full h-full flex items-center justify-center relative">
                <div className="grid grid-cols-3 gap-2 w-full max-w-sm font-mono text-[8px] text-zinc-500">
                  <div className="border border-white/10 p-2 text-center bg-white/2 rounded">CAMP_SPRING_26</div>
                  <div className="border border-white/20 p-2 text-center bg-white/5 text-white rounded">VANG_BLACKOUT</div>
                  <div className="border border-white/10 p-2 text-center bg-white/2 rounded">CORE_GLOBAL</div>
                </div>
              </div>
            )}

            {/* Simulated frame coordinates */}
            <span className="absolute bottom-2 left-2 font-mono text-[7px] text-zinc-600">FPS_MODE: CALC_OK</span>
            <span className="absolute bottom-2 right-2 font-mono text-[7px] text-zinc-600">RENDER_LAYERS: GPU_T3</span>
          </div>

        </div>

        {/* Technical performance constraint bar */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-4 px-6 border border-white/5 rounded-lg bg-black/40">
          <div className="flex items-center gap-2">
            <Shield size={12} className="text-zinc-400" />
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <PxlartText text="PXLART" className="text-[9px]" /> PERFORMANCE RULE:
            </span>
            <span className="font-mono text-[8.5px] text-zinc-500 uppercase">
              Cinematic does not mean slow
            </span>
          </div>
          <p className="font-sans text-[11.5px] text-zinc-400 font-light text-left leading-normal max-w-xl">
            Every visual layer, including horizontal scroll timelines and backdrop-filters, must be built with strict performance budgets—limiting resource load sizes and keeping operations running smoothly at 60 FPS on mobile.
          </p>
        </div>

      </div>
    </section>
  );
}

