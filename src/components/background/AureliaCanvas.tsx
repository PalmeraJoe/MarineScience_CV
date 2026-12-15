"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

const AureliaNativeCanvas = dynamic(
  () => import("./AureliaNativeCanvas"),
  { ssr: false }
);

const AureliaWebGLFallback = dynamic(
  () => import("./AureliaWebGLFallback"),
  { ssr: false }
);

export default function AureliaCanvas() {
  const [mode, setMode] = useState<"native" | "fallback" | "off">("off");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMode(reduce ? "off" : "native");
  }, []);

  const onUnavailable = useCallback(() => {
    setMode("fallback");
  }, []);

  if (mode === "off") return null;
  if (mode === "fallback") return <AureliaWebGLFallback />;

  return <AureliaNativeCanvas onUnavailable={onUnavailable} />;
}
