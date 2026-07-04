"use client";

import Link from "next/link";
import { Search, Menu } from "lucide-react";
import { PhotosLogo } from "@/components/brand/logos";
import { DemoToggle } from "@/components/demo/demo-toggle";

export function PhotosTopBar() {
  return (
    <header className="sticky top-0 z-40 glass border-b border-ink-100/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <button className="rounded-full p-2 text-ink-500 hover:bg-surface-muted sm:hidden" aria-label="Menu">
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/photos" className="flex items-center gap-2">
          <PhotosLogo />
          <span className="hidden text-lg font-medium tracking-tight text-ink-700 sm:inline">
            Photos
          </span>
        </Link>

        <div className="mx-auto flex h-11 w-full max-w-xl items-center gap-3 rounded-full bg-surface-muted px-4 text-ink-500">
          <Search className="h-5 w-5" />
          <input
            className="w-full bg-transparent text-sm text-ink-700 placeholder:text-ink-300 focus:outline-none"
            placeholder="Search your photos"
            aria-label="Search your photos"
          />
        </div>

        <div className="flex items-center gap-2">
          <DemoToggle compact />
          <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-google-blue text-sm font-semibold text-white sm:flex">
            P
          </div>
        </div>
      </div>
    </header>
  );
}
