"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { cn } from "@/lib/utils";

interface DemoTipProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * A non-intrusive annotation shown only when Guided Demo mode is on.
 * Explains the product decision behind a screen or component.
 */
export function DemoTip({ children, className }: DemoTipProps) {
  const { demoMode } = useApp();
  return (
    <AnimatePresence>
      {demoMode && (
        <motion.aside
          initial={{ opacity: 0, y: -6, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -6, height: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={cn(
            "flex items-start gap-2.5 rounded-2xl border border-google-blue/20 bg-google-blueSoft/60 px-4 py-3 text-sm leading-snug text-google-blueDark",
            className,
          )}
        >
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-google-blue" />
          <p className="font-medium">{children}</p>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
