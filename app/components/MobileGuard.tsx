"use client";

import { useState, useEffect, ReactNode } from "react";
import { Smartphone } from "lucide-react";

export default function MobileGuard({ children }: { children: ReactNode }) {
  const [isMobile, setIsMobile] = useState(true);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Function to check width
    const checkScreen = () => {
      // 500px is a safe bet for modern large phones
      const mobile = window.innerWidth <= 500;
      setIsMobile(mobile);
      setChecking(false);
    };

    // Check on load
    checkScreen();

    // Check on resize (in case they rotate or resize window)
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  if (checking) return null; // Prevent flash while checking

  if (!isMobile) {
    return (
      <div className="fixed inset-0 bg-black text-zinc-400 flex flex-col items-center justify-center p-8 text-center z-[9999]">
        <Smartphone className="w-16 h-16 mb-6 text-zinc-600 animate-pulse" />
        <h1 className="text-2xl font-serif tracking-widest text-white mb-4">
          MOBILE EXPERIENCE ONLY
        </h1>
        <p className="text-sm leading-relaxed max-w-md">
          This story is designed to be held in your hands.
          <br />
          Please open this link on your phone.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
