"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { ReactNode } from "react";

export default function ParallaxWrapper({ children }: { children: ReactNode }) {
  // 1. Track mouse position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // 2. Make the movement smooth (like moving through water)
  const springConfig = { damping: 50, stiffness: 400 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  function handleMouseMove({ clientX, clientY }: React.MouseEvent) {
    // Calculate position relative to center of screen
    // We divide by 50 to make the effect subtle
    const { innerWidth, innerHeight } = window;
    x.set((clientX - innerWidth / 2) / 50);
    y.set((clientY - innerHeight / 2) / 50);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Background Gradient Spotlights that move opposite to mouse */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </motion.div>

      {/* The actual content (Buttons, Title) */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
