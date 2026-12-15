"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Mount after first paint — keeps initial load fast */
export default function ClientOnly({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const schedule = () => setMounted(true);

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(schedule, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }

    const t = setTimeout(schedule, 300);
    return () => clearTimeout(t);
  }, []);

  if (!mounted) return null;

  return children;
}
