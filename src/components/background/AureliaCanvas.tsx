"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { signalOceanReady } from "@/lib/oceanReady";

const AureliaNativeCanvas = dynamic(
  () => import("./AureliaNativeCanvas"),
  { ssr: false }
);

const AureliaWebGLFallback = dynamic(
  () => import("./AureliaWebGLFallback"),
  { ssr: false }
);

/**
 * Prefer the real Aurelia WebGPU medusas (original look).
 * Fall back to the R3F approximation only when WebGPU cannot run.
 */
export default function AureliaCanvas() {
  const [mode, setMode] = useState<"native" | "fallback" | "off">("native");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setMode("off");
      signalOceanReady();
      return;
    }
    if (!("gpu" in navigator)) {
      setMode("fallback");
    }
  }, []);

  const onUnavailable = useCallback(() => {
    setMode("fallback");
  }, []);

  if (mode === "off") return null;
  if (mode === "fallback") return <AureliaWebGLFallback />;

  return <AureliaNativeCanvas onUnavailable={onUnavailable} />;
}
