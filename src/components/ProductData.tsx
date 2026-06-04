import React, { useState } from "react";
import { Terminal, HardDrive, Info, Share2, CornerDownRight } from "lucide-react";
import { PRODUCT_CATALOG_FIELDS } from "../data";
import { GlassCard } from "./GlassCard";

export function ProductData() {
  const [selectedField, setSelectedField] = useState<string>("SKU / Model Number");

  const activeFieldSpec = PRODUCT_CATALOG_FIELDS.find((item) => item.field === selectedField) || PRODUCT_CATALOG_FIELDS[0];

  return (
    <section 
      id="product-data" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative scroll-mt-24 border-b border-white/5"
    >
      <div className="absolute top-0 left-[15%] w-[400px] h-[400px] bg-zinc-800/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Title module */}
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">PRODUCT TAXONOMY RULES</span>
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase mt-1 text-white">
            PXLART Organizes the Catalog
          </h3>
          <p className="font-sans text-sm text-zinc-400 font-light mt-1">
            1000+ models and 4000+ product images require a structured PIM-light mindset. Prior to designing frontend pages, Violet needs a normalized product database blueprint to prevent content chaos.
          </p>
        </div>

        {/* Interactive terminal and inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Terminal Field List */}
          <div className="col-span-1 lg:col-span-7 bg-zinc-950 border border-white/10 rounded-xl overflow-hidden shadow-2xl relative">
            
            {/* Terminal Header */}
            <div className="bg-zinc-900 px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal size={12} className="text-zinc-500" />
                <span className="font-mono text-[9.5px] text-zinc-400 tracking-wider">VIOLET_SCHEMA_CORE.YAML</span>
              </div>
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500/40" />
                <span className="w-2 h-2 rounded-full bg-yellow-500/40" />
                <span className="w-2 h-2 rounded-full bg-green-500/40" />
              </div>
            </div>

            {/* Terminal Body */}
            <div className="p-4 sm:p-6 font-mono text-[11px] text-zinc-400 space-y-4 max-h-[500px] overflow-y-auto">
              <div>
                <span className="text-zinc-500"># Schema blueprint initialized on 2026-06-03</span>
                <p className="text-zinc-500"># Tap on any field below to trigger validation reports:</p>
              </div>

              <div className="space-y-1">
                {PRODUCT_CATALOG_FIELDS.map((spec) => {
                  const isSelected = spec.field === selectedField;
                  return (
                    <button
                      key={spec.field}
                      onClick={() => setSelectedField(spec.field)}
                      className={`w-full text-left p-2 rounded flex items-center justify-between transition-all group cursor-pointer ${
                        isSelected
                          ? "bg-white text-black font-semibold"
                          : "hover:bg-white/5 text-zinc-400"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <CornerDownRight size={10} className={isSelected ? "text-black" : "text-zinc-700"} />
                        <span>{spec.field}</span>
                      </div>
                      <span className={`text-[8.5px] font-mono px-1.5 py-0.5 rounded ${
                        isSelected ? "bg-black/10 text-black border border-black/10" : "bg-white/2 text-zinc-500 border border-white/5"
                      }`}>
                        {spec.description.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right: Technical Field Inspector Panel */}
          <div className="col-span-1 lg:col-span-5 space-y-6">
            
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <HardDrive size={14} className="text-zinc-400" />
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold">
                Spec Detail Inspector
              </h4>
            </div>

            <GlassCard
              className="bg-zinc-900/40 p-8 border border-white/10 flex flex-col justify-between h-[360px]"
              hoverDistortion={false}
            >
              <div>
                <span className="font-mono text-[8.5px] text-zinc-500 uppercase tracking-[4px]">
                  ACTIVE SPEC PROPERTY
                </span>
                
                <h4 className="font-display font-extrabold text-lg sm:text-2xl text-white mt-4 uppercase tracking-tight leading-snug">
                  {activeFieldSpec.field}
                </h4>

                <div className="mt-6 border border-white/5 p-3 rounded bg-black/50">
                  <span className="font-mono text-[7px] text-zinc-500 block uppercase">
                    DATA DESCRIPTION TYPE:
                  </span>
                  <p className="font-sans text-xs text-zinc-300 mt-1 uppercase font-semibold">
                    {activeFieldSpec.description}
                  </p>
                </div>

                <div className="mt-4">
                  <span className="font-mono text-[7px] text-zinc-500 block uppercase">
                    OPERATIONAL IMPORTANCE:
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 mt-1 font-light leading-relaxed">
                    {activeFieldSpec.importance}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                <div className="flex items-center gap-1.5">
                  <Share2 size={10} />
                  <span>CATALOG SYNC LEVEL</span>
                </div>
                <span className="text-white uppercase font-bold">STRICT_LIMIT</span>
              </div>
            </GlassCard>

            <p className="font-mono text-[9px] text-zinc-600 block pl-2 border-l border-zinc-700">
              * Note: Fully normalising this architecture during Phase 03 completely avoids duplicate entry work, reducing visual launch errors near 100%.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

