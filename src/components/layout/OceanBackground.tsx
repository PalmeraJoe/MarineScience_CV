"use client";

import dynamic from "next/dynamic";

/**
 * Full Aurelia path: native WebGPU medusas first (the original look),
 * with the R3F WebGL flock only if WebGPU is unavailable.
 */
const AureliaCanvas = dynamic(
  () => import("@/components/background/AureliaCanvas"),
  { ssr: false }
);

export default function OceanBackground() {
  return (
    <div
      className="ocean-bg pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="ocean-bg-base absolute inset-0" />
      <AureliaCanvas />
    </div>
  );
}
