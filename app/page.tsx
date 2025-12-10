"use client";

import { useState, useEffect } from "react";
import SlowFade from "./components/SlowFade";
import DetectiveCard from "./components/DetectiveCard";
import GameUI from "./components/GameUI";
import Header from "./components/Header";
import Typewriter from "./components/Typewriter";
import { Search, Brain, Loader2 } from "lucide-react";
import { startGame, continueGame } from "./actions";

export default function Home() {
  const [view, setView] = useState<"selection" | "loading" | "game">(
    "selection"
  );

  // Game Data States
  const [storyLog, setStoryLog] = useState<any[]>([]);
  const [aiHistory, setAiHistory] = useState<any[]>([]);
  const [currentTitle, setCurrentTitle] = useState("");
  const [detectiveName, setDetectiveName] = useState("");

  // UI States
  const [isThinking, setIsThinking] = useState(false);
  const [startTyping, setStartTyping] = useState(false); // Triggers the intro text
  const [introDone, setIntroDone] = useState(false); // Triggers the buttons

  // 1. INTRO SEQUENCER: Triggers typing 2.5s after load
  useEffect(() => {
    if (view === "selection") {
      const timer = setTimeout(() => {
        setStartTyping(true);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  // 2. LOAD SAVE: Hydrate from LocalStorage on mount
  useEffect(() => {
    const savedLog = localStorage.getItem("detective_storyLog");
    const savedAi = localStorage.getItem("detective_aiHistory");
    const savedTitle = localStorage.getItem("detective_title");
    const savedName = localStorage.getItem("detective_name");

    if (savedLog && savedAi) {
      setStoryLog(JSON.parse(savedLog));
      setAiHistory(JSON.parse(savedAi));
      if (savedTitle) setCurrentTitle(savedTitle);
      if (savedName) setDetectiveName(savedName);
      setView("game");
    }
  }, []);

  // 3. AUTO SAVE: Persist to LocalStorage on change
  useEffect(() => {
    if (storyLog.length > 0) {
      localStorage.setItem("detective_storyLog", JSON.stringify(storyLog));
      localStorage.setItem("detective_aiHistory", JSON.stringify(aiHistory));
      localStorage.setItem("detective_title", currentTitle);
      localStorage.setItem("detective_name", detectiveName);
    }
  }, [storyLog, aiHistory, currentTitle, detectiveName]);

  // --- HANDLER: START GAME ---
  const handleStart = async (detective: string) => {
    // Reset everything
    localStorage.clear();
    setStoryLog([]);
    setAiHistory([]);

    // Set Metadata
    const title = detective.includes("Holmes")
      ? "The Hound of the Baskervilles"
      : "The Murder of Roger Ackroyd";
    setCurrentTitle(title);
    setDetectiveName(detective);

    // Show Loader
    setView("loading");

    // Call API
    const data = await startGame(detective);

    if (data) {
      setStoryLog([data]);
      setAiHistory([
        { role: "system", content: `Start of story for ${detective}` },
        { role: "assistant", content: JSON.stringify(data) },
      ]);
      setView("game");
    } else {
      setView("selection"); // Fail safe
    }
  };

  // --- HANDLER: USER CHOICE (The Crash-Proof Loop) ---
  const handleChoice = async (choiceText: string) => {
    // 1. Show User Message Instantly (isUser: true skips animation)
    const userBlock = {
      narrative: "",
      dialogue: choiceText,
      speaker: "You",
      choices: [],
      isUser: true,
    };
    setStoryLog((prev) => [...prev, userBlock]);

    // 2. Start Loading
    setIsThinking(true);

    try {
      // 3. Update History & Call API
      const newAiHistory = [
        ...aiHistory,
        { role: "user", content: choiceText },
      ];
      setAiHistory(newAiHistory);

      const nextScene = await continueGame(newAiHistory, choiceText);

      // 4. Show AI Response
      if (nextScene) {
        setStoryLog((prev) => [...prev, nextScene]);
        setAiHistory((prev) => [
          ...prev,
          { role: "assistant", content: JSON.stringify(nextScene) },
        ]);
      }
    } catch (error) {
      console.error("Game Loop Error:", error);
    } finally {
      // 5. Always stop loading
      setIsThinking(false);
    }
  };

  // --- HANDLER: BACK BUTTON ---
  const handleBack = () => {
    if (confirm("Return to case files?")) {
      setView("selection");
      setCurrentTitle("");
      // Reset intro animation
      setStartTyping(false);
      setIntroDone(false);
    }
  };

  return (
    <main className="h-dvh w-screen bg-[var(--background)] transition-colors duration-500 overflow-hidden relative flex flex-col">
      <div className="noir-grain" />

      {/* HEADER */}
      <Header
        title={view === "game" ? currentTitle : ""}
        onBack={view === "game" ? handleBack : undefined}
      />

      <div className="flex-1 w-full h-full pt-16">
        {/* VIEW: SELECTION MENU */}
        {view === "selection" && (
          <div className="h-full flex flex-col items-center pt-24 px-8 max-w-md mx-auto relative z-10">
            {/* Title Fades In First */}
            <SlowFade>
              <h1 className="text-4xl md:text-5xl font-serif tracking-[0.2em] text-theme-accent mb-8 text-center drop-shadow-2xl">
                THE CASE FILES
              </h1>
            </SlowFade>

            {/* Typewriter Starts after 2.5s */}
            <div className="mb-12 text-center w-full min-h-[60px]">
              {startTyping && (
                <p className="font-serif text-lg text-[var(--foreground)] italic leading-relaxed opacity-80">
                  <Typewriter
                    text="The ink is fresh. The game is afoot. Whose story shall we write today?"
                    speed={50}
                    onComplete={() => setIntroDone(true)}
                  />
                </p>
              )}
            </div>

            {/* Buttons Fade In Last */}
            {introDone && (
              <SlowFade>
                <div className="flex flex-col w-full gap-5">
                  <DetectiveCard
                    name="Sherlock Holmes"
                    role="The Science of Deduction"
                    Icon={Search}
                    onClick={() => handleStart("Sherlock Holmes")}
                  />
                  <DetectiveCard
                    name="Hercule Poirot"
                    role="The Psychology of Crime"
                    Icon={Brain}
                    onClick={() => handleStart("Hercule Poirot")}
                  />
                </div>
              </SlowFade>
            )}
          </div>
        )}

        {/* VIEW: LOADING */}
        {view === "loading" && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[var(--background)]">
            <Loader2 className="w-8 h-8 text-[var(--foreground)] animate-spin duration-[3000ms]" />
            <p className="mt-4 text-xs tracking-widest text-[var(--foreground)] animate-pulse">
              OPENING FILE...
            </p>
          </div>
        )}

        {/* VIEW: GAMEPLAY */}
        {view === "game" && (
          <GameUI
            storyLog={storyLog}
            onChoice={handleChoice}
            isThinking={isThinking}
          />
        )}
      </div>
    </main>
  );
}
