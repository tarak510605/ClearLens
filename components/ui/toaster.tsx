"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, AlertTriangle, ShieldAlert, X } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import type { Toast } from "@/components/providers/app-provider";

const config: Record<
  Toast["variant"],
  { icon: typeof Info; color: string; ring: string }
> = {
  success: { icon: CheckCircle2, color: "text-google-green", ring: "ring-google-green/20" },
  info: { icon: Info, color: "text-google-blue", ring: "ring-google-blue/20" },
  warning: { icon: AlertTriangle, color: "text-google-yellow", ring: "ring-google-yellow/20" },
  danger: { icon: ShieldAlert, color: "text-google-red", ring: "ring-google-red/20" },
};

export function Toaster() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[120] flex w-full max-w-sm flex-col gap-3">
      <AnimatePresence>
        {toasts.map((t) => {
          const { icon: Icon, color, ring } = config[t.variant];
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-2xl border border-ink-100/60 bg-white p-4 shadow-float ring-1 ${ring}`}
            >
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${color}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink-900">{t.title}</p>
                {t.description && (
                  <p className="mt-0.5 text-xs leading-snug text-ink-500">{t.description}</p>
                )}
              </div>
              <button
                onClick={() => dismissToast(t.id)}
                aria-label="Dismiss notification"
                className="rounded-full p-1 text-ink-300 transition-colors hover:bg-surface-muted hover:text-ink-500"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
