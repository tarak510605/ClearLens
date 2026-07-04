"use client";

import { motion } from "framer-motion";
import { cn, colorTokens } from "@/lib/utils";
import type { ColorKey } from "@/types";

interface ProgressProps {
  value: number; // 0 - 100
  color?: ColorKey;
  className?: string;
}

export function Progress({ value, color = "blue", className }: ProgressProps) {
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-surface-muted", className)}>
      <motion.div
        className={cn("h-full rounded-full", colorTokens[color].bg)}
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
}
