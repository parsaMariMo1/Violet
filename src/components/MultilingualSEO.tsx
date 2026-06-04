import React, { useState } from "react";
import { Languages, ArrowLeftRight, Check } from "lucide-react";
import { MULTILINGUAL_SEO_BLOCKS } from "../data";
import { GlassCard } from "./GlassCard";

export function MultilingualSEO() {
  const [activeLangId, setActiveLangId] = useState<string>("EN");

  const activeLangBlock = MULTILINGUAL_SEO_BLOCKS.find((b) => b.lang === activeLangId) || MULTILINGUAL_SEO_BLOCKS[0];

  return (
    <section 
      id="multilingual-seo" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative scroll-mt-24 border-b border-white/5"
    >
      <div className="absolute bottom-[10%] left-[5%] w-[350px] h-[350px] bg-zinc-800/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Title module */}
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">INTERNATIONALIZATION INTEGRITY</span>
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase mt-1 text-white">
            PXLART Scales the Market
          </h3>
          <p className="font-sans text-sm text-zinc-400 font-light mt-1">
            English, Russian, and Arabic must be designed as native, premium experiences—not as secondary translations pasted onto pages after launch.
          </p>
        </div>

        {/* Dynamic Language Switcher layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Language Selection Panels */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="flex items-center gap-2 mb-2 border-b border-white/5 pb-2">
              <Languages size={14} className="text-zinc-500" />
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold">
                Parallel Localization Structures
              </h4>
            </div>

            <div className="space-y-3">
              {MULTILINGUAL_SEO_BLOCKS.map((block) => (
                <button
                   key={block.lang}
                   onClick={() => setActiveLangId(block.lang)}
                   className={`w-full text-left p-4 rounded-xl border transition-all duration-300 relative overflow-hidden cursor-pointer ${
                     activeLangId === block.lang
                       ? "bg-white/5 border-white/30 pl-6"
                       : "bg-zinc-900/40 border-white/5 hover:border-white/15"
                   }`}
                >
                  <div className="flex justify-between items-center gap-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-zinc-400">
                        /{block.slug.replace("/", "")}
                      </span>
                      <h4 className="font-display font-bold text-xs uppercase tracking-tight text-white">
                        {block.title}
                      </h4>
                    </div>
                    {activeLangId === block.lang && (
                      <Check size={14} className="text-white shrink-0" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* List checklist items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6 pt-4 border-t border-white/5 text-[11px] text-zinc-400">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                <span>Alternate index mapping structure (hreflang ready)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                <span>Localized descriptive schema meta assets</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                <span>Mirror layout support for right-to-left languages</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                <span>Dedicated custom localization database fields</span>
              </div>
            </div>

          </div>

          {/* Right: Selected Language Mirror Layout Preview */}
          <div className="lg:col-span-5 h-[360px]">
            <GlassCard
              className="bg-zinc-900/40 border border-white/10 p-8 h-full flex flex-col justify-between text-left"
              hoverDistortion={false}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] uppercase tracking-[3px] text-zinc-500 font-bold">
                    PREVIEW LOCALIZATION UNIT
                  </span>
                  <span className="font-mono text-[9.5px] text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded font-bold">
                    {activeLangBlock.lang} ISO_G3
                  </span>
                </div>

                <div className="border-b border-white/5 pb-2">
                  <h4 className="font-display font-extrabold text-lg text-white uppercase tracking-tight">
                    {activeLangBlock.title}
                  </h4>
                </div>

                {/* Mirrored layout box based on RTL/LTR textDirection */}
                <div
                  className="p-4 rounded-lg bg-black/60 border border-white/5 text-[12px] leading-relaxed transition-all min-h-[120px] flex items-center"
                  style={{ direction: activeLangBlock.textDirection as "rtl" | "ltr" }}
                >
                  <p className={`font-sans text-zinc-300 ${activeLangBlock.textDirection === "rtl" ? "text-right" : "text-left"}`}>
                    {activeLangBlock.text}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[9px] text-zinc-500 font-mono">
                <div className="flex items-center gap-1.5">
                  <ArrowLeftRight size={10} />
                  <span>DIRECTION FORMAT:</span>
                </div>
                <span className="text-white uppercase font-bold">{activeLangBlock.textDirection}</span>
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
