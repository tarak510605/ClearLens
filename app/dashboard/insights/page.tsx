"use client";

import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Activity, PieChart as PieIcon } from "lucide-react";
import { DemoTip } from "@/components/demo/demo-tip";
import { Counter } from "@/components/ui/counter";
import {
  FeatureUsageChart,
  PermissionChangesChart,
  ConfidenceTrendChart,
  PrivacyActionsChart,
} from "@/components/dashboard/insight-charts";
import { transparencyScore } from "@/data/insights";

const kpis = [
  { label: "Transparency Score", value: transparencyScore, suffix: "/100", color: "text-google-blue" },
  { label: "User Confidence", value: 80, suffix: "%", color: "text-google-yellow" },
  { label: "Privacy actions taken", value: 19, suffix: "", color: "text-google-green" },
  { label: "Support tickets", value: 15, prefix: "−", suffix: "%", color: "text-google-red" },
];

function ChartCard({
  title,
  subtitle,
  icon: Icon,
  delay = 0,
  children,
}: {
  title: string;
  subtitle: string;
  icon: typeof TrendingUp;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="rounded-3xl border border-ink-100/70 bg-white p-6 shadow-card"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-soft">
          <Icon className="h-4 w-4 text-ink-500" />
        </div>
        <div>
          <h3 className="font-semibold tracking-tight text-ink-900">{title}</h3>
          <p className="text-xs text-ink-500">{subtitle}</p>
        </div>
      </div>
      {children}
    </motion.div>
  );
}

export default function InsightsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-google-blue">Transparency Insights</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
          Trust, measured over time
        </h1>
        <p className="mt-2 max-w-2xl text-ink-500">
          How transparency features translate into real engagement and confidence — the north-star
          view for the ClearLens proposal.
        </p>
      </div>

      <DemoTip>
        These are the success metrics from the proposal: transparency review completion, dashboard
        engagement, and a measurable drop in privacy support tickets.
      </DemoTip>

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-3xl border border-ink-100/70 bg-white p-5 shadow-card"
          >
            <p className={`text-3xl font-semibold tracking-tight ${k.color}`}>
              {k.prefix}
              <Counter value={k.value} />
              {k.suffix}
            </p>
            <p className="mt-1 text-sm text-ink-500">{k.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard
          title="AI Feature Usage"
          subtitle="AI actions per feature · last 30 days"
          icon={Activity}
        >
          <FeatureUsageChart />
        </ChartCard>

        <ChartCard
          title="Transparency & Confidence"
          subtitle="Scores trending up month over month"
          icon={TrendingUp}
          delay={0.05}
        >
          <ConfidenceTrendChart />
        </ChartCard>

        <ChartCard
          title="Permission Changes"
          subtitle="Users actively shaping their controls"
          icon={ShieldCheck}
          delay={0.1}
        >
          <PermissionChangesChart />
        </ChartCard>

        <ChartCard
          title="Privacy Actions"
          subtitle="How users engage with their AI data"
          icon={PieIcon}
          delay={0.15}
        >
          <PrivacyActionsChart />
        </ChartCard>
      </div>
    </div>
  );
}
