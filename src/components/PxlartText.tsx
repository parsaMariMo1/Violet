import React from "react";
import { motion } from "motion/react";

interface PxlartTextProps {
  className?: string;
  text?: string;
}

export function PxlartText({ className = "", text = "PXLART" }: PxlartTextProps) {
  return (
    <motion.span
      className={`inline-block font-bold tracking-wider relative text-white ${className}`}
      style={{
        textShadow: "0 0 10px rgba(255,255,255,0.12)",
        background: "linear-gradient(90deg, #ffffff, #808080, #e4e4e7, #71717a, #ffffff)",
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
      animate={{
        backgroundPosition: ["0% center", "200% center"],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {text}
    </motion.span>
  );
}
