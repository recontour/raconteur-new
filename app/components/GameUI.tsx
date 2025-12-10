"use client";

import { useEffect, useRef, useState } from "react";
import StoryBlock from "./StoryBlock";
import DecisionOverlay from "./DecisionOverlay";
import { Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface GameUIProps {
  storyLog: any[];
  onChoice: (choice: string) => void;
  isThinking: boolean; // <--- NEW PROP (Parent controls this)
}

export default function GameUI({
  storyLog,
  onChoice,
  isThinking,
}: GameUIProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showChoices, setShowChoices] = useState(false);

  // --- PIN TO BOTTOM LOGIC ---
  const pinToBottom = () => {
    if (scrollContainerRef.current) {
      const { scrollHeight, clientHeight } = scrollContainerRef.current;
      scrollContainerRef.current.scrollTop = scrollHeight - clientHeight;
    }
  };

  // 1. New Content Arrives?
  useEffect(() => {
    // Hide choices whenever log updates (User speaks OR AI speaks)
    setShowChoices(false);
    setTimeout(pinToBottom, 50);
  }, [storyLog.length]);

  // 2. Choices Appear? Push text up.
  useEffect(() => {
    if (showChoices) {
      let frames = 0;
      const interval = setInterval(() => {
        pinToBottom();
        frames++;
        if (frames > 20) clearInterval(interval);
      }, 20);
      return () => clearInterval(interval);
    }
  }, [showChoices]);

  // 3. Handle when typing finishes
  const handleTypingComplete = () => {
    // CRITICAL FIX: Only show choices if the current block HAS choices.
    // (User blocks have empty choices, so this won't trigger overlay for them)
    const currentBlock = storyLog[storyLog.length - 1];
    if (currentBlock.choices && currentBlock.choices.length > 0) {
      setShowChoices(true);
    }
  };

  return (
    <div className="relative h-full w-full">
      <div
        ref={scrollContainerRef}
        className="flex flex-col w-full max-w-lg mx-auto pt-6 px-6 overflow-y-auto h-full scrollbar-hide scroll-smooth"
      >
        {storyLog.map((block, index) => {
          const isLast = index === storyLog.length - 1;
          return (
            <StoryBlock
              key={index}
              data={block}
              isLast={isLast}
              onTypingComplete={isLast ? handleTypingComplete : () => {}}
              onUpdate={isLast ? pinToBottom : () => {}}
            />
          );
        })}

        {/* LOADING SPINNER (Controlled by Parent now) */}
        {isThinking && (
          <div className="flex justify-center py-8 opacity-50 animate-pulse">
            <div className="flex flex-col items-center">
              <Loader2 className="w-5 h-5 animate-spin text-[var(--foreground)] mb-2" />
              <span className="text-[10px] tracking-widest text-[var(--foreground)]">
                ANALYZING...
              </span>
            </div>
          </div>
        )}

        {/* SPACER */}
        <motion.div
          initial={{ height: "50px" }}
          animate={{ height: showChoices ? "35vh" : "50px" }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="w-full flex-shrink-0"
        />
      </div>

      <AnimatePresence>
        {showChoices && !isThinking && (
          <DecisionOverlay
            choices={storyLog[storyLog.length - 1].choices}
            onChoice={onChoice}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
