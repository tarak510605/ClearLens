"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ScanFace, Search, MapPin, SlidersHorizontal } from "lucide-react";
import { DemoTip } from "@/components/demo/demo-tip";
import { timelineEvents } from "@/data/timeline";
import { getFeature } from "@/data/features";
import type { TimelineEvent } from "@/types";
import { colorTokens } from "@/lib/utils";

const typeConfig: Record<
  TimelineEvent["type"],
  { icon: typeof Sparkles; color: "blue" | "green" | "yellow" | "red" }
> = {
  memory: { icon: Sparkles, color: "blue" },
  faces: { icon: ScanFace, color: "blue" },
  search: { icon: Search, color: "yellow" },
  location: { icon: MapPin, color: "green" },
  permission: { icon: SlidersHorizontal, color: "red" },
};

const groups: TimelineEvent["group"][] = ["Today", "Yesterday", "This Week"];

export default function TimelinePage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-google-blue">AI Activity Timeline</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
          Everything AI did, in order
        </h1>
        <p className="mt-2 max-w-2xl text-ink-500">
          A transparent log of AI decisions and actions across Google Photos — including changes you
          made yourself.
        </p>
      </div>

      <DemoTip>
        A visible activity log turns AI from a black box into something users can audit — the
        foundation of trust.
      </DemoTip>

      <div className="space-y-10">
        {groups.map((group) => {
          const events = timelineEvents.filter((e) => e.group === group);
          if (!events.length) return null;
          return (
            <section key={group}>
              <div className="mb-4 flex items-center gap-3">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-300">
                  {group}
                </h2>
                <span className="h-px flex-1 bg-ink-100" />
              </div>

              <ol className="relative ml-3 space-y-4 border-l-2 border-ink-100 pl-6">
                {events.map((e, i) => {
                  const { icon: Icon, color } = typeConfig[e.type];
                  const tokens = colorTokens[color];
                  const slug = getFeature(e.featureId)?.slug ?? e.featureId;
                  return (
                    <motion.li
                      key={e.id}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: i * 0.06 }}
                      className="relative"
                    >
                      <span
                        className={`absolute -left-[35px] flex h-7 w-7 items-center justify-center rounded-full border-2 border-white ${tokens.softBg}`}
                      >
                        <Icon className={`h-3.5 w-3.5 ${tokens.text}`} />
                      </span>
                      <Link
                        href={`/dashboard/features/${slug}`}
                        className="block rounded-2xl border border-ink-100/70 bg-white p-4 shadow-soft transition-shadow hover:shadow-hover"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-medium text-ink-900">{e.title}</p>
                          <span className="shrink-0 text-xs text-ink-300">{e.time}</span>
                        </div>
                        <p className="mt-1 text-sm text-ink-500">{e.description}</p>
                      </Link>
                    </motion.li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
