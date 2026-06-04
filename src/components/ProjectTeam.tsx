import React from "react";
import { Users } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { PxlartText } from "./PxlartText";

const TEAM_MEMBERS = [
  {
    name: "PARSA MOTEFAGHEHI",
    role: "Project Director",
    image: "https://pxlart.ir/wp-content/uploads/2025/01/ParsaM.jpg",
    bio: "Orchestrates complex creative alignments, ensuring digital milestones match business directives with high prestige."
  },
  {
    name: "ALIREZA MORTAZAVI",
    role: "3D Director",
    image: "https://pxlart.ir/wp-content/uploads/2025/10/photo_2025-10-14_23-37-37.jpg",
    bio: "Pioneers cinematic 3D motion environments, lighting parameters, and physical assets with maximum spatial weight."
  },
  {
    name: "PEYMAN DEHGHAN",
    role: "Collaborate Catalyst",
    image: "https://pxlart.ir/wp-content/uploads/2025/10/photo_2025-10-14_23-37-57.jpg",
    bio: "Bridges user behavior data with interactive UI pathways, maintaining high-integrity communication layouts."
  },
  {
    name: "HOSSEIN AFSHARI",
    role: "PIXELER",
    image: "https://pxlart.ir/wp-content/uploads/2025/10/photo_2025-10-14_23-37-50.jpg",
    bio: "Crafts ultra-polished vector graphics, absolute grid balances, and impeccable typography hierarchies."
  },
  {
    name: "HUSSEIN HAJIAN",
    role: "Software Engineer",
    image: "https://pxlart.ir/wp-content/uploads/2025/10/photo_2025-10-14_23-38-04.jpg",
    bio: "Assembles fast web rinks, secure role gating, API controllers, and bulletproof database synchronization architectures."
  }
];

export function ProjectTeam() {
  return (
    <section 
      id="project-team" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950/70 relative scroll-mt-24 border-b border-white/5 overflow-hidden"
    >
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-zinc-800/10 rounded-full blur-[140px] pointer-events-none z-0 rotate-45" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Title Details Stagger Reveal */}
        <div className="mb-16 max-w-4xl">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">SPECIALISTS MATRIX</span>
          <h3 className="font-display text-2xl sm:text-5xl font-extrabold uppercase mt-1 tracking-tight leading-[0.95] text-white">
            <PxlartText text="PXLART" className="text-2xl sm:text-5xl font-extrabold" /> Project Cell
          </h3>
          <p className="font-mono text-[11px] text-zinc-400 mt-2 uppercase tracking-widest font-semibold">
            Selected specialists aligned for the Violet Digital Ecosystem
          </p>

          <p className="font-sans text-sm sm:text-base text-zinc-400 font-light mt-4 leading-relaxed max-w-3xl">
            The Violet project requires more than UI execution. It needs direction, 3D sensibility, collaboration control, pixel-level craft, and software engineering. This selected <PxlartText text="PXLART" className="text-sm" /> project cell is structured to support both the cinematic brand layer and the operational B2B layer.
          </p>
        </div>

        {/* Responsive Grid/Strip for Team */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {TEAM_MEMBERS.map((member, idx) => (
            <div key={idx} className="group/card">
              <GlassCard
                className="bg-black/60 border border-white/5 p-4 flex flex-col justify-between h-[420px] transition-all duration-300 relative overflow-hidden group hover:border-white/15"
                hoverDistortion={true}
              >
                {/* Image Inside Futuristic Frame with inner gloss */}
                <div className="w-full aspect-[4/5] overflow-hidden rounded relative border border-white/5 mb-4 shrink-0 bg-zinc-900">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 filter brightness-[0.8] group-hover:brightness-100"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Grid / Overlay highlights inside picture frame */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 transition-opacity pointer-events-none" />
                  
                  {/* Futuristic Corner markers inside frame */}
                  <span className="absolute top-1.5 left-1.5 w-1 h-1 bg-white/30 rounded-full" />
                  <span className="absolute top-1.5 right-1.5 w-1 h-1 bg-white/30 rounded-full" />
                </div>

                {/* Name & Role Text */}
                <div className="flex-1 flex flex-col justify-end text-left select-none relative z-15">
                  <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-widest block mb-0.5">
                    SPEC_UNIT_0{idx + 1}
                  </span>
                  
                  <h4 className="font-display font-black text-xs sm:text-[13px] text-white tracking-tight uppercase group-hover:text-glow truncate">
                    {member.name}
                  </h4>
                  
                  <p className="font-mono text-[9px] text-zinc-400 uppercase tracking-wider font-bold mt-1 inline-flex items-center gap-1">
                    <span className="h-1 w-1 bg-white rounded-full animate-pulse" />
                    {member.role}
                  </p>

                  {/* Staged Bio Slider Details */}
                  <p className="font-sans text-[11px] text-zinc-500 font-light mt-2.5 leading-relaxed tracking-wide opacity-50 group-hover:opacity-100 transition-opacity duration-300 h-[50px] overflow-hidden">
                    {member.bio}
                  </p>
                </div>

                {/* Shiny gloss overlay bar on hovering */}
                <div className="absolute inset-0 bg-radial from-white/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </GlassCard>
            </div>
          ))}
        </div>

        {/* Team Footer Metrics Info */}
        <div className="mt-12 text-center py-4 px-6 border border-white/5 rounded-lg bg-zinc-950/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9.5px] font-mono text-zinc-500 uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <Users size={12} className="text-zinc-600" />
            <span>PXLART ALLOCATION MATRIX VALIDATED</span>
          </div>
          <span>OPERATIONAL READINESS IN EFFECT</span>
        </div>

      </div>
    </section>
  );
}

