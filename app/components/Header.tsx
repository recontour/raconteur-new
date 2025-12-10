"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, ArrowLeft } from "lucide-react";

interface HeaderProps {
  title?: string;
  onBack?: () => void;
}

export default function Header({ title, onBack }: HeaderProps) {
  const [theme, setTheme] = useState<"dark" | "paper">("dark");

  // Sync state with DOM on load
  useEffect(() => {
    const current = document.body.getAttribute("data-theme");
    if (current === "paper") setTheme("paper");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "paper" : "dark";
    setTheme(newTheme);
    // This is the magic switch
    document.body.setAttribute("data-theme", newTheme);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex items-center justify-between bg-gradient-to-b from-[var(--background)] to-transparent transition-colors duration-500">
      {/* Left: Back Button (Only shows if there is a title, implying we are in-game) */}
      <div className="w-10">
        {onBack && title && (
          <button
            onClick={onBack}
            className="p-2 text-[var(--foreground)] opacity-70 active:opacity-100"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Center: Title */}
      <div className="flex-1 text-center">
        {title && (
          <h1 className="font-serif text-sm tracking-[0.2em] uppercase text-theme-accent animate-fade-in opacity-90">
            {title}
          </h1>
        )}
      </div>

      {/* Right: Theme Toggle */}
      <div className="w-10 flex justify-end">
        <button
          onClick={toggleTheme}
          className="p-2 text-[var(--foreground)] transition-transform active:rotate-180"
        >
          {theme === "dark" ? (
            <Sun className="w-6 h-6" />
          ) : (
            <Moon className="w-6 h-6" />
          )}
        </button>
      </div>
    </header>
  );
}
