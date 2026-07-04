"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Layers, ToggleRight, Activity, Trash2, ArrowRight } from "lucide-react";
import { TransparencyCard } from "@/components/dashboard/transparency-card";
import { FeatureCard } from "@/components/features/feature-card";
import { DeleteDialog } from "@/components/features/delete-dialog";
import { DemoTip } from "@/components/demo/demo-tip";
import { Counter } from "@/components/ui/counter";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/providers/app-provider";
import { useMounted } from "@/hooks/use-mounted";

export default function DashboardPage() {
  const { features } = useApp();
  const ready = useMounted(500);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const activeCount = features.filter((f) => f.status === "active").length;
  const itemsTotal = features.reduce((s, f) => s + f.itemsAffected, 0);

  const stats = [
    { icon: Layers, label: "AI features", value: features.length, color: "text-google-blue" },
    { icon: ToggleRight, label: "Active now", value: activeCount, color: "text-google-green" },
    { icon: Activity, label: "Items processed", value: itemsTotal, color: "text-google-yellow" },
    { icon: ShieldCheck, label: "Privacy actions", value: 19, color: "text-google-red" },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-medium text-google-blue"
        >
          ClearLens Dashboard
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-1 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl"
        >
          How AI works with your photos
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-2 max-w-2xl text-ink-500"
        >
          One clear view of every AI feature in Google Photos — what it does, the data it uses, and
          how to control it.
        </motion.p>
      </div>

      <DemoTip>
        This dashboard improves transparency without interrupting the user journey — it lives beside
        Google Photos, not buried in a privacy settings menu.
      </DemoTip>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-3xl border border-ink-100/70 bg-white p-5 shadow-card"
          >
            <s.icon className={`h-5 w-5 ${s.color}`} />
            <p className="mt-3 text-3xl font-semibold tracking-tight text-ink-900">
              <Counter value={s.value} />
            </p>
            <p className="text-sm text-ink-500">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Transparency score */}
      <TransparencyCard />

      {/* Feature cards */}
      <div>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-ink-900">Your AI features</h2>
            <p className="mt-1 text-sm text-ink-500">
              Each card explains status, data used, purpose and retention.
            </p>
          </div>
          <Link
            href="/dashboard/permissions"
            className="hidden text-sm font-medium text-google-blue hover:underline sm:inline"
          >
            Manage permissions →
          </Link>
        </div>

        {!ready ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-72 rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <FeatureCard key={f.id} feature={f} index={i} />
            ))}

            {/* Delete AI data tile */}
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: features.length * 0.06 }}
              whileHover={{ y: -4 }}
              onClick={() => setDeleteOpen(true)}
              className="flex h-full flex-col items-start rounded-3xl border border-dashed border-google-red/30 bg-google-redSoft/40 p-6 text-left transition-colors hover:bg-google-redSoft/70"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-soft">
                <Trash2 className="h-6 w-6 text-google-red" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink-900">
                Delete AI data
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">
                Erase all AI-generated data in one place. Your photos stay untouched.
              </p>
              <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-medium text-google-red">
                Review & delete
                <ArrowRight className="h-4 w-4" />
              </span>
            </motion.button>
          </div>
        )}
      </div>

      {/* Insights CTA */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-ink-100/70 bg-white p-6 shadow-card sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-ink-900">
            See your transparency trends
          </h3>
          <p className="mt-1 text-sm text-ink-500">
            Track AI usage, permission changes and confidence over time.
          </p>
        </div>
        <Link href="/dashboard/insights">
          <Button variant="secondary">
            View insights
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <DeleteDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        targets={features}
        scope="all"
      />
    </div>
  );
}
