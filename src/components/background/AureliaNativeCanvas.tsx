"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Native holtsetio/aurelia engine (MIT) — WebGPU + Verlet compute.
 * Falls back to the existing WebGL approximation if WebGPU is unavailable.
 */
export default function AureliaNativeCanvas({
  onUnavailable,
}: {
  onUnavailable?: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setFailed(true);
      onUnavailable?.();
      return;
    }

    let disposed = false;
    let renderer: { dispose?: () => void; domElement?: HTMLCanvasElement } | null =
      null;
    let app: { dispose?: () => void; resize?: (w: number, h: number) => void } | null =
      null;
    let raf = 0;
    let lastDraw = 0;
    let tabHidden = document.hidden;
    let chartBusy = false;

    const start = async () => {
      if (!("gpu" in navigator)) {
        setFailed(true);
        onUnavailable?.();
        return;
      }

      const THREE = await import("three/webgpu");
      const { default: App } = await import("../../../vendor/aurelia/src/app.js");

      if (disposed || !hostRef.current) return;

      const gpuRenderer = new THREE.WebGPURenderer({
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
      const dprCap = window.innerWidth < 768 ? 1 : 1.25;
      gpuRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
      const { clientWidth, clientHeight } = hostRef.current;
      gpuRenderer.setSize(clientWidth, clientHeight, false);
      gpuRenderer.outputColorSpace = THREE.SRGBColorSpace;
      gpuRenderer.domElement.style.width = "100%";
      gpuRenderer.domElement.style.height = "100%";
      gpuRenderer.domElement.style.display = "block";

      await gpuRenderer.init();
      if (disposed) {
        gpuRenderer.dispose();
        return;
      }

      if (!gpuRenderer.backend?.isWebGPUBackend) {
        gpuRenderer.dispose();
        setFailed(true);
        onUnavailable?.();
        return;
      }

      hostRef.current.appendChild(gpuRenderer.domElement);
      renderer = gpuRenderer;

      const instance = new App(gpuRenderer);
      await instance.init(async () => {});
      if (disposed) {
        instance.dispose?.();
        gpuRenderer.dispose();
        return;
      }
      app = instance;

      const clock = new THREE.Clock();
      const tick = async (now: number) => {
        if (disposed) return;
        raf = requestAnimationFrame((t) => {
          void tick(t);
        });
        if (tabHidden) return;
        const minDelta = chartBusy ? 50 : 33;
        if (now - lastDraw < minDelta) return;
        lastDraw = now;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();
        await instance.update(delta, elapsed);
      };
      raf = requestAnimationFrame((t) => {
        void tick(t);
      });

      const onResize = () => {
        if (!hostRef.current || disposed) return;
        const w = hostRef.current.clientWidth;
        const h = hostRef.current.clientHeight;
        gpuRenderer.setSize(w, h, false);
        instance.resize(w, h);
      };
      window.addEventListener("resize", onResize);
      (instance as { _onResize?: () => void })._onResize = onResize;
    };

    const onVisibility = () => {
      tabHidden = document.hidden;
    };
    const onChartActive = (event: Event) => {
      chartBusy = Boolean((event as CustomEvent<boolean>).detail);
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("imr-chart-active", onChartActive);

    void start().catch((error) => {
      console.warn("Aurelia WebGPU background unavailable:", error);
      setFailed(true);
      onUnavailable?.();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("imr-chart-active", onChartActive);
      const resize = (app as { _onResize?: () => void } | null)?._onResize;
      if (resize) window.removeEventListener("resize", resize);
      app?.dispose?.();
      renderer?.domElement?.remove();
      renderer?.dispose?.();
    };
  }, [onUnavailable]);

  if (failed) return null;

  return <div ref={hostRef} className="absolute inset-0" />;
}
