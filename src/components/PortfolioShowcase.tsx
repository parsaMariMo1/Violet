import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Minimize2, Info } from "lucide-react";
import { PxlartText } from "./PxlartText";

const PORTFOLIO_IMAGES = [
  { url: "https://pxlart.ir/wp-content/uploads/2024/02/zefMockup2.webp", title: "ZEF Digital Hub", category: "Core Identity & Web3" },
  { url: "https://pxlart.ir/wp-content/uploads/2024/02/pksnew-scaled-1-scaled.webp", title: "PKS Global Systems", category: "High-Volume B2B Platform" },
  { url: "https://pxlart.ir/wp-content/uploads/2024/12/GSN-copy2-scaled.jpg", title: "GSN Network Platform", category: "Centralized Sync Data System" },
  { url: "https://pxlart.ir/wp-content/uploads/2024/12/3-scaled.webp", title: "Chrono Precision", category: "Visual Luxury Assets" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/01/7e0c41161510859-1.jpg", title: "Minimalist Geometry", category: "Creative Campaign" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/01/shootify_Logo-01.png", title: "SHOOTIFY Branding", category: "Global Identity Design" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/11.webp", title: "Spatial Graphics v4", category: "Interactive 3D Layer" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/14.webp", title: "Vanguard Timepiece", category: "Figma Typography System" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/p20.webp", title: "Studio Render Asset", category: "3D Motion Design" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/08/PXLART_Studio_TM-01-scaled.jpg", title: "PXLART Studio Hub", category: "Interactive Workspace" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/x10.webp", title: "Fine Art Craft Core", category: "Premium Editorial CMS" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/1.webp", title: "Golden Dial Closeup", category: "Macro Jewelry Photography" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/p24.webp", title: "Titanium Chassis", category: "Engineering Mockup" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/x3.webp", title: "FOWNIX Interface", category: "B2B Wholesaler Screen" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/x2.webp", title: "Oster Band Sync", category: "E-Commerce System" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/aghanim_website-scaled.webp", title: "AGHANIM Ecosystem", category: "International Portal" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/05/6a.webp", title: "Cyrillic Sync Framework", category: "Localization Setup" },
  { url: "https://pxlart.ir/wp-content/uploads/2025/04/pxlart_website-scaled.webp", title: "PXLART Creative Flagship", category: "Portfolio Web3 Portal" },
  { url: "https://pxlart.ir/wp-content/uploads/2024/12/BK2.jpg", title: "Monochrome Grid Atlas", category: "Brand Framework" },
  { url: "https://pxlart.ir/wp-content/uploads/2024/12/iPhone-15-Pro-Mockup-copy-scaled.jpg", title: "Mobile Dealer Viewport", category: "iOS Wholesale App" }
];

const PRESTIGE_PILLS = ["FOWNIX", "ZEF", "GSN", "PKS", "SHOOTIFY", "AGHANIM", "PXLART Studio"];

export function PortfolioShowcase() {
  const [selectedPhoto, setSelectedPhoto] = useState<typeof PORTFOLIO_IMAGES[0] | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Divide into two lanes for beautiful layout flow
  const lane1 = PORTFOLIO_IMAGES.slice(0, 10);
  const lane2 = PORTFOLIO_IMAGES.slice(10);

  return (
    <section 
      id="portfolio" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative scroll-mt-24 border-b border-white/5 overflow-hidden"
    >
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-zinc-800/10 rounded-full blur-[160px] pointer-events-none z-0 rotate-12" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Title Details Stagger Reveal */}
        <div className="mb-14 max-w-4xl">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">GLOBAL SYSTEM PROOF</span>
          <h3 className="font-display text-2xl sm:text-5xl font-extrabold uppercase mt-1 tracking-tight leading-[0.95] text-white">
            <PxlartText text="PXLART" className="text-2xl sm:text-5xl font-extrabold" /> Global Signal
          </h3>
          <p className="font-mono text-[11px] text-zinc-400 mt-2 uppercase tracking-widest font-semibold">
            Selected international and brand-facing works
          </p>

          <p className="font-sans text-sm sm:text-base text-zinc-400 font-light mt-4 leading-relaxed max-w-3xl">
            Before Violet becomes a stronger international digital presence, it needs a partner familiar with brand systems, premium presentation, visual discipline, and scalable digital execution. <PxlartText text="PXLART" className="text-sm" /> has worked across international-facing visual and digital projects including FOWNIX, ZEF, GSN, PKS and more.
          </p>

          {/* Premium display brand tag pills */}
          <div className="flex flex-wrap gap-2 mt-6">
            {PRESTIGE_PILLS.map((pill, idx) => {
              const isPxlart = pill.includes("PXLART");
              return (
                <span 
                  key={idx}
                  className="font-mono text-[9px] tracking-widest uppercase py-1.5 px-3 rounded-full border border-white/5 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300 flex items-center gap-1"
                >
                  {isPxlart ? (
                    <>
                      <PxlartText text="PXLART" className="text-[9px]" /> <span>Studio</span>
                    </>
                  ) : (
                    pill
                  )}
                </span>
              );
            })}
          </div>
        </div>

        {/* Cinematic Dual Lane Infinite Marquee */}
        <div className="relative w-full overflow-hidden py-4 select-none z-10 group/marquee">
          
          {/* Transparent gradient side masks for seamless blending */}
          <div className="absolute left-0 inset-y-0 w-24 sm:w-48 bg-gradient-to-r from-black via-black/80 to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 inset-y-0 w-24 sm:w-48 bg-gradient-to-l from-black via-black/80 to-transparent z-20 pointer-events-none" />

          {/* Lane 1: Sliding Left */}
          <div className="flex w-[200%] gap-4 mb-4 overflow-hidden">
            <motion.div 
              animate={shouldReduceMotion ? {} : { x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
              className="flex gap-4 shrink-0 w-max"
            >
              {[...lane1, ...lane1].map((img, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSelectedPhoto(img)}
                  className="w-[200px] sm:w-[320px] h-[150px] sm:h-[220px] rounded-lg border border-white/5 bg-zinc-950 overflow-hidden relative group/card cursor-pointer shrink-0 transition-all duration-500 hover:border-white/20"
                >
                  <img 
                    src={img.url} 
                    alt={img.title}
                    className="w-full h-full object-cover transition-all duration-700 ease-out grayscale group-hover/card:grayscale-0 group-hover/card:scale-105 pointer-events-none filter brightness-[0.75] group-hover/card:brightness-100" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  {/* Subtle info text slider */}
                  <div className="absolute bottom-3 left-3 right-3 text-left transform translate-y-2 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-500 ease-out pointer-events-none">
                    <span className="font-mono text-[8px] text-zinc-400 uppercase tracking-widest">{img.category}</span>
                    <h5 className="font-display text-[11px] font-bold text-white uppercase tracking-tight truncate">{img.title}</h5>
                  </div>
                  
                  {/* Glass corner highlight on hover */}
                  <div className="absolute inset-0 bg-radial from-white/3 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Lane 2: Sliding Right */}
          <div className="flex w-[200%] gap-4 overflow-hidden">
            <motion.div 
              animate={shouldReduceMotion ? {} : { x: ["-50%", "0%"] }}
              transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
              className="flex gap-4 shrink-0 w-max"
            >
              {[...lane2, ...lane2].map((img, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSelectedPhoto(img)}
                  className="w-[200px] sm:w-[320px] h-[150px] sm:h-[220px] rounded-lg border border-white/5 bg-zinc-950 overflow-hidden relative group/card cursor-pointer shrink-0 transition-all duration-500 hover:border-white/20"
                >
                  <img 
                    src={img.url} 
                    alt={img.title}
                    className="w-full h-full object-cover transition-all duration-700 ease-out grayscale group-hover/card:grayscale-0 group-hover/card:scale-105 pointer-events-none filter brightness-[0.75] group-hover/card:brightness-100" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  {/* Subtle info text slider */}
                  <div className="absolute bottom-3 left-3 right-3 text-left transform translate-y-2 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-500 ease-out pointer-events-none">
                    <span className="font-mono text-[8px] text-zinc-400 uppercase tracking-widest">{img.category}</span>
                    <h5 className="font-display text-[11px] font-bold text-white uppercase tracking-tight truncate">{img.title}</h5>
                  </div>

                  {/* Glass corner highlight on hover */}
                  <div className="absolute inset-0 bg-radial from-white/3 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              ))}
            </motion.div>
          </div>

        </div>

        {/* Aesthetic design values footer audits */}
        <div className="mt-14 p-5 rounded-lg border border-white/5 bg-zinc-950/40 relative z-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[9.5px] font-mono text-zinc-500 uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <Info size={12} className="text-zinc-600 font-bold" />
            <span>INTERNATIONALLY VERIFIED BY PRESTIGE BRANDS</span>
          </div>
          <span>TOTAL COMPATIBLE METRICS DEPLOYED // EST. 2026</span>
        </div>

      </div>

      {/* Lightbox Modal display for high fidelity image inspections */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl transition-all duration-500"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative w-full max-w-4xl border border-white/10 rounded-2xl bg-zinc-950 overflow-hidden liquid-glass-heavy" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-video w-full h-full relative">
              <img 
                src={selectedPhoto.url} 
                alt={selectedPhoto.title}
                className="w-full h-full object-contain filter max-h-[80vh] brightness-[0.95]" 
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/15 bg-black/60 hover:bg-white hover:text-black transition-all cursor-pointer flex items-center justify-center text-white"
                aria-label="Close Lightbox"
              >
                <Minimize2 size={16} />
              </button>
            </div>
            <div className="p-6 bg-zinc-950/80 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">{selectedPhoto.category}</span>
                <h4 className="font-display font-black text-lg text-white uppercase mt-0.5">{selectedPhoto.title}</h4>
              </div>
              <span className="font-mono text-[9px] text-zinc-500 tracking-widest border border-white/5 px-2.5 py-1 uppercase rounded bg-zinc-900/60">
                PXLART PRODUCTION PROOF
              </span>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

