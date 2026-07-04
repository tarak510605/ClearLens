"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  ScanFace,
  Search,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClearLensLogo, PhotosLogo } from "@/components/brand/logos";

const pillars = [
  {
    icon: Eye,
    title: "Understand",
    body: "Users see exactly what AI does with their data — in plain language.",
    color: "text-google-blue",
    bg: "bg-google-blueSoft",
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    body: "Transparency turns a privacy concern into genuine confidence.",
    color: "text-google-green",
    bg: "bg-google-greenSoft",
  },
  {
    icon: SlidersHorizontal,
    title: "Control",
    body: "Feature-level controls let users decide how AI serves them.",
    color: "text-google-red",
    bg: "bg-google-redSoft",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <ClearLensLogo />
          <span className="text-lg font-semibold tracking-tight text-ink-900">
            Clear<span className="text-google-blue">Lens</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-ink-500">
          <PhotosLogo className="h-5 w-5" />
          <span className="hidden sm:inline">An extension of Google Photos</span>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 -top-24 h-[420px] opacity-70"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 0%, rgba(26,115,232,0.10) 0%, rgba(52,168,83,0.06) 40%, rgba(255,255,255,0) 75%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-6 pb-8 pt-16 text-center sm:pt-24">
          <motion.span
            {...fadeUp}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-ink-100 bg-white px-4 py-1.5 text-sm font-medium text-ink-500 shadow-soft"
          >
            <Sparkles className="h-4 w-4 text-google-yellow" />
            AI Transparency & Trust Dashboard
          </motion.span>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-ink-900 sm:text-6xl"
          >
            Understand how AI uses
            <br className="hidden sm:block" /> your{" "}
            <span className="text-google-blue">memories</span> — not just control it.
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-ink-500"
          >
            ClearLens is a centralized transparency layer for Google Photos. It explains every AI
            feature — what data it uses, why, and for how long — and puts meaningful control one tap
            away.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link href="/dashboard">
              <Button size="lg">
                Open ClearLens
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/photos">
              <Button size="lg" variant="outline">
                <PhotosLogo className="h-5 w-5" />
                Start in Google Photos
              </Button>
            </Link>
          </motion.div>
          <p className="mt-4 text-xs text-ink-300">
            Conceptual prototype · Product Management Case Study · Tarak Reddy
          </p>
        </div>

        {/* Feature chips preview */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-3 px-6 pb-8"
        >
          {[
            { icon: ScanFace, label: "Face Groups", c: "text-google-blue" },
            { icon: Sparkles, label: "Memories", c: "text-google-yellow" },
            { icon: Search, label: "Smart Search", c: "text-google-green" },
            { icon: MapPin, label: "Location Memories", c: "text-google-red" },
          ].map((f) => (
            <span
              key={f.label}
              className="inline-flex items-center gap-2 rounded-full border border-ink-100 bg-white px-4 py-2 text-sm font-medium text-ink-700 shadow-soft"
            >
              <f.icon className={`h-4 w-4 ${f.c}`} />
              {f.label}
            </span>
          ))}
        </motion.div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-5 sm:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl border border-ink-100/70 bg-white p-7 shadow-card"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${p.bg}`}>
                <p.icon className={`h-6 w-6 ${p.color}`} />
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink-900">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-500">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Closing band */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="overflow-hidden rounded-[2rem] border border-ink-100/70 bg-surface-soft p-10 text-center sm:p-14">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            The future of AI is understandable.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-ink-500">
            Instead of asking users to simply trust AI, ClearLens helps them understand it.
          </p>
          <Link href="/dashboard" className="mt-8 inline-block">
            <Button size="lg">
              Explore the dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
