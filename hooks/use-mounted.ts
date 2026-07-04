"use client";

import { useEffect, useState } from "react";

/** Returns true after the first client render — handy for skeleton → content swaps. */
export function useMounted(delay = 0) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return mounted;
}
