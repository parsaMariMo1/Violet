import React from "react";
import { ArrowDown, Flame, Compass, Eye, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";
import { WatchWireframe } from "./WatchWireframe";
import { PxlartText } from "./PxlartText";

interface HeroProps {
  onExploreClick: () => void;
  onPhasesClick: () => void;
}

export function Hero({ onExploreClick, onPhasesClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="min-h-screen relative flex flex-col justify-between pt-24 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black"
    >
      {/* Cinematic Dynamic Ambient Smoke & Radial Glow Backdrops */}
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-zinc-800/10 rounded-full blur-[140px] pointer-events-none ambient-glow-1" />
      <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-zinc-700/5 rounded-full blur-[180px] pointer-events-none ambient-glow-2" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Hero Visual Stage Frame & Large Typography */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto relative z-10">
        
        {/* Left Editorial Text Blocks */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 border border-white/10 px-3 py-1 bg-white/2 rounded-full w-fit"
          >
            <ShieldAlert size={12} className="text-zinc-400" />
            <span className="font-mono text-[9px] uppercase tracking-[3px] text-zinc-400">
              Exclusive Client Executive Pitch
            </span>
          </motion.div>

          {/* Epic Scalable Headings */}
          <div className="space-y-2">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-mono text-[10px] text-zinc-500 uppercase tracking-[8px] flex items-center gap-2"
            >
              <PxlartText text="PXLART" className="tracking-[8px] text-[10px]" /> <span className="text-zinc-550">CREATIVE PRESENTATION</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="font-display font-extrabold text-[44px] sm:text-[64px] lg:text-[76px] uppercase leading-[0.9] tracking-tighter"
            >
              <PxlartText text="PXLART" className="text-[44px] sm:text-[64px] lg:text-[76px] block sm:inline" /> <br className="hidden sm:inline" />
              PRESENTS <span className="text-zinc-500 text-glow">VIOLET</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-zinc-300 font-sans text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl font-light"
          >
            A unified digital ecosystem for a cinematic brand website and an operational B2B engine. Created to drive global prestige and streamline wholesale order flows.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="border-l-[2px] border-zinc-700 pl-4 py-1"
          >
            <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
              Primary Presentation Content:
            </p>
            <div className="font-sans text-xs text-zinc-400 mt-1 flex items-center flex-wrap gap-1">
              Prepared by <PxlartText text="PXLART" className="text-xs" /> Creative Studio for Parham Norouzi and the Violet team.
            </div>
          </motion.div>

          {/* Interactive Magnetic CTA Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 mt-4"
          >
            <button
              onClick={onExploreClick}
              className="px-6 py-3.5 bg-white text-black font-semibold font-mono text-xs uppercase tracking-widest rounded hover:bg-zinc-200 transition-all cursor-pointer flex items-center gap-2 group relative overflow-hidden"
            >
              Explore the Case Study
              <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={onPhasesClick}
              className="px-6 py-3.5 bg-black text-white hover:text-black hover:bg-white border border-white/20 font-semibold font-mono text-xs uppercase tracking-widest rounded transition-all cursor-pointer flex items-center gap-2 group"
            >
              Jump to Project Phases
              <span className="text-[9px] text-zinc-500 group-hover:text-black">01-07</span>
            </button>
          </motion.div>
        </div>

        {/* Right Product Showcase Chassis Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center relative"
        >
          {/* Main Visual Frame Container */}
          <div className="relative w-full max-w-[400px] border border-white/10 rounded-2xl bg-gradient-to-br from-zinc-900/40 to-black p-4 liquid-glass">
            
            {/* Visual Glass Edge accents */}
            <div className="absolute top-2 left-2 right-2 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            {/* Embedded Interactive Watch Blueprint */}
            <div className="aspect-square w-full rounded-xl bg-black/60 border border-white/5 flex items-center justify-center p-2 relative group overflow-hidden">
              <WatchWireframe className="w-full h-full" variant="skeleton" glow />
              
              {/* Blur-to-sharp highlight layer */}
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-left pointer-events-none">
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">VISUAL CONCEPT PROOF</span>
                <h4 className="font-display font-medium text-white text-sm uppercase tracking-wider mt-1">
                  HOROLOGICAL WIREFRAME L-4
                </h4>
                <p className="font-sans text-[10px] text-zinc-400 mt-1">
                  Click 'Explore' to dissect technical data, PIM models, and the localized B2B ordering infrastructure.
                </p>
              </div>
            </div>

            {/* Micro Technical Info Grid */}
            <div className="grid grid-cols-2 gap-2 mt-3 text-left">
              <div className="border border-white/5 rounded p-2.5 bg-black/40">
                <p className="font-mono text-[8px] text-zinc-400 uppercase tracking-wider">SYSTEM SCOPE</p>
                <p className="font-display text-sm font-semibold mt-1">1000+ Models</p>
                <span className="font-mono text-[7px] text-zinc-500 block mt-0.5">Unified Core Catalog</span>
              </div>
              <div className="border border-white/5 rounded p-2.5 bg-black/40">
                <p className="font-mono text-[8px] text-zinc-400 uppercase tracking-wider">MEDIA LAYER</p>
                <p className="font-display text-sm font-semibold mt-1">4000+ Images</p>
                <span className="font-mono text-[7px] text-zinc-500 block mt-0.5">Direct SKU ID Link</span>
              </div>
              <div className="border border-white/5 rounded p-2.5 bg-black/40">
                <p className="font-mono text-[8px] text-zinc-400 uppercase tracking-wider">LANGUAGES</p>
                <p className="font-display text-xs font-semibold mt-1.5 uppercase">EN / RU / AR</p>
                <span className="font-mono text-[7px] text-zinc-500 block mt-0.5">RTL Arabic Mirroring</span>
              </div>
              <div className="border border-white/5 rounded p-2.5 bg-black/40">
                <p className="font-mono text-[8px] text-zinc-400 uppercase tracking-wider">INTERFACE TYPE</p>
                <p className="font-display text-xs font-semibold mt-1.5 uppercase">BRAND CORE + B2B</p>
                <span className="font-mono text-[7px] text-zinc-500 block mt-0.5">Synced Portal APIs</span>
              </div>
            </div>

            {/* Corner Decorative Screw Accents */}
            <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white/30" />
            <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-white/30" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-white/30" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white/30" />
          </div>
        </motion.div>
      </div>

      {/* Technical Footer Section Information Bar */}
      <div className="max-w-7xl mx-auto w-full border-t border-white/5 pt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-left relative z-10">
        <div>
          <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider">CLIENT AGENCY</span>
          <p className="font-display text-xxs font-medium uppercase text-zinc-300 flex items-center gap-1">
            <PxlartText text="PXLART" className="text-xxs font-medium font-sans" /> <span className="text-zinc-400">Creative Studio</span>
          </p>
        </div>
        <div>
          <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider">PROPOSED CLIENT</span>
          <p className="font-display text-xxs font-medium uppercase text-zinc-300">Parham Norouzi &amp; Violet</p>
        </div>
        <div>
          <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider">PROJECT LEVEL</span>
          <p className="font-display text-xxs font-medium uppercase text-zinc-300">Awwwards-Grade Architecture</p>
        </div>
        <div className="flex items-center md:justify-end gap-1 font-mono text-[9px] text-zinc-500">
          <Compass size={10} className="animate-spin text-zinc-400" />
          <span>SCROLL DOWN TO INITIATE CASE</span>
        </div>
      </div>
    </section>
  );
}
