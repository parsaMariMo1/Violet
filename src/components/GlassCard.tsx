import React from "react";
import { motion } from "motion/react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverDistortion?: boolean;
  onClick?: () => void;
  id?: string;
  key?: React.Key;
}

export function GlassCard({
  children,
  className = "",
  hoverDistortion = true,
  onClick,
  id
}: GlassCardProps) {
  return (
    <motion.div
      id={id}
      whileHover={
        hoverDistortion
          ? {
              y: -4,
              scale: 1.01,
              borderColor: "rgba(255, 255, 255, 0.2)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.9)",
              transition: { duration: 0.3, ease: "easeOut" }
            }
          : {}
      }
      onClick={onClick}
      className={`liquid-glass rounded-xl p-6 transition-all duration-300 relative overflow-hidden group ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Specular shine highlight moving on hover */}
      <div className="absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/8 to-transparent skew-x-12 translate-x-0 group-hover:translate-x-[450%] transition-transform duration-1000 ease-in-out pointer-events-none" />

      {/* Glossy Edge Reflection Overlay */}
      <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center" />
      <span className="absolute bottom-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center" />
      
      {/* Decorative Technical Radial Glow Indicator on Hover */}
      <div className="absolute inset-0 bg-radial from-white/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Inner Content Slot */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
