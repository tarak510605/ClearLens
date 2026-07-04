import type { InsightPoint, TransparencyFactor } from "@/types";

export const transparencyFactors: TransparencyFactor[] = [
  { id: "f1", label: "Permissions reviewed", score: 22, max: 25, done: true },
  { id: "f2", label: "Features explained", score: 25, max: 25, done: true },
  { id: "f3", label: "Settings updated", score: 18, max: 25, done: true },
  { id: "f4", label: "Recent AI activity reviewed", score: 17, max: 25, done: false },
];

export const transparencyScore = transparencyFactors.reduce(
  (sum, f) => sum + f.score,
  0,
);

// AI Feature Usage — actions per feature over the last 30 days
export const featureUsage: InsightPoint[] = [
  { label: "Face Groups", actions: 148 },
  { label: "Smart Search", actions: 612 },
  { label: "Memories", actions: 42 },
  { label: "Location", actions: 96 },
  { label: "Magic Editor", actions: 21 },
];

// Permission Changes over time
export const permissionChanges: InsightPoint[] = [
  { label: "Feb", changes: 1 },
  { label: "Mar", changes: 3 },
  { label: "Apr", changes: 2 },
  { label: "May", changes: 5 },
  { label: "Jun", changes: 4 },
  { label: "Jul", changes: 6 },
];

// Transparency & User Confidence scores trending up
export const confidenceTrend: InsightPoint[] = [
  { label: "Feb", transparency: 48, confidence: 41 },
  { label: "Mar", transparency: 55, confidence: 50 },
  { label: "Apr", transparency: 63, confidence: 58 },
  { label: "May", transparency: 71, confidence: 66 },
  { label: "Jun", transparency: 78, confidence: 74 },
  { label: "Jul", transparency: 82, confidence: 80 },
];

// Privacy Actions breakdown for a donut chart
export const privacyActions: InsightPoint[] = [
  { label: "Reviewed", value: 14 },
  { label: "Paused", value: 3 },
  { label: "Deleted", value: 2 },
  { label: "Re-enabled", value: 1 },
];
