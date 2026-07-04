"use client";

import { useCountUp } from "@/hooks/use-count-up";

interface CounterProps {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function Counter({ value, duration, suffix, prefix, className }: CounterProps) {
  const display = useCountUp(value, duration);
  return (
    <span className={className}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}
