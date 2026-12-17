"use client";

import { EMOTION_META } from "@/lib/sampleData";
import { EmotionCategory } from "@/lib/types";

interface EmotionBadgeProps {
  emotion: EmotionCategory;
  size?: "sm" | "md";
}

export function EmotionBadge({ emotion, size = "sm" }: EmotionBadgeProps) {
  const meta = EMOTION_META[emotion];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${
        meta.badgeClass
      } ${size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm"}`}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: meta.color }}
      />
      {emotion}
    </span>
  );
}
