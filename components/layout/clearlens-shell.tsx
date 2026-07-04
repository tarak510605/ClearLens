"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, LayoutDashboard, Clock, SlidersHorizontal, BarChart3 } from "lucide-react";
import { ClearLensWordmark } from "@/components/brand/logos";
import { DemoToggle } from "@/components/demo/demo-toggle";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/timeline", label: "Timeline", icon: Clock },
  { href: "/dashboard/permissions", label: "Permissions", icon: SlidersHorizontal },
  { href: "/dashboard/insights", label: "Insights", icon: BarChart3 },
];

export function ClearLensShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-surface-soft">
      <header className="sticky top-0 z-40 glass border-b border-ink-100/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/photos"
              className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-ink-500 transition-colors hover:bg-surface-muted hover:text-ink-700 sm:inline-flex"
            >
              <ArrowLeft className="h-4 w-4" />
              Photos
            </Link>
            <Link href="/dashboard" aria-label="ClearLens home">
              <ClearLensWordmark />
            </Link>
          </div>
          <DemoToggle />
        </div>

        <nav className="mx-auto max-w-6xl px-2 sm:px-6">
          <div className="flex items-center gap-1 overflow-x-auto pb-px">
            {nav.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-2 whitespace-nowrap rounded-t-lg px-4 py-3 text-sm font-medium transition-colors",
                    active ? "text-google-blue" : "text-ink-500 hover:text-ink-900",
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-google-blue"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">{children}</main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-4 sm:px-6">
        <p className="text-xs text-ink-300">
          ClearLens · Conceptual product proposal · Prepared by Tarak Reddy · Not an official Google
          product.
        </p>
      </footer>
    </div>
  );
}
