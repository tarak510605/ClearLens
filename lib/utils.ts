import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ColorKey } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ColorTokens {
  text: string;
  bg: string;
  softBg: string;
  border: string;
  ring: string;
  hex: string;
  dot: string;
}

export const colorTokens: Record<ColorKey, ColorTokens> = {
  blue: {
    text: "text-google-blue",
    bg: "bg-google-blue",
    softBg: "bg-google-blueSoft",
    border: "border-google-blue/20",
    ring: "ring-google-blue/20",
    hex: "#1a73e8",
    dot: "bg-google-blue",
  },
  green: {
    text: "text-google-green",
    bg: "bg-google-green",
    softBg: "bg-google-greenSoft",
    border: "border-google-green/20",
    ring: "ring-google-green/20",
    hex: "#34a853",
    dot: "bg-google-green",
  },
  yellow: {
    text: "text-google-yellow",
    bg: "bg-google-yellow",
    softBg: "bg-google-yellowSoft",
    border: "border-google-yellow/20",
    ring: "ring-google-yellow/20",
    hex: "#f9ab00",
    dot: "bg-google-yellow",
  },
  red: {
    text: "text-google-red",
    bg: "bg-google-red",
    softBg: "bg-google-redSoft",
    border: "border-google-red/20",
    ring: "ring-google-red/20",
    hex: "#ea4335",
    dot: "bg-google-red",
  },
};

export function scoreColor(score: number): ColorKey {
  if (score >= 80) return "green";
  if (score >= 60) return "blue";
  if (score >= 40) return "yellow";
  return "red";
}
