"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Pause,
  Play,
  Trash2,
  Cpu,
  Database,
  Timer,
  Heart,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  SlidersHorizontal,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DeleteDialog } from "@/components/features/delete-dialog";
import { DemoTip } from "@/components/demo/demo-tip";
import { useApp } from "@/components/providers/app-provider";
import { getIcon } from "@/lib/icons";
import { colorTokens, cn } from "@/lib/utils";
import type { AiFeature } from "@/types";

const impactTone: Record<AiFeature["privacyImpact"], "green" | "yellow" | "red"> = {
  Low: "green",
  Medium: "yellow",
  Higher: "red",
};

export function FeatureDetail({ base }: { base: AiFeature }) {
  const { features, toggleFeatureStatus } = useApp();
  const feature = features.find((f) => f.id === base.id) ?? base;
  const [deleteOpen, setDeleteOpen] = useState(false);

  const Icon = getIcon(feature.icon);
  const tokens = colorTokens[feature.color];
  const paused = feature.status === "paused";

  const facts = [
    { icon: Cpu, label: "AI model", value: feature.aiModel },
    { icon: Database, label: "Data used", value: feature.dataUsed },
    { icon: Timer, label: "Retention", value: feature.retention },
    { icon: Heart, label: "User benefit", value: feature.userBenefit },
  ];

  return (
    <div className="space-y-8">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition-colors hover:text-ink-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to dashboard
      </Link>

      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden rounded-3xl border border-ink-100/70 bg-white shadow-card"
      >
        <div className={cn("flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:p-8", tokens.softBg)}>
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white shadow-soft">
            <Icon className={cn("h-8 w-8", tokens.text)} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-tight text-ink-900">{feature.name}</h1>
              <Badge tone={paused ? "neutral" : "green"} dot>
                {paused ? "Paused" : "Active"}
              </Badge>
            </div>
            <p className="mt-1 text-ink-700">{feature.tagline}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink-500">
              <Badge tone={impactTone[feature.privacyImpact]}>
                {feature.privacyImpact} privacy impact
              </Badge>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                Last activity {feature.lastActivity.toLowerCase()}
              </span>
              <span>· {feature.itemsAffected.toLocaleString()} items</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-7 sm:flex-row sm:p-8">
          <Button variant={paused ? "primary" : "outline"} onClick={() => toggleFeatureStatus(feature.id)}>
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            {paused ? "Resume feature" : "Pause feature"}
          </Button>
          <Link href="/dashboard/permissions">
            <Button variant="outline">
              <SlidersHorizontal className="h-4 w-4" />
              Manage permissions
            </Button>
          </Link>
          <Button variant="danger" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" />
            Delete AI data
          </Button>
        </div>
      </motion.div>

      <DemoTip>
        AI explanations are shown contextually. Purpose, data, retention and controls live together —
        so consent is meaningful, not generic.
      </DemoTip>

      {/* Overview + purpose */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-3xl border border-ink-100/70 bg-white p-7 shadow-card lg:col-span-2">
          <h2 className="text-lg font-semibold tracking-tight text-ink-900">Overview</h2>
          <p className="mt-3 leading-relaxed text-ink-700">{feature.overview}</p>
          <div className="mt-6 rounded-2xl bg-surface-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">Purpose</p>
            <p className="mt-2 text-ink-700">{feature.purpose}</p>
          </div>
        </section>

        <section className="space-y-3">
          {facts.map((f) => (
            <div
              key={f.label}
              className="rounded-2xl border border-ink-100/70 bg-white p-4 shadow-soft"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-300">
                <f.icon className="h-4 w-4" />
                {f.label}
              </div>
              <p className="mt-1.5 text-sm leading-snug text-ink-700">{f.value}</p>
            </div>
          ))}
        </section>
      </div>

      {/* Benefits / Risks */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-ink-100/70 bg-white p-7 shadow-card">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-google-green" />
            <h2 className="text-lg font-semibold tracking-tight text-ink-900">Benefits</h2>
          </div>
          <ul className="mt-4 space-y-3">
            {feature.benefits.map((b) => (
              <li key={b} className="flex gap-3 text-sm text-ink-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-google-green" />
                {b}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-ink-100/70 bg-white p-7 shadow-card">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-google-yellow" />
            <h2 className="text-lg font-semibold tracking-tight text-ink-900">Potential risks</h2>
          </div>
          <ul className="mt-4 space-y-3">
            {feature.risks.map((r) => (
              <li key={r} className="flex gap-3 text-sm text-ink-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-google-yellow" />
                {r}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Controls */}
      <section className="rounded-3xl border border-ink-100/70 bg-white p-7 shadow-card">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-google-blue" />
          <h2 className="text-lg font-semibold tracking-tight text-ink-900">Your controls</h2>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {feature.controls.map((c) => (
            <div key={c} className="rounded-2xl bg-surface-soft p-4 text-sm text-ink-700">
              {c}
            </div>
          ))}
        </div>
      </section>

      <DeleteDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        targets={[feature]}
        scope="feature"
      />
    </div>
  );
}
