import React, { useState } from "react";
import { Info, HelpCircle, Network } from "lucide-react";
import { ARCHITECTURE_NODES } from "../data";
import { GlassCard } from "./GlassCard";
import { PxlartText } from "./PxlartText";

export function UnifiedCore() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("core");

  const currentNode = ARCHITECTURE_NODES.find((node) => node.id === selectedNodeId) || ARCHITECTURE_NODES[0];

  // Adjust coordinates slightly inside the canvas to keep them perfectly within bounds (no clipping)
  const LOCAL_NODES = ARCHITECTURE_NODES.map((node) => {
    let x = node.x;
    let y = node.y;
    
    if (node.id === "brand-site") {
      x = 88;
      y = 45;
    } else if (node.id === "b2b-portal") {
      x = 12;
      y = 55;
    } else if (node.id === "media-lib") {
      x = 80;
      y = 25;
    } else if (node.id === "multi-cms") {
      x = 82;
      y = 65;
    } else if (node.id === "b2b-orders") {
      x = 20;
      y = 65;
    } else if (node.id === "analytics") {
      x = 18;
      y = 25;
    } else if (node.id === "admin-ctrl") {
      x = 32;
      y = 38;
    }
    
    return { ...node, x, y };
  });

  return (
    <section 
      id="unified-core" 
      className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative border-b border-white/5 scroll-mt-24 overflow-hidden"
    >
      {/* Decorative vertical lines and smoke */}
      <div className="absolute left-[8%] inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />
      <div className="absolute right-[8%] inset-y-0 w-[1px] bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        
        {/* Title block */}
        <div className="mb-16 max-w-2xl">
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-[4px]">SYSTEM TOPOLOGY DIAGRAM</span>
          <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase mt-1 tracking-tight leading-none text-white">
            <PxlartText text="PXLART" className="text-2xl sm:text-4xl font-extrabold" /> Unifies the Engine
          </h3>
          <p className="font-sans text-sm text-zinc-400 font-light mt-2 leading-relaxed">
            Website and B2B should not be two disconnected products. They are two functional interfaces powered by one centralized, high-efficiency intelligent core.
          </p>
        </div>

        {/* Dynamic Topology Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Technical Node Diagram */}
          <div className="col-span-1 lg:col-span-7 bg-zinc-950/50 border border-white/5 p-6 rounded-xl relative overflow-hidden flex flex-col items-center">
            
            <div className="absolute top-4 left-4 flex items-center gap-1 font-mono text-[8px] text-zinc-500">
              <Network size={10} />
              <span>INTERACTIVE TOPOLOGY BOARD</span>
            </div>

            {/* Simulated Grid backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            {/* MOBILE ONLY INTEGRATED FLOW DIRECTORY */}
            <div className="lg:hidden w-full flex flex-col gap-6 py-6 mt-6">
              {/* Central hub indicator */}
              <div className="flex flex-col items-center">
                <button
                  onClick={() => setSelectedNodeId("core")}
                  className={`w-full max-w-sm py-3 px-4 rounded-xl border flex flex-col items-center justify-center text-center transition-all duration-300 relative ${
                    selectedNodeId === "core"
                      ? "bg-white text-black font-extrabold border-transparent shadow shadow-white/20"
                      : "bg-zinc-900/80 text-zinc-300 border-white/5 hover:border-white/10"
                  }`}
                >
                  <span className="font-mono text-[7px] text-zinc-500 uppercase tracking-widest leading-none">PRIMARY CENTRAL CORE</span>
                  <span className="font-display text-sm tracking-wider uppercase font-bold mt-1">VIOLET CORE</span>
                  <span className="font-mono text-[8px] text-zinc-500 font-normal">DATA METADATA HUB &amp; SYNC</span>
                </button>
              </div>

              {/* Categorized flow layout */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Inputs category */}
                <div className="border border-white/5 rounded-lg p-3 bg-zinc-950/40">
                  <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider block mb-2 pb-1 border-b border-white/5">
                    ■ Ingestion Ports
                  </span>
                  <div className="flex flex-col gap-2">
                    {LOCAL_NODES.filter((n) => n.category === "input").map((node) => {
                      const isActive = selectedNodeId === node.id;
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`w-full py-2 px-3 rounded text-left border text-[11px] font-mono flex items-center gap-2 transition-all duration-150 ${
                            isActive
                              ? "bg-zinc-900 border-white/20 text-white font-semibold"
                              : "bg-black/40 border-white/2 text-zinc-400 hover:border-white/10"
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-white animate-pulse" : "bg-zinc-700"}`} />
                          <span className="truncate">{node.label.replace("Cinematic ", "").replace("Operational ", "")}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Processing/B2B category */}
                <div className="border border-white/5 rounded-lg p-3 bg-zinc-950/40">
                  <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider block mb-2 pb-1 border-b border-white/5">
                    ■ B2B Core Controllers
                  </span>
                  <div className="flex flex-col gap-2">
                    {LOCAL_NODES.filter((n) => n.category === "b2b" || (n.category === "core" && n.id !== "core")).map((node) => {
                      const isActive = selectedNodeId === node.id;
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`w-full py-2 px-3 rounded text-left border text-[11px] font-mono flex items-center gap-2 transition-all duration-150 ${
                            isActive
                              ? "bg-zinc-900 border-white/20 text-white font-semibold"
                              : "bg-black/40 border-white/2 text-zinc-400 hover:border-white/10"
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-white animate-pulse" : "bg-zinc-700"}`} />
                          <span className="truncate">{node.label.replace("Cinematic ", "").replace("Operational ", "")}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Outputs category */}
                <div className="border border-white/5 rounded-lg p-3 bg-zinc-950/40">
                  <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider block mb-2 pb-1 border-b border-white/5">
                    ■ Output Channels
                  </span>
                  <div className="flex flex-col gap-2">
                    {LOCAL_NODES.filter((n) => n.category === "output").map((node) => {
                      const isActive = selectedNodeId === node.id;
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`w-full py-2 px-3 rounded text-left border text-[11px] font-mono flex items-center gap-2 transition-all duration-150 ${
                            isActive
                              ? "bg-zinc-900 border-white/20 text-white font-semibold"
                              : "bg-black/40 border-white/2 text-zinc-400 hover:border-white/10"
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-white animate-pulse" : "bg-zinc-700"}`} />
                          <span className="truncate">{node.label.replace("Cinematic ", "").replace("Operational ", "")}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Graphical Topology Board (Centered, beautifully scaled, safe boundaries) */}
            <div className="hidden lg:flex my-10 relative w-full max-w-[480px] aspect-square items-center justify-center">
              
              {/* Output Connections Overlay Map (Lines and anchors) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                {LOCAL_NODES.map((node) => {
                  if (node.id === "core") return null;
                  
                  const x1 = "50%";
                  const y1 = "50%";
                  const x2 = `${node.x}%`;
                  const y2 = `${node.y}%`;
                  const isCurrent = selectedNodeId === node.id || selectedNodeId === "core";

                  return (
                    <line
                      key={node.id}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      className="stroke-zinc-700 transition-all duration-300"
                      strokeWidth={isCurrent ? "1.5" : "0.5"}
                      strokeDasharray={node.category === "output" ? "4,4" : "0"}
                    />
                  );
                })}
              </svg>

              {/* The Central Hub Button Node (Perfect dynamic translation positioning) */}
              <button
                onClick={() => setSelectedNodeId("core")}
                className={`absolute w-24 h-24 rounded-full flex flex-col items-center justify-center p-2 text-center transition-all duration-300 cursor-pointer z-20 ${
                  selectedNodeId === "core"
                    ? "bg-white text-black font-bold scale-110 shadow-2xl glow-point border border-transparent"
                    : "bg-zinc-900 text-zinc-400 border border-white/10 hover:border-white/30"
                }`}
                style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
              >
                <div className="h-5 w-5 bg-radial animate-[pulse_2s_infinite]" />
                <span className="font-display text-[9px] uppercase tracking-wider font-bold mt-1">VIOLET CORE</span>
                <span className="font-mono text-[6.5px] text-zinc-500">PRIMARY HUB</span>
              </button>

              {/* Outer Peripheral Floating Nodes (Precise translate positioning) */}
              {LOCAL_NODES.map((node) => {
                if (node.id === "core") return null;
                const isActive = selectedNodeId === node.id;
                
                let pinColors = "bg-zinc-900 border-white/10 text-zinc-400 hover:border-white/30";
                if (isActive) {
                  pinColors = "bg-white border-transparent text-black font-semibold scale-105";
                }

                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`absolute px-3 py-2 rounded-md border text-[10px] font-mono tracking-tight uppercase flex items-center gap-1.5 transition-all duration-300 z-10 cursor-pointer ${pinColors}`}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-black" : "bg-zinc-600"}`} />
                    <span>{node.label.replace("Cinematic ", "").replace("Operational ", "")}</span>
                  </button>
                );
              })}

            </div>

            <p className="font-mono text-[8px] text-zinc-500 mt-2 uppercase tracking-widest text-center">
              ▲ CLICK ANY PORTAL NODE POINT TO EXAMINE THE DATA ATTRIBUTES
            </p>
          </div>

          {/* Right Column: Node Selected Detail Card info */}
          <div className="col-span-1 lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Info size={14} className="text-zinc-500" />
              <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold">
                Port Specifications Overview
              </h4>
            </div>

            <GlassCard
              className="bg-zinc-900/40 p-8 border border-white/10 flex flex-col gap-5 min-h-[300px] justify-between"
              hoverDistortion={false}
            >
              <div>
                <div className="flex justify-between items-start gap-4">
                  <span className="font-mono text-[9px] uppercase tracking-[3px] text-zinc-500">
                    NETWORK MODULE SPEC
                  </span>
                  <span className="font-mono text-[9px] px-2 py-0.5 rounded border border-white/10 bg-white/2 text-zinc-300 uppercase">
                    {currentNode.category} IP
                  </span>
                </div>
                
                <h4 className="font-display font-bold text-xl sm:text-2xl text-white uppercase tracking-tight mt-3">
                  {currentNode.label}
                </h4>
                
                <p className="font-sans text-sm text-zinc-300 mt-4 leading-relaxed font-light">
                  {currentNode.description}
                </p>
              </div>

              <div className="border-t border-white/5 pt-4">
                <span className="font-mono text-[8px] text-zinc-500 block uppercase">
                  Connected system nodes:
                </span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {currentNode.connections.length > 0 ? (
                    currentNode.connections.map((connId) => {
                      const connNode = ARCHITECTURE_NODES.find((n) => n.id === connId);
                      return (
                        <span
                          key={connId}
                          onClick={() => setSelectedNodeId(connId)}
                          className="font-mono text-[7.5px] px-2 py-1 rounded bg-white/5 text-zinc-300 border border-white/5 uppercase hover:text-white hover:bg-white/10 cursor-pointer"
                        >
                          {connNode?.label || connId}
                        </span>
                      );
                    })
                  ) : (
                    <span className="font-mono text-[7.5px] px-2 py-1 rounded bg-white/2 text-zinc-600 border border-white/2 uppercase">
                      Independent Leaf node
                    </span>
                  )}
                </div>
              </div>
            </GlassCard>

            <div className="p-4 border border-zinc-500/10 rounded-lg bg-zinc-950 flex gap-3 text-xs text-zinc-400">
              <span className="font-mono text-xs font-bold text-white select-none">KEY</span>
              <p className="font-sans text-[11px] leading-normal font-light">
                Our database architecture allows the public marketing CMS and the wholesale cart calculator to load instantly. No backend syncing delays or duplicate databases.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

