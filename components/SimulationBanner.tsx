"use client";

import { Sparkles, Info } from "lucide-react";

interface SimulationBannerProps {
  compact?: boolean;
  message?: string;
}

export function SimulationBanner({
  compact = false,
  message = "All emotion predictions, confidence scores, and analytics displayed on this platform are simulated demonstration results generated locally in your browser. No real AI inference or server-side model execution occurs.",
}: SimulationBannerProps) {
  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
        <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
        <span>Simulated Demonstration Mode — Frontend Prototype</span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-2xl border border-violet-400/25 bg-gradient-to-r from-violet-600/15 via-indigo-600/10 to-cyan-500/15 px-4 py-3 text-sm text-slate-200 backdrop-blur-md">
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-500/20 text-cyan-300">
        <Info className="h-4 w-4" />
      </div>
      <div className="space-y-0.5">
        <p className="font-semibold text-white">
          Simulated Demonstration Results Only
        </p>
        <p className="text-xs leading-relaxed text-slate-300">{message}</p>
      </div>
    </div>
  );
}
