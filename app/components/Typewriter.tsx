"use client";

import { useState, useEffect, useRef } from "react";

interface TypewriterProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
  onCharTyped?: () => void;
}

export default function Typewriter({
  text,
  speed = 70,
  onComplete,
  onCharTyped,
}: TypewriterProps) {
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const hasCompleted = useRef(false);

  // 1. THE TIMER (Pure State Update Only)
  useEffect(() => {
    // Reset if text changes
    setDisplayedIndex(0);
    hasCompleted.current = false;

    const timer = setInterval(() => {
      setDisplayedIndex((prev) => {
        if (prev < text.length) {
          return prev + 1;
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  // 2. THE SIDE EFFECTS (Scroll & Complete)
  // We listen for changes to 'displayedIndex' here. This runs AFTER the render, which is safe.
  useEffect(() => {
    // If we haven't started yet, do nothing
    if (displayedIndex === 0) return;

    // If we are still typing...
    if (displayedIndex < text.length) {
      if (onCharTyped) onCharTyped(); // <--- Safe to call here
    }
    // If we just finished...
    else if (displayedIndex === text.length && !hasCompleted.current) {
      hasCompleted.current = true;
      if (onComplete) onComplete();
    }
  }, [displayedIndex, text.length, onCharTyped, onComplete]);

  return <span>{text.slice(0, displayedIndex)}</span>;
}
