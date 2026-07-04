import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Tone = "blue" | "green" | "yellow" | "red" | "neutral";

const tones: Record<Tone, string> = {
  blue: "bg-google-blueSoft text-google-blue",
  green: "bg-google-greenSoft text-google-green",
  yellow: "bg-google-yellowSoft text-[#b06000]",
  red: "bg-google-redSoft text-google-red",
  neutral: "bg-surface-muted text-ink-500",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  dot?: boolean;
}

export function Badge({ tone = "neutral", dot, className, children, ...props }: BadgeProps) {
  const dotColor: Record<Tone, string> = {
    blue: "bg-google-blue",
    green: "bg-google-green",
    yellow: "bg-google-yellow",
    red: "bg-google-red",
    neutral: "bg-ink-300",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
      {...props}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dotColor[tone])} />}
      {children}
    </span>
  );
}
