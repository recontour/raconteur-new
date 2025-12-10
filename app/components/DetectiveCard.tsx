"use client";

import { LucideIcon } from "lucide-react";

interface DetectiveCardProps {
  name: string;
  role: string;
  Icon: LucideIcon;
  onClick: () => void;
}

export default function DetectiveCard({
  name,
  role,
  Icon,
  onClick,
}: DetectiveCardProps) {
  return (
    <button onClick={onClick} className="detective-card group">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--foreground)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

      {/* Left: Icon */}
      <div className="p-4 border-r border-[var(--border)]">
        <Icon
          className="w-8 h-8 text-[var(--foreground)] opacity-70 group-hover:opacity-100 transition-opacity"
          strokeWidth={1.5}
        />
      </div>

      {/* Right: Text */}
      <div className="flex-1 flex flex-col items-start pl-2">
        <span className="card-title">{name.toUpperCase()}</span>
        <span className="text-[10px] text-[var(--foreground)] opacity-50 uppercase tracking-widest mt-1">
          {role}
        </span>
      </div>
    </button>
  );
}
