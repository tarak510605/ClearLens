"use client";

import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/use-count-up";
import { colorTokens, scoreColor } from "@/lib/utils";

interface ScoreRingProps {
  score: number; // 0 - 100
  size?: number;
  stroke?: number;
  label?: string;
}

export function ScoreRing({ score, size = 176, stroke = 14, label = "Transparency Score" }: ScoreRingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const color = scoreColor(score);
  const hex = colorTokens[color].hex;
  const animated = useCountUp(score, 1400);
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#f1f3f4"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={hex}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-5xl font-semibold tracking-tight text-ink-900">{animated}</span>
        <span className="text-xs font-medium uppercase tracking-wide text-ink-300">out of 100</span>
      </div>
    </div>
  );
}
