"use client";

import type { ReactNode } from "react";

interface ChartViewportProps {
  children: ReactNode;
  className?: string;
  immersive?: boolean;
}

/** Always mounts children — lazy gating was leaving charts blank. */
export default function ChartViewport({
  children,
  className = "",
  immersive = false,
}: ChartViewportProps) {
  return (
    <div
      className={
        immersive
          ? `chart-container-immersive ${className}`
          : `chart-container relative ${className}`
      }
      style={{ transform: "none" }}
    >
      <div className="chart-porthole-inner">{children}</div>
    </div>
  );
}
