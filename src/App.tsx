import React, { useState, useEffect } from "react";
import { Sparkles, Calendar, FileText, CheckCircle, Clock } from "lucide-react";
import { motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { PhaseSelector } from "./components/PhaseSelector";
import { ExecutiveSummary } from "./components/ExecutiveSummary";
import { PortfolioShowcase } from "./components/PortfolioShowcase";
import { ProblemSection } from "./components/ProblemSection";
import { UnifiedCore } from "./components/UnifiedCore";
import { CinematicWebsite } from "./components/CinematicWebsite";
import { ProductData } from "./components/ProductData";
import { B2BPortal } from "./components/B2BPortal";
import { MultilingualSEO } from "./components/MultilingualSEO";
import { SecurityAccessibility } from "./components/SecurityAccessibility";
import { Roadmap } from "./components/Roadmap";
import { Risks } from "./components/Risks";
import { WhyPXLART } from "./components/WhyPXLART";
import { ProjectTeam } from "./components/ProjectTeam";
import { NextStep } from "./components/NextStep";
import { IntroGate } from "./components/IntroGate";

export default function App() {
  // Shared state connecting PhaseSelector with active Roadmap sprint phase
  const [activePhaseId, setActivePhaseId] = useState<string>("phase-1");
  const [showSprintModal, setShowSprintModal] = useState<boolean>(false);
  const [sprintModalType, setSprintModalType] = useState<"discovery" | "credits" | null>(null);
  const [introDismissed, setIntroDismissed] = useState<boolean>(false);
  const [scrollY, setScrollY] = useState<number>(0);

  // Manage Scroll Lock while IntroGate is showing and track scroll
  useEffect(() => {
    if (!introDismissed) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("scroll", handleScroll);
    };
  }, [introDismissed]);

  // Sync index and scroll to roadmap
  const handleSelectPhase = (phaseId: string) => {
    setActivePhaseId(phaseId);
    
    // Smooth scroll down to the roadmap section
    const roadmapEl = document.querySelector("#roadmap");
    if (roadmapEl) {
      roadmapEl.scrollIntoView({ behavior: "smooth" });
    }
    
    // Synchronously update hash path to support deep links
    window.history.pushState(null, "", `#roadmap`);
  };

  const handleReviewRoadmap = () => {
    const roadmapEl = document.querySelector("#roadmap");
    if (roadmapEl) {
      roadmapEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleStartDiscoverySprint = () => {
    setSprintModalType("discovery");
    setShowSprintModal(true);
  };

  const closeSprintModal = () => {
    setShowSprintModal(false);
    setSprintModalType(null);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-zinc-150 selection:bg-white/10 selection:text-white overflow-x-hidden">
      
      {/* Page 0: Fullscreen Cinematic Intro Gate */}
      {!introDismissed && <IntroGate onStart={() => setIntroDismissed(true)} />}

      {/* Embedded Ambient Colored Smoke Particles for Spatial Quality */}
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] bg-zinc-900/10 rounded-full blur-[180px] pointer-events-none z-0 rotate-12" />
      <div className="fixed bottom-[-10%] right-[-15%] w-[800px] h-[800px] bg-zinc-800/10 rounded-full blur-[220px] pointer-events-none z-0" />

      {introDismissed && <Navbar />}

      <main className={`relative z-10 transition-all duration-1000 ${introDismissed ? "opacity-100 translate-y-0 filter blur-0" : "opacity-20 translate-y-8 filter blur-[8px]"}`}>
        {/* Cinematic landing hero card */}
        <Hero
          onExploreClick={() => {
            const el = document.querySelector("#executive-summary");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          onPhasesClick={() => {
            const el = document.querySelector("#phase-selector");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Phase selector gate milestone links */}
        <PhaseSelector onSelectPhase={handleSelectPhase} />

        {/* Tactical brief summary grids */}
        <ExecutiveSummary />

        {/* Brand identity international portfolio proof showcase */}
        <PortfolioShowcase />

        {/* Identified risks list diagnosed */}
        <ProblemSection />

        {/* Interactive centralized schema node network graph */}
        <UnifiedCore />

        {/* Visual design principles list slide panel */}
        <CinematicWebsite />

        {/* Terminal database attributes lookup sheet */}
        <ProductData />

        {/* Dynamic transaction steps for private dealers */}
        <B2BPortal />

        {/* RTL mirror localization representations */}
        <MultilingualSEO />

        {/* WCAG WCAG checks checklist controls */}
        <SecurityAccessibility />

        {/* Detailed objective deliverables list gates */}
        <Roadmap
          activePhaseId={activePhaseId}
          onPhaseChange={setActivePhaseId}
        />

        {/* Risk / Safeguard mitigation sheets */}
        <Risks />

        {/* Design values visual metrics */}
        <WhyPXLART />

        {/* Spec Team members display */}
        <ProjectTeam />

        {/* Dynamic conversion board trigger */}
        <NextStep
          onReviewRoadmap={handleReviewRoadmap}
          onStartDiscoverySprint={handleStartDiscoverySprint}
        />
      </main>

      {/* High-Fidelity Client Discovery Interactive Modal Overlay */}
      {showSprintModal && sprintModalType === "discovery" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
          <div className="relative w-full max-w-[550px] border border-white/10 rounded-2xl bg-zinc-950 p-6 sm:p-8 liquid-glass-heavy text-left max-h-[90vh] overflow-y-auto">
            {/* Gloss Header */}
            <div className="flex justify-between items-start gap-4 border-b border-white/5 pb-4 mb-6">
              <div>
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">
                  VIOLET SPRINT ENGAGEMENT
                </span>
                <h3 className="font-display font-black text-xl text-white uppercase tracking-tight mt-1">
                  Discovery Sprint Locked
                </h3>
              </div>
              <button
                onClick={closeSprintModal}
                className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white bg-black cursor-pointer text-xs"
              >
                ✕
              </button>
            </div>

            <p className="font-sans text-sm text-zinc-350 font-light leading-relaxed mb-6">
              PXLART will kick off a high-fidelity **2-Week Discovery sprint** to formalize Violet's backend schema, design the mirror-layout typography assets, and finalize the complete technical MVP scopes.
            </p>

            {/* Timetable schedule lists */}
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded bg-black/40 border border-white/3">
                <Clock size={16} className="text-zinc-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-mono text-[9px] text-zinc-500 uppercase block">WEEK 01 : ANALYZE &amp; FORMULATE</span>
                  <p className="font-sans text-xs text-zinc-300 mt-0.5 font-light">
                    Establish PIM spreadsheet fields, classify series metadata groupings, and analyze manual B2B cart calculations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded bg-black/40 border border-white/3">
                <Sparkles size={16} className="text-zinc-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-mono text-[9px] text-zinc-500 uppercase block">WEEK 02 : ASSETS &amp; PROTOTYPES</span>
                  <p className="font-sans text-xs text-zinc-300 mt-0.5 font-light">
                    Complete responsive brand typography books, map custom Arabic translation RTL directions, and build the initial homepage hero concept proof.
                  </p>
                </div>
              </div>
            </div>

            {/* Core deliverables bullet points */}
            <div className="mt-6 pt-4 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-zinc-400">
                <CheckCircle size={12} className="text-emerald-500" />
                <span>SIGN OF ALLOCATION: SUCCESSFUL</span>
              </div>
              <button
                onClick={closeSprintModal}
                className="w-full sm:w-auto px-4 py-2 bg-white text-black font-semibold font-mono text-[10px] uppercase tracking-wider rounded hover:bg-zinc-200 transition-all cursor-pointer text-center"
              >
                Proceed presentation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
