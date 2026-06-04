import React, { useState } from "react";
import { Workflow, UserCheck, ShieldCheck, CheckSquare } from "lucide-react";
import { B2B_PORTAL_FLOW } from "../data";
import { GlassCard } from "./GlassCard";

const FEATURES_LIST = [
  "Secure login & internal dealer vetting gates",
  "Role-based access partitioning on the server layer",
  "Tiered wholesale price visibility (based on volume)",
  "MOQ (Minimum Order Quantity) checks & cart warnings",
  "Real-time stock or availability status notifications",
  "Request cart with custom buying sheet imports",
  "Auto-generated PDF proforma invoices with bank details",
  "Historical order status tracking timelines",
  "Operational Admin cockpit for internal Violet teams",
  "Excel / CSV inventory data table downloads"
];

export function B2BPortal() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section 
      id="b2b-portal" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950 relative scroll-mt-24 border-b border-white/5"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,transparent_50%,#000000_90%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Title Block */}
        <div className="mb-16">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">WHOLESALE OPERATIONAL SUITE</span>
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase mt-1 text-white">
            PXLART Operationalizes Wholesale
          </h3>
          <p className="font-sans text-sm text-zinc-400 font-light mt-1 max-w-2xl">
            The B2B portal connects directly to the same unified product core but follows a distinct UX philosophy: absolute speed, clear specs, dense information tables, and maximum sales velocity.
          </p>
        </div>

        {/* Stepper Pipeline Flow */}
        <div className="mb-16 bg-black/45 border border-white/5 rounded-2xl p-6 sm:p-8 relative">
          
          <div className="absolute top-4 left-4 flex items-center gap-1.5 font-mono text-[8px] text-zinc-500">
            <Workflow size={10} />
            <span>TRANSACTION STEP PIPELINE</span>
          </div>

          <div className="absolute top-4 right-4 font-mono text-[8px] text-zinc-500">
            ACTIVE LEVEL: STEP 0{activeStep + 1}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-4 mt-8">
            {B2B_PORTAL_FLOW.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`p-4 border rounded-lg transition-all duration-300 cursor-pointer text-left relative ${
                    isActive
                      ? "bg-white text-black border-transparent shadow-xl"
                      : "bg-zinc-900/40 border-white/5 text-zinc-400 hover:border-white/20"
                  }`}
                >
                  <span className={`font-mono text-xs font-bold ${isActive ? "text-black/60" : "text-zinc-650"}`}>
                    {item.step}
                  </span>
                  <h4 className="font-display font-bold text-[11px] sm:text-[12px] uppercase tracking-tight mt-1 leading-tight select-none">
                    {item.name}
                  </h4>
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-black absolute bottom-3 right-3 shrink-0" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Stepper Description Box */}
          <div className="mt-6 border border-white/5 rounded-lg p-6 bg-zinc-950 text-left">
            <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest block">
              PIPELINE STEP {B2B_PORTAL_FLOW[activeStep].step} DESCRIPTION:
            </span>
            <p className="font-sans text-xs sm:text-sm text-zinc-300 mt-2 font-light leading-relaxed">
              {B2B_PORTAL_FLOW[activeStep].detail}
            </p>
          </div>

        </div>

        {/* Split Grid for Features and Visual Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Features Checklist */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 mb-2 border-b border-white/10 pb-2">
              <UserCheck size={14} className="text-zinc-400" />
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold">
                B2B Operational Feature Suite
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURES_LIST.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg border border-white/2 bg-black/20">
                  <CheckSquare size={13} className="text-zinc-500 mt-0.5" />
                  <span className="font-sans text-[11.5px] text-zinc-350 font-light leading-normal">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Operational Security Proof */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
              <ShieldCheck size={14} className="text-zinc-400" />
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold">
                Secure Client Integration Gate
              </h4>
            </div>

            <GlassCard
              className="bg-zinc-900/40 p-8 border border-white/10 flex flex-col justify-between h-[256px] text-left"
              hoverDistortion={false}
            >
              <div>
                <span className="font-mono text-[8.5px] text-zinc-500 uppercase tracking-[4px]">
                  B2B AUTH FACT
                </span>
                
                <h4 className="font-display font-extrabold text-lg sm:text-xl text-white mt-4 uppercase tracking-tight">
                  Role-Based Data Partition
                </h4>
                
                <p className="font-sans text-xs sm:text-sm text-zinc-400 mt-3 font-light leading-relaxed">
                  Certified dealers see customized, volume-tiered pricing. Public visitors see zero wholesale data rows, catalog prices, or bulk proforma options. Security is embedded inside our database schemas.
                </p>
              </div>

              <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                <span>SECURITY ENHANCED</span>
                <span>JWT ACCESS SECURITY</span>
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}

