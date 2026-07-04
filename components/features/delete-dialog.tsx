"use client";

import { useState } from "react";
import { Trash2, ShieldAlert, Check } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/providers/app-provider";
import { getIcon } from "@/lib/icons";
import { colorTokens, cn } from "@/lib/utils";
import type { AiFeature } from "@/types";

interface DeleteDialogProps {
  open: boolean;
  onClose: () => void;
  /** Features whose AI data will be affected. */
  targets: AiFeature[];
  /** Whole-account erase vs single feature. */
  scope: "feature" | "all";
}

export function DeleteDialog({ open, onClose, targets, scope }: DeleteDialogProps) {
  const { addToast } = useApp();
  const [confirmed, setConfirmed] = useState(false);
  const [done, setDone] = useState(false);

  const handleDelete = () => {
    setDone(true);
    addToast({
      title: scope === "all" ? "AI data deletion started" : `${targets[0]?.name} AI data deleted`,
      description:
        "Your photos are untouched. AI-generated data is being erased and features reset.",
      variant: "danger",
    });
    setTimeout(() => {
      setDone(false);
      setConfirmed(false);
      onClose();
    }, 1400);
  };

  const totalItems = targets.reduce((s, t) => s + t.itemsAffected, 0);

  return (
    <Dialog open={open} onClose={onClose} labelledBy="delete-title">
      <div className="p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-google-redSoft">
          <ShieldAlert className="h-6 w-6 text-google-red" />
        </div>
        <h2 id="delete-title" className="mt-4 text-2xl font-semibold tracking-tight text-ink-900">
          {scope === "all" ? "Delete all AI data?" : `Delete ${targets[0]?.name} AI data?`}
        </h2>
        <p className="mt-2 leading-relaxed text-ink-700">
          Your original photos and albums stay exactly as they are. This only erases the AI-generated
          data listed below.
        </p>

        <div className="mt-5 rounded-2xl border border-ink-100 bg-surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">
            What happens
          </p>
          <ul className="mt-3 space-y-2 text-sm text-ink-700">
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-google-green" />
              AI-generated data (embeddings, indexes, groups) is permanently erased.
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-google-green" />
              Photos, videos and albums are <span className="font-medium">not</span> deleted.
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-google-green" />
              Features can be turned back on any time — they’ll simply re-learn.
            </li>
          </ul>
        </div>

        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-300">
            Affected AI features · ~{totalItems.toLocaleString()} items
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {targets.map((t) => {
              const Icon = getIcon(t.icon);
              const c = colorTokens[t.color];
              return (
                <span
                  key={t.id}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium",
                    c.softBg,
                    c.text,
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {t.name}
                </span>
              );
            })}
          </div>
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-ink-100 p-4">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-0.5 h-5 w-5 accent-google-red"
          />
          <span className="text-sm text-ink-700">
            I understand this permanently erases the AI data above. My photos remain safe.
          </span>
        </label>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
          <Button
            variant="danger"
            disabled={!confirmed || done}
            onClick={handleDelete}
            className="flex-1"
          >
            {done ? (
              <>
                <Check className="h-4 w-4" />
                Deleted
              </>
            ) : (
              <>
                <Trash2 className="h-4 w-4" />
                Delete AI data
              </>
            )}
          </Button>
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
