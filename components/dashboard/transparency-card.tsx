"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import { ScoreRing } from "@/components/dashboard/score-ring";
import { Progress } from "@/components/ui/progress";
import { transparencyFactors, transparencyScore } from "@/data/insights";
import { scoreColor } from "@/lib/utils";

export function TransparencyCard() {
  return (
    <div className="grid gap-6 rounded-3xl border border-ink-100/70 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
      <div className="flex flex-col items-center">
        <ScoreRing score={transparencyScore} />
        <span className="mt-4 rounded-full bg-surface-soft px-3 py-1 text-sm font-medium text-ink-500">
          Transparency Score
        </span>
      </div>

      <div>
        <h2 className="text-xl font-semibold tracking-tight text-ink-900">
          You’re building real trust
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-ink-500">
          Your score reflects how much you’ve reviewed and shaped how AI works with your photos.
          Complete the last step to reach the top band.
        </p>

        <div className="mt-5 space-y-4">
          {transparencyFactors.map((f, i) => {
            const pct = Math.round((f.score / f.max) * 100);
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-ink-700">
                    {f.done ? (
                      <CheckCircle2 className="h-4 w-4 text-google-green" />
                    ) : (
                      <Circle className="h-4 w-4 text-ink-300" />
                    )}
                    {f.label}
                  </span>
                  <span className="tabular-nums text-ink-500">
                    {f.score}/{f.max}
                  </span>
                </div>
                <Progress value={pct} color={scoreColor(pct)} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
