"use client";

import { Presentation } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";

export function DemoToggle({ compact = false }: { compact?: boolean }) {
  const { demoMode, toggleDemoMode } = useApp();
  return (
    <button
      onClick={toggleDemoMode}
      aria-pressed={demoMode}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all",
        demoMode
          ? "border-google-blue/30 bg-google-blueSoft text-google-blue shadow-soft"
          : "border-ink-100 bg-white text-ink-500 hover:border-ink-300 hover:text-ink-700",
      )}
    >
      <Presentation className="h-4 w-4" />
      {!compact && <span>Guided Demo</span>}
      <span
        className={cn(
          "ml-0.5 h-1.5 w-1.5 rounded-full transition-colors",
          demoMode ? "bg-google-green" : "bg-ink-100",
        )}
      />
    </button>
  );
}
