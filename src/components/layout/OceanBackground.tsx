"use client";

import { useEffect, useState, type ComponentType } from "react";

/**
 * Static CSS ocean first. The heavy Aurelia/Three scene loads only after
 * the page has opened, so Chrome can paint the text immediately.
 */
export default function OceanBackground() {
  const [Canvas, setCanvas] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    let timeout = 0;

    const load = () => {
      timeout = window.setTimeout(() => {
        void import("@/components/background/AureliaCanvas").then((mod) => {
          if (!cancelled) setCanvas(() => mod.default);
        });
      }, 50);
    };

    if (document.readyState === "complete") {
      load();
    } else {
      window.addEventListener("load", load, { once: true });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      window.removeEventListener("load", load);
    };
  }, []);

  return (
    <div className="ocean-bg pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="ocean-bg-base absolute inset-0" />
      {Canvas ? <Canvas /> : null}
    </div>
  );
}
