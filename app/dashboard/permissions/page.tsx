"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Info, Sparkles, CheckCircle2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { DemoTip } from "@/components/demo/demo-tip";
import { useApp } from "@/components/providers/app-provider";
import { getIcon } from "@/lib/icons";
import { colorTokens, cn } from "@/lib/utils";

export default function PermissionsPage() {
  const { permissionGroups, togglePermission, permissionsReviewed, markPermissionsReviewed, addToast } =
    useApp();

  const total = permissionGroups.reduce((s, g) => s + g.permissions.length, 0);
  const enabled = permissionGroups.reduce(
    (s, g) => s + g.permissions.filter((p) => p.enabled).length,
    0,
  );

  const handleReview = () => {
    markPermissionsReviewed();
    addToast({
      title: "Permissions reviewed",
      description: "Nice — reviewing your controls raises your Transparency Score.",
      variant: "success",
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-google-blue">Permissions Center</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Decide how AI serves you
          </h1>
          <p className="mt-2 max-w-2xl text-ink-500">
            Meaningful, feature-level consent — not one generic switch. Every control shows its
            privacy impact and its benefit.
          </p>
        </div>
        <div className="shrink-0 rounded-2xl border border-ink-100/70 bg-white px-5 py-3 text-center shadow-soft">
          <p className="text-2xl font-semibold text-ink-900">
            {enabled}
            <span className="text-ink-300">/{total}</span>
          </p>
          <p className="text-xs text-ink-500">controls enabled</p>
        </div>
      </div>

      <DemoTip>
        Feature-level controls provide meaningful consent instead of a single all-or-nothing privacy
        setting — users keep the value they want and drop what they don’t.
      </DemoTip>

      <div className="space-y-5">
        {permissionGroups.map((group, gi) => {
          const Icon = getIcon(group.icon);
          const tokens = colorTokens[group.color];
          return (
            <motion.section
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.06 }}
              className="overflow-hidden rounded-3xl border border-ink-100/70 bg-white shadow-card"
            >
              <div className="flex items-center gap-3 border-b border-ink-100/70 p-5">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-2xl", tokens.softBg)}>
                  <Icon className={cn("h-5 w-5", tokens.text)} />
                </div>
                <h2 className="text-lg font-semibold tracking-tight text-ink-900">{group.title}</h2>
              </div>

              <div className="divide-y divide-ink-100/70">
                {group.permissions.map((p) => (
                  <div key={p.id} className="flex items-start justify-between gap-4 p-5">
                    <div className="min-w-0">
                      <p className="font-medium text-ink-900">{p.label}</p>
                      <p className="mt-1 text-sm text-ink-500">{p.explanation}</p>
                      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:gap-6">
                        <span className="inline-flex items-start gap-1.5 text-xs text-ink-500">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-google-yellow" />
                          <span>
                            <span className="font-medium text-ink-700">Privacy:</span>{" "}
                            {p.privacyImpact}
                          </span>
                        </span>
                        <span className="inline-flex items-start gap-1.5 text-xs text-ink-500">
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-google-green" />
                          <span>
                            <span className="font-medium text-ink-700">Benefit:</span> {p.benefit}
                          </span>
                        </span>
                      </div>
                    </div>
                    <Switch
                      checked={p.enabled}
                      onChange={() => togglePermission(group.id, p.id)}
                      label={`Toggle ${p.label}`}
                    />
                  </div>
                ))}
              </div>
            </motion.section>
          );
        })}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-ink-100/70 bg-surface-soft p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 text-google-green" />
          <div>
            <h3 className="font-semibold text-ink-900">
              {permissionsReviewed ? "Permissions reviewed" : "Review your permissions"}
            </h3>
            <p className="text-sm text-ink-500">
              Confirming your controls keeps your Transparency Score high.
            </p>
          </div>
        </div>
        <Button variant={permissionsReviewed ? "outline" : "primary"} onClick={handleReview}>
          {permissionsReviewed ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Reviewed
            </>
          ) : (
            "Mark as reviewed"
          )}
        </Button>
      </div>
    </div>
  );
}
