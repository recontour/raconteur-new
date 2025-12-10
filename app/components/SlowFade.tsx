"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SlowFadeProps {
  children: ReactNode;
  delay?: number; // Optional delay before it starts
}

export default function SlowFade({ children, delay = 0 }: SlowFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Starts invisible and slightly lower
      animate={{ opacity: 1, y: 0 }} // Fades in and moves up
      transition={{
        duration: 3, // 3 SECONDS! excruciatingly slow.
        ease: "easeInOut",
        delay: delay,
      }}
    >
      {children}
    </motion.div>
  );
}
