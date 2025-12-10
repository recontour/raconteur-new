"use client";

import { motion } from "framer-motion";

interface Choice {
  text: string;
  mood: string;
}

interface DecisionOverlayProps {
  choices: Choice[];
  onChoice: (text: string) => void;
}

export default function DecisionOverlay({
  choices,
  onChoice,
}: DecisionOverlayProps) {
  return (
    // Fixed container
    <div className="fixed bottom-0 left-0 w-full z-50 p-6 pointer-events-none flex flex-col justify-end h-[50vh] bg-gradient-to-t from-[var(--background)] via-[var(--background)] to-transparent">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="pointer-events-auto flex flex-col gap-3" // Reduced gap slightly
      >
        <span className="text-xs text-center text-zinc-500 uppercase tracking-widest mb-1">
          Make your choice
        </span>

        {choices.map((choice, index) => (
          <button
            key={index}
            onClick={() => onChoice(choice.text)}
            // CHANGED: p-5 -> py-3 px-4 (Much shorter height)
            className="w-full relative group overflow-hidden border border-zinc-700 bg-theme-panel backdrop-blur-md py-3 px-4 text-left transition-all duration-300 active:scale-95 active:bg-zinc-800"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-zinc-600 group-active:bg-white transition-colors" />

            {/* CHANGED: text-sm -> text-xs md:text-sm (To match the tighter look) */}
            <p className="font-serif text-sm text-[var(--foreground)] leading-snug pl-2">
              {choice.text}
            </p>
          </button>
        ))}
      </motion.div>
    </div>
  );
}
