"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getIcon } from "@/lib/icons";
import { colorTokens, cn } from "@/lib/utils";
import type { AiFeature } from "@/types";

const impactTone: Record<AiFeature["privacyImpact"], "green" | "yellow" | "red"> = {
  Low: "green",
  Medium: "yellow",
  Higher: "red",
};

export function FeatureCard({ feature, index = 0 }: { feature: AiFeature; index?: number }) {
  const Icon = getIcon(feature.icon);
  const tokens = colorTokens[feature.color];
  const paused = feature.status === "paused";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
      whileHover={{ y: -4 }}
    >
      <Link
        href={`/dashboard/features/${feature.slug}`}
        className="group flex h-full flex-col rounded-3xl border border-ink-100/70 bg-white p-6 shadow-card transition-shadow hover:shadow-hover"
      >
        <div className="flex items-start justify-between">
          <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", tokens.softBg)}>
            <Icon className={cn("h-6 w-6", tokens.text)} />
          </div>
          <Badge tone={paused ? "neutral" : "green"} dot>
            {paused ? "Paused" : "Active"}
          </Badge>
        </div>

        <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink-900">{feature.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-500">{feature.purpose}</p>

        <dl className="mt-5 space-y-2.5 border-t border-ink-100/70 pt-4 text-sm">
          <div className="flex gap-3">
            <dt className="w-24 shrink-0 text-ink-300">Data used</dt>
            <dd className="text-ink-700">{feature.dataUsed}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-24 shrink-0 text-ink-300">Retention</dt>
            <dd className="text-ink-700">{feature.retention}</dd>
          </div>
          <div className="flex items-center gap-3">
            <dt className="w-24 shrink-0 text-ink-300">Privacy</dt>
            <dd>
              <Badge tone={impactTone[feature.privacyImpact]}>{feature.privacyImpact} impact</Badge>
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-google-blue">
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </Link>
    </motion.div>
  );
}
