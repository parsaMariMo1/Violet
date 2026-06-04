import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavItem {
  label: string;
  anchor: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Case", anchor: "#hero" },
  { label: "Portfolio", anchor: "#portfolio" },
  { label: "Core", anchor: "#unified-core" },
  { label: "Cinematic", anchor: "#cinematic-website" },
  { label: "B2B", anchor: "#b2b-portal" },
  { label: "Roadmap", anchor: "#roadmap" },
  { label: "Team", anchor: "#project-team" },
  { label: "Why PXLART", anchor: "#why-pxlart" },
  { label: "Next", anchor: "#next-step" }
];

export function Navbar() {
  const [activeAnchor, setActiveAnchor] = useState<string>("#hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Monitor Scroll Progress & Sticky Mode
  useEffect(() => {
    const handleScroll = () => {
      // Sticky check
      setScrolled(window.scrollY > 40);

      // Scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Monitor Active Anchor through Intersection Observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -65% 0px", // Trigger when section occupies screen sweetspot
      threshold: 0
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveAnchor(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const el = document.querySelector(item.anchor);
      if (el) observer.observe(el);
    });

    // Handle initial executive and other anchors as fallback
    const extras = [
      "#executive-summary", "#problem", "#product-data",
      "#multilingual-seo", "#security-accessibility", "#risks"
    ];
    extras.forEach((anchor) => {
      const el = document.querySelector(anchor);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (anchor: string) => {
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(anchor);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
      // Update hash in URL
      window.history.pushState(null, "", anchor);
      setActiveAnchor(anchor);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/85 backdrop-blur-md border-b border-white/5 py-3"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      {/* Scroll Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-white transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* PXLART Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => handleLinkClick("#hero")}>
          <div className="relative h-6 flex items-center justify-center overflow-hidden group">
            <motion.img 
              src="https://pxlart.ir/wp-content/uploads/2024/02/LOGO_white.png" 
              alt="PXLART Logo" 
              className="h-5 sm:h-[22px] object-contain opacity-85 group-hover:opacity-100 transition-all duration-300 filter group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.7)] group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            {/* Liquid glass light reflection overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
          </div>
          <div className="hidden sm:block text-left">
            <h1 className="font-display text-[11px] font-bold tracking-[3px] uppercase text-white leading-none">PXLART</h1>
            <p className="font-mono text-[7px] text-zinc-550 tracking-widest mt-0.5">CREATIVE STUDIO</p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeAnchor === item.anchor;
            return (
              <button
                key={item.anchor}
                id={`nav-link-${item.anchor.substring(1)}`}
                onClick={() => handleLinkClick(item.anchor)}
                className={`px-4 py-1.5 rounded-full font-mono text-xs tracking-wider uppercase transition-all duration-300 relative overflow-hidden cursor-pointer ${
                  isActive
                    ? "text-black font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {/* Active Indicator Slide-In Background */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-white rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Executive Presentation Badge */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[9px] text-zinc-400 tracking-wider uppercase border border-white/10 px-2.5 py-1 rounded bg-white/2">
            PRES. MODE: NOROUZI MEETING
          </span>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center lg:hidden gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-10 h-10 flex items-center justify-center rounded border border-white/10 bg-white/3 text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-black/98 backdrop-blur-xl border-b border-white/10 py-6 px-4 flex flex-col gap-4 lg:hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="border-b border-white/5 pb-3">
              <span className="font-mono text-[9px] text-zinc-400 tracking-widest uppercase">
                Violet Digital Ecosystem Case Study
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeAnchor === item.anchor;
                return (
                  <button
                    key={item.anchor}
                    onClick={() => handleLinkClick(item.anchor)}
                    className={`p-3 rounded text-left font-mono text-xs tracking-wider uppercase transition-all flex items-center justify-between ${
                      isActive
                        ? "bg-white text-black font-semibold"
                        : "bg-white/2 hover:bg-white/5 text-zinc-300"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={12} className={isActive ? "text-black" : "text-zinc-500"} />
                  </button>
                );
              })}
            </div>
            <div className="border-t border-white/5 pt-4 mt-2 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
              <span>PREPARED FOR VIOLET TEAM</span>
              <span>EST. PRESENTATION: 60M</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
