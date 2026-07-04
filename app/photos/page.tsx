"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { PhotosTopBar } from "@/components/layout/photos-top-bar";
import { PhotoTile } from "@/components/photos/photo-tile";
import { MemoryTile } from "@/components/photos/memory-tile";
import { ClearLensLogo } from "@/components/brand/logos";
import { DemoTip } from "@/components/demo/demo-tip";
import { photos, memoryCards } from "@/data/photos";

export default function PhotosHome() {
  return (
    <div className="min-h-screen bg-white">
      <PhotosTopBar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <DemoTip className="mb-6">
          This is the moment of uncertainty. A user notices an AI-generated Memory and wonders why —
          ClearLens meets them right here, inside the natural Google Photos journey.
        </DemoTip>

        {/* Memories row */}
        <section>
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-google-yellow" />
                <h2 className="text-xl font-semibold tracking-tight text-ink-900">Memories</h2>
              </div>
              <p className="mt-1 text-sm text-ink-500">
                Created for you by AI · tap “Why am I seeing this?” on any card
              </p>
            </div>
          </div>

          <div className="mt-5 flex gap-4 overflow-x-auto pb-4">
            {memoryCards.map((m, i) => (
              <MemoryTile key={m.id} memory={m} index={i} />
            ))}
          </div>
        </section>

        {/* ClearLens entry banner */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8"
        >
          <Link
            href="/dashboard"
            className="group flex items-center justify-between gap-4 rounded-3xl border border-google-blue/20 bg-google-blueSoft/50 p-5 transition-colors hover:bg-google-blueSoft"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-soft">
                <ClearLensLogo />
              </div>
              <div>
                <p className="font-semibold text-ink-900">See how AI uses your photos</p>
                <p className="text-sm text-ink-500">
                  Open ClearLens for a clear view of every AI feature and control.
                </p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-google-blue">
              Open ClearLens
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </motion.section>

        {/* Photo grid */}
        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight text-ink-900">Recent</h2>
          <p className="mt-1 text-sm text-ink-500">
            Your library · Family, Travel, Pets & Documents
          </p>
          <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
            {photos.map((p, i) => (
              <PhotoTile key={p.id} photo={p} index={i} />
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 pb-10 pt-4">
        <p className="text-xs text-ink-300">
          Conceptual prototype inspired by Google Photos · Not an official Google product.
        </p>
      </footer>
    </div>
  );
}
