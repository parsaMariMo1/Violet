import React from "react";

interface WatchWireframeProps {
  className?: string;
  variant?: "skeleton" | "minimal" | "chrono" | "gear";
  glow?: boolean;
}

export function WatchWireframe({ className = "", variant = "skeleton", glow = true }: WatchWireframeProps) {
  return (
    <div className={`relative aspect-square select-none overflow-hidden flex items-center justify-center ${className}`}>
      {/* Decorative Outer Aura */}
      {glow && (
        <div className="absolute inset-0 bg-radial from-zinc-500/10 via-transparent to-transparent opacity-60 pointer-events-none scale-110" />
      )}

      {/* Futuristic Technical Compass Overlay */}
      <div className="absolute inset-4 rounded-full border border-dashed border-zinc-500/10 animate-[spin_80s_infinite_linear]" />
      <div className="absolute inset-12 rounded-full border border-zinc-400/5" />

      {variant === "skeleton" && (
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full text-zinc-600/30 stroke-current fill-none stroke-[1.2] transition-transform duration-700 hover:scale-105"
        >
          {/* Watch Chassis Hexagonal / Tonneau Outer Contour */}
          <path
            d="M 120,40 L 280,40 L 350,130 L 350,270 L 280,360 L 120,360 L 50,270 L 50,130 Z"
            className="stroke-zinc-500/20"
          />
          {/* Inner Bezel Circle */}
          <circle cx="200" cy="200" r="130" className="stroke-zinc-500/35" />
          <circle cx="200" cy="200" r="124" className="stroke-zinc-700/20" strokeDasharray="3,3" />

          {/* Watch Dial Crosshair Grid */}
          <line x1="200" y1="70" x2="200" y2="330" className="stroke-zinc-800/40" />
          <line x1="70" y1="200" x2="330" y2="200" className="stroke-zinc-800/40" />

          {/* Dynamic Escapement Tourbillion (Rotating Gears) */}
          <g className="origin-[200px_260px] animate-[spin_12s_infinite_linear]">
            <circle cx="200" cy="260" r="30" className="stroke-zinc-500/45" strokeDasharray="5,2" />
            <circle cx="200" cy="260" r="22" className="stroke-zinc-600/30" />
            <line x1="200" y1="230" x2="200" y2="290" className="stroke-zinc-400/25" />
            <line x1="170" y1="260" x2="230" y2="260" className="stroke-zinc-400/25" />
            <circle cx="200" cy="260" r="4" className="fill-zinc-800 stroke-zinc-400/60" />
          </g>

          {/* Left Sub-dial (Chrono 30-min counter) */}
          <g>
            <circle cx="140" cy="200" r="20" className="stroke-zinc-600/30" />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={140 + Math.cos(angle) * 16}
                  y1={200 + Math.sin(angle) * 16}
                  x2={140 + Math.cos(angle) * 20}
                  y2={200 + Math.sin(angle) * 20}
                  className="stroke-zinc-600/40"
                />
              );
            })}
            {/* Subdial hand */}
            <line x1="140" y1="200" x2="148" y2="188" className="stroke-zinc-400/60 stroke-[1.5]" />
          </g>

          {/* Right Sub-dial (Chrono continuous seconds) */}
          <g>
            <circle cx="260" cy="200" r="20" className="stroke-zinc-600/30" />
            {Array.from({ length: 4 }).map((_, i) => {
              const angle = (i * 90 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={260 + Math.cos(angle) * 14}
                  y1={200 + Math.sin(angle) * 14}
                  x2={260 + Math.cos(angle) * 20}
                  y2={200 + Math.sin(angle) * 20}
                  className="stroke-zinc-500/50"
                />
              );
            })}
            <line x1="260" y1="200" x2="252" y2="214" className="stroke-zinc-400/60 stroke-[1.5]" />
          </g>

          {/* 60 Tick Indices around internal Bezel */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 200 + Math.cos(angle) * 114;
            const y1 = 200 + Math.sin(angle) * 114;
            const x2 = 200 + Math.cos(angle) * 124;
            const y2 = 200 + Math.sin(angle) * 124;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-zinc-500/55 stroke-[1.5]" />;
          })}

          {/* Precise Watch Hands (Hour / Minute / Chrono Center Seconds) */}
          {/* Hour hand */}
          <g className="origin-[200px_200px] animate-[spin_360s_infinite_linear]">
            <path d="M 200,200 L 200,120 L 204,124 L 200,110 L 196,124 L 200,120 Z" className="fill-zinc-800 stroke-zinc-400/50 stroke-[1.5]" />
          </g>
          {/* Minute hand */}
          <g className="origin-[200px_200px] animate-[spin_60s_infinite_linear]">
            <path d="M 200,200 L 200,90 L 203,94 L 200,80 L 197,94 L 200,90 Z" className="fill-zinc-800 stroke-zinc-300/60 stroke-[1.5]" />
          </g>
          {/* Center sweeping seconds hand */}
          <g className="origin-[200px_200px] animate-[spin_8s_infinite_linear]">
            <line x1="200" y1="230" x2="200" y2="76" className="stroke-zinc-400/80 stroke-[1]" />
            <circle cx="200" cy="200" r="5" className="fill-zinc-900 stroke-zinc-400" />
          </g>

          {/* technical labels */}
          <text x="200" y="165" textAnchor="middle" className="font-mono text-[7px] text-zinc-500/40 tracking-[5px] uppercase stroke-none fill-current">VIOLET CAL.2026</text>
          <text x="200" y="315" textAnchor="middle" className="font-mono text-[7px] text-zinc-500/40 tracking-[2px] uppercase stroke-none fill-current">VIBRATION 28,800/H</text>

          {/* Accent mechanical screws on tonneau body */}
          <circle cx="75" cy="65" r="3" className="stroke-zinc-600/40 fill-none" />
          <line x1="73.5" y1="63.5" x2="76.5" y2="66.5" className="stroke-zinc-600/40" />
          <circle cx="325" cy="65" r="3" className="stroke-zinc-600/40 fill-none" />
          <line x1="323.5" y1="63.5" x2="326.5" y2="66.5" className="stroke-zinc-600/40" />
          <circle cx="325" cy="335" r="3" className="stroke-zinc-600/40 fill-none" />
          <line x1="323.5" y1="333.5" x2="326.5" y2="336.5" className="stroke-zinc-600/40" />
          <circle cx="75" cy="335" r="3" className="stroke-zinc-600/40 fill-none" />
          <line x1="73.5" y1="333.5" x2="76.5" y2="336.5" className="stroke-zinc-600/40" />
        </svg>
      )}

      {variant === "chrono" && (
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full text-zinc-500/20 stroke-current fill-none stroke-[1.2]"
        >
          {/* Sharp Circular Tech Chassis */}
          <circle cx="200" cy="200" r="145" className="stroke-zinc-500/20" />
          <circle cx="200" cy="200" r="139" className="stroke-zinc-400/5" />
          <path d="M 60,200 L 340,200 M 200,60 L 200,340" className="stroke-zinc-700/15" />

          {/* Subdial 12-hour */}
          <g>
            <circle cx="200" cy="140" r="28" className="stroke-zinc-600/35" />
            <line x1="200" y1="140" x2="200" y2="120" className="stroke-zinc-400/50" />
            <text x="200" y="117" textAnchor="middle" className="font-mono text-[6px] text-zinc-500/60 font-bold tracking-tight fill-current stroke-none">12</text>
          </g>

          {/* Subdial 60-seconds */}
          <g>
            <circle cx="200" cy="260" r="28" className="stroke-zinc-600/35" />
            <line x1="200" y1="260" x2="208" y2="245" className="stroke-zinc-400/50" />
            <text x="200" y="237" textAnchor="middle" className="font-mono text-[6px] text-zinc-500/60 font-bold tracking-tight fill-current stroke-none">60</text>
          </g>

          {/* Technical scope brackets */}
          <path d="M 40,160 L 40,120 L 80,120" className="stroke-zinc-500/35" />
          <path d="M 360,160 L 360,120 L 320,120" className="stroke-zinc-500/35" />
          <path d="M 40,240 L 40,280 L 80,280" className="stroke-zinc-500/35" />
          <path d="M 360,240 L 360,280 L 320,280" className="stroke-zinc-500/35" />

          {/* Outer Tick notches */}
          {Array.from({ length: 60 }).map((_, i) => {
            if (i % 5 === 0) return null; // handle standard main ticks
            const angle = (i * 6 * Math.PI) / 180;
            const x1 = 200 + Math.cos(angle) * 133;
            const y1 = 200 + Math.sin(angle) * 133;
            const x2 = 200 + Math.cos(angle) * 139;
            const y2 = 200 + Math.sin(angle) * 139;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-zinc-700/30" />;
          })}

          <text x="200" y="204" textAnchor="middle" className="font-mono text-[10px] text-zinc-400/50 tracking-[3px] uppercase stamp-bold fill-current stroke-none">CHRONOMETRIC</text>
        </svg>
      )}

      {variant === "minimal" && (
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full text-zinc-600/20 stroke-current fill-none stroke-[1]"
        >
          {/* ultra sleek wireframe circular index */}
          <circle cx="200" cy="200" r="148" className="stroke-zinc-500/10" />
          <circle cx="200" cy="200" r="142" className="stroke-zinc-500/30" />
          <circle cx="200" cy="200" r="110" className="stroke-zinc-700/15" />
          
          {/* Slim technical dots */}
          {Array.from({ length: 4 }).map((_, i) => {
            const angle = (i * 90 * Math.PI) / 180;
            const x = 200 + Math.cos(angle) * 130;
            const y = 200 + Math.sin(angle) * 130;
            return <circle key={i} cx={x} cy={y} r="2.5" className="fill-zinc-500/50 stroke-none" />;
          })}

          {/* Abstract clean watch contour */}
          <line x1="200" y1="200" x2="250" y2="130" className="stroke-zinc-400/65 stroke-[2]" />
          <line x1="200" y1="200" x2="130" y2="200" className="stroke-zinc-500/50 stroke-[1.5]" />
          <circle cx="200" cy="200" r="6" className="fill-zinc-950 stroke-zinc-400 stroke-[2]" />

          <text x="200" y="250" textAnchor="middle" className="font-mono text-[8px] text-zinc-500/40 tracking-[6px] uppercase fill-current stroke-none">PXLART</text>
        </svg>
      )}

      {variant === "gear" && (
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full text-zinc-600/15 stroke-current fill-none stroke-[1.2]"
        >
          {/* Watch Movement Escapement Blueprint (gorgeous layered gear mechanics) */}
          <g className="origin-[200px_200px] animate-[spin_25s_infinite_linear]">
            <circle cx="200" cy="200" r="100" className="stroke-zinc-500/35" strokeDasharray="30, 4" />
            <circle cx="200" cy="200" r="85" className="stroke-zinc-600/20" />
            {Array.from({ length: 18 }).map((_, i) => {
              const angle = (i * 20 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={200 + Math.cos(angle) * 85}
                  y1={200 + Math.sin(angle) * 85}
                  x2={200 + Math.cos(angle) * 105}
                  y2={200 + Math.sin(angle) * 105}
                  className="stroke-zinc-500/30 stroke-[2]"
                />
              );
            })}
          </g>

          <g className="origin-[200px_200px] animate-[spin_10s_infinite_reverse_linear]">
            <circle cx="200" cy="200" r="50" className="stroke-zinc-600/35" />
            <circle cx="200" cy="200" r="35" className="stroke-zinc-700/25" strokeDasharray="8,8" />
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 45 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={200 + Math.cos(angle) * 35}
                  y1={200 + Math.sin(angle) * 35}
                  x2={200 + Math.cos(angle) * 58}
                  y2={200 + Math.sin(angle) * 58}
                  className="stroke-zinc-500/35 stroke-[1.5]"
                />
              );
            })}
          </g>

          <circle cx="200" cy="200" r="14" className="stroke-zinc-400/40 fill-zinc-950" />
          <circle cx="200" cy="200" r="4" className="fill-zinc-300 stroke-none" />
          
          <text x="200" y="325" textAnchor="middle" className="font-mono text-[7px] text-zinc-500/40 tracking-[5px] uppercase fill-current stroke-none">AUTOMATIC CALIBER</text>
        </svg>
      )}

      {/* Decorative Technical Coordinate Overlays */}
      <div className="absolute top-4 left-4 font-mono text-[8px] text-zinc-500/30 scale-75 select-none">
        GRID REF. V-400
      </div>
      <div className="absolute bottom-4 right-4 font-mono text-[8px] text-zinc-500/30 scale-75 select-none">
        © 2026 PXLART
      </div>
    </div>
  );
}
