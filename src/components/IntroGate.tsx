import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Play, Sparkles } from "lucide-react";

interface IntroGateProps {
  onStart: () => void;
}

export function IntroGate({ onStart }: IntroGateProps) {
  const [isExiting, setIsExiting] = useState(false);

  const handleStart = () => {
    setIsExiting(true);
    // Give time for transition animation before actual state unmounts
    setTimeout(() => {
      onStart();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          id="intro-gate"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.08,
            filter: "blur(20px)",
            y: -50,
            transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-[100] bg-black flex flex-col justify-between p-6 sm:p-12 overflow-hidden select-none"
        >
          {/* Viewport Frame */}
          <div className="absolute inset-4 border border-white/5 pointer-events-none z-30" />
          
          {/* Futuristic corner crosshairs */}
          <div className="absolute top-6 left-6 font-mono text-[9px] text-zinc-600 pointer-events-none z-30">PXL_SYS_v2.6</div>
          <div className="absolute top-6 right-6 font-mono text-[9px] text-zinc-600 pointer-events-none z-30">SYS_SECURE_MODE</div>
          <div className="absolute bottom-6 left-6 font-mono text-[9px] text-zinc-600 pointer-events-none z-30 font-bold">© PXLART STUDIO 2026</div>
          <div className="absolute bottom-6 right-6 font-mono text-[9px] text-zinc-600 pointer-events-none z-30">VIOLET // INTRO</div>

          <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/90 to-black z-10" />
          
          {/* Animated Ambient Smoke/Blur Particles */}
          <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-zinc-800/10 rounded-full blur-[140px] pointer-events-none z-15 rotate-45 animate-pulse" />
          <div className="absolute bottom-[20%] right-[20%] w-[600px] h-[600px] bg-zinc-900/15 rounded-full blur-[160px] pointer-events-none z-15 animate-pulse" />

          {/* Film Grain Texture Overlay */}
          <div className="noise-overlay opacity-[0.035] z-15" />

          {/* Top Logo Container */}
          <div className="relative z-20 flex justify-center mt-6">
            <motion.img 
              initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              src="https://pxlart.ir/wp-content/uploads/2024/02/LOGO_white.png" 
              alt="PXLART Logo" 
              className="h-7 sm:h-9 object-contain opacity-90 hover:opacity-100 transition-opacity"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Center Title, Subtitle, Context & Button */}
          <div className="relative z-20 flex flex-col items-center text-center my-auto max-w-4xl mx-auto px-4">
            {/* Top Tagline */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/2 border border-white/10 rounded-full mb-6 font-mono text-[9px] uppercase tracking-[4px] text-zinc-400"
            >
              <Compass size={11} className="text-zinc-500 animate-spin" style={{ animationDuration: "14s" }} />
              <span>STABILITY &amp; HIGH-ESTHETS PRESTIGE</span>
            </motion.div>

            {/* Giant Title */}
            <div className="overflow-hidden mb-4 py-2">
              <motion.h2
                initial={{ y: "100%", opacity: 0, filter: "blur(10px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                className="font-display text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter uppercase text-white leading-none selection:bg-white/20 select-none"
              >
                PXLART <span className="text-zinc-500">×</span> VIOLET
              </motion.h2>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="font-sans text-sm sm:text-lg md:text-xl text-zinc-400 font-light tracking-wide max-w-xl mb-3"
            >
              Digital Ecosystem Case Study
            </motion.p>

            {/* Context prepared for line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="font-mono text-[10px] sm:text-xs text-zinc-500 uppercase tracking-[3px] mb-12"
            >
              Prepared for Parham Norouzi and the Violet team
            </motion.p>

            {/* Start Button - Real Liquid Glass style */}
            <motion.button
              onClick={handleStart}
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 1 }}
              whileHover={{ 
                scale: 1.05, 
                borderColor: "rgba(255, 255, 255, 0.3)",
                boxShadow: "0 15px 40px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)"
              }}
              whileTap={{ scale: 0.98 }}
              className="px-12 py-5 rounded-lg border border-white/10 text-white font-mono text-xs uppercase tracking-[5px] relative overflow-hidden transition-all duration-300 shadow-[0_10px_35px_-5px_rgba(0,0,0,1)] bg-zinc-900/40 backdrop-blur-xl group cursor-pointer"
            >
              {/* Gloss highlight edge lines */}
              <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-750 font-bold" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              {/* Sliding shine reflection */}
              <div className="absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 translate-x-0 group-hover:translate-x-[400%] transition-transform duration-1000 ease-in-out pointer-events-none" />
              
              <span className="flex items-center gap-1.5">
                <Play size={10} className="fill-white shrink-0 mt-[-2px] tracking-[5px]" />
                START EXPLORATION
              </span>
            </motion.button>
          </div>

          {/* Bottom stats row */}
          <div className="relative z-20 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] sm:text-[10px] font-mono text-zinc-500 uppercase tracking-widest max-w-7xl w-full mx-auto xs:mt-4">
            <div className="flex items-center gap-1.5">
              <Sparkles size={11} className="text-zinc-600" />
              <span>EXECUTIVE STUDY PRES // VIOLET DIGITAL COVP</span>
            </div>
            <span>STRICTLY CONFIDENTIAL FOR PARHAM NOROUZI</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
