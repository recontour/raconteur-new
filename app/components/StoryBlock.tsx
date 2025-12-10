"use client";

import { useState, useEffect } from "react";
import Typewriter from "./Typewriter";

interface StoryData {
  narrative: string;
  dialogue: string;
  speaker: string;
  isUser?: boolean; // New flag
}

interface StoryBlockProps {
  data: StoryData;
  isLast: boolean;
  onTypingComplete: () => void;
  onUpdate: () => void;
}

export default function StoryBlock({
  data,
  isLast,
  onTypingComplete,
  onUpdate,
}: StoryBlockProps) {
  const isUser = data.isUser;

  // If it's a User message, mark everything as "Done" immediately
  const [narrativeDone, setNarrativeDone] = useState(
    isUser || !data.narrative || !isLast
  );
  const [dialogueDone, setDialogueDone] = useState(isUser || !isLast);

  const hasNarrative = data.narrative && data.narrative.length > 0;

  // SAFETY TRIGGER: If it's a user message, tell the parent we are done instantly
  useEffect(() => {
    if (isUser && isLast) {
      // Small timeout to let the DOM render first, then scroll
      setTimeout(() => {
        onTypingComplete();
        onUpdate();
      }, 50);
    }
  }, [isUser, isLast, onTypingComplete, onUpdate]);

  return (
    <div
      className={`flex flex-col border-b border-zinc-900/50 pb-1 last:border-0 last:pb-0 mb-1 ${
        isUser ? "opacity-100" : ""
      }`}
    >
      {/* 1. NARRATIVE */}
      {hasNarrative && (
        <div className="border-l-2 border-zinc-800 pl-4 mb-4">
          <p className="font-serif text-base leading-relaxed text-[var(--foreground)] italic">
            {!isUser && isLast && !narrativeDone ? (
              <Typewriter
                text={data.narrative}
                speed={60}
                onComplete={() => setNarrativeDone(true)}
                onCharTyped={onUpdate}
              />
            ) : (
              <span>{data.narrative}</span>
            )}
          </p>
        </div>
      )}

      {/* 2. DIALOGUE */}
      {/* User messages align RIGHT, Characters align LEFT */}
      <div
        className={`flex flex-col ${
          isUser ? "items-end text-right" : "items-start text-left"
        } mt-2 min-h-[40px]`}
      >
        {narrativeDone && (
          <>
            <span className="text-xs tracking-[0.3em] text-zinc-500 uppercase mb-2 block">
              {data.speaker}
            </span>

            {/* User text is italic/dimmed slightly to differentiate from Game Text */}
            <h2
              className={`text-sm font-medium ${
                isUser
                  ? "text-[var(--foreground)] italic opacity-80"
                  : "text-theme-accent"
              }`}
            >
              {!isUser && isLast && !dialogueDone ? (
                <Typewriter
                  text={`"${data.dialogue}"`}
                  speed={80}
                  onComplete={() => {
                    setDialogueDone(true);
                    onTypingComplete();
                  }}
                  onCharTyped={onUpdate}
                />
              ) : (
                <span>"{data.dialogue}"</span>
              )}
            </h2>
          </>
        )}
      </div>
    </div>
  );
}
