"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Trash2, ShieldCheck, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeleteDialog } from "@/components/features/delete-dialog";
import { DemoTip } from "@/components/demo/demo-tip";
import { useApp } from "@/components/providers/app-provider";
import { getIcon } from "@/lib/icons";
import { colorTokens, cn } from "@/lib/utils";
import type { AiFeature } from "@/types";

export default function DeletePage() {
  const { features } = useApp();
  const [open, setOpen] = useState(false);
  const [targets, setTargets] = useState<AiFeature[]>(features);
  const [scope, setScope] = useState<"feature" | "all">("all");

  const openAll = () => {
    setTargets(features);
    setScope("all");
    setOpen(true);
  };
  const openOne = (f: AiFeature) => {
    setTargets([f]);
    setScope("feature");
    setOpen(true);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-google-red">Delete AI Data</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
          Erase AI data, keep your photos
        </h1>
        <p className="mt-2 max-w-2xl text-ink-500">
          Deleting AI data resets what the AI has learned. It never touches your original photos,
          videos or albums.
        </p>
      </div>

      <DemoTip>
        A clear, reversible erase path — with a preview of exactly what’s affected — is what makes
        the “right to be forgotten” feel safe instead of scary.
      </DemoTip>

      {/* Reassurance banner */}
      <div className="flex items-start gap-4 rounded-3xl border border-google-green/20 bg-google-greenSoft/50 p-6">
        <ImageIcon className="mt-0.5 h-6 w-6 shrink-0 text-google-green" />
        <div>
          <h2 className="font-semibold text-ink-900">Your photos are always safe</h2>
          <p className="mt-1 text-sm text-ink-700">
            This screen only removes AI-generated data — facial embeddings, search indexes, location
            clusters and generated Memories. Your library stays exactly as it is.
          </p>
        </div>
      </div>

      {/* Per-feature list */}
      <div>
        <h2 className="mb-4 text-lg font-semibold tracking-tight text-ink-900">
          Delete data for a single feature
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {features.map((f, i) => {
            const Icon = getIcon(f.icon);
            const tokens = colorTokens[f.color];
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between gap-4 rounded-2xl border border-ink-100/70 bg-white p-4 shadow-soft"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-2xl", tokens.softBg)}>
                    <Icon className={cn("h-5 w-5", tokens.text)} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink-900">{f.name}</p>
                    <p className="truncate text-xs text-ink-500">
                      ~{f.itemsAffected.toLocaleString()} AI items
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={() => openOne(f)}>
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Delete all */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-google-red/20 bg-google-redSoft/40 p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 text-google-red" />
          <div>
            <h3 className="font-semibold text-ink-900">Delete all AI data</h3>
            <p className="text-sm text-ink-500">
              Reset every AI feature at once. You can always turn features back on later.
            </p>
          </div>
        </div>
        <Button variant="danger" onClick={openAll}>
          <Trash2 className="h-4 w-4" />
          Delete all AI data
        </Button>
      </div>

      <DeleteDialog open={open} onClose={() => setOpen(false)} targets={targets} scope={scope} />
    </div>
  );
}
