"use client";

import { useEffect, useRef, useState } from "react";
import { signalOceanReady } from "@/lib/oceanReady";

/** Extra simulated frames after the last medusa exists — flock settles while hidden. */
const WARM_FRAMES = 18;

/**
 * Native holtsetio/aurelia engine (MIT) — WebGPU + Verlet compute.
 * Calls onUnavailable so the parent can switch to the WebGL flock.
 * Signals ocean-ready only after the full flock is created + warmed (no spawn flash).
 */
export default function AureliaNativeCanvas({
  onUnavailable,
}: {
  onUnavailable?: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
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

    const fail = (reason?: unknown) => {
      if (disposed) return;
      if (reason) console.warn("Aurelia WebGPU background unavailable:", reason);
      onUnavailable?.();
    };

    const waitForHost = () =>
      new Promise<HTMLDivElement>((resolve, reject) => {
        let tries = 0;
        const tick = () => {
          if (disposed) {
            reject(new Error("disposed"));
            return;
          }
          const el = hostRef.current;
          if (el && el.clientWidth > 2 && el.clientHeight > 2) {
            resolve(el);
            return;
          }
          tries += 1;
          if (tries > 90) {
            reject(new Error("Aurelia host never sized"));
            return;
          }
          requestAnimationFrame(tick);
        };
        tick();
      });

    const start = async () => {
      if (!("gpu" in navigator)) {
        fail("no navigator.gpu");
        return;
      }

      const host = await waitForHost();
      const THREE = await import("three/webgpu");
      const { default: App } = await import("../../../vendor/aurelia/src/app.js");

      if (disposed) return;

      const gpuRenderer = new THREE.WebGPURenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
      const dprCap = window.innerWidth < 768 ? 1.25 : 1.5;
      gpuRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
      gpuRenderer.setSize(host.clientWidth, host.clientHeight, false);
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
        fail("not a WebGPU backend");
        return;
      }

      host.appendChild(gpuRenderer.domElement);
      renderer = gpuRenderer;

      const instance = new App(gpuRenderer);
      let lastMedusaProgress = 0;
      await instance.init(async (p: number) => {
        // 0.5→0.6 is per-medusa progress from App.init
        if (p >= 0.5 && p <= 0.6) lastMedusaProgress = p;
      });
      if (disposed) {
        instance.dispose?.();
        gpuRenderer.dispose();
        return;
      }
      app = instance;

      const flockSize =
        (instance as { medusaCount?: number }).medusaCount ??
        (instance as { bridge?: { medusae?: unknown[] } }).bridge?.medusae
          ?.length ??
        0;
      if (flockSize < 1 && lastMedusaProgress < 0.59) {
        // Init finished without a usable flock — still allow boot to proceed
        console.warn("Aurelia init finished with empty flock");
      }

      // Ensure camera/viewport match the real host size after init
      instance.resize?.(host.clientWidth, host.clientHeight);

      const clock = new THREE.Clock();
      let warmLeft = WARM_FRAMES;
      let signaled = false;
      const markReady = () => {
        if (signaled || disposed) return;
        signaled = true;
        setReady(true);
        signalOceanReady();
      };
      const tick = async (now: number) => {
        if (disposed) return;
        raf = requestAnimationFrame((t) => {
          void tick(t);
        });
        if (tabHidden) return;
        // Keep medusa motion steady; only ease FPS slightly when charts are hot
        const minDelta = chartBusy ? 28 : 16;
        if (now - lastDraw < minDelta) return;
        lastDraw = now;
        // Cap delta so a hitch never jumps physics/positions
        const delta = Math.min(clock.getDelta(), 0.033);
        const elapsed = clock.getElapsedTime();
        try {
          await instance.update(delta, elapsed);
          // Warm the full flock off-screen, then open the one-pager
          if (!signaled && warmLeft > 0) {
            warmLeft -= 1;
            if (warmLeft <= 0) markReady();
          }
        } catch (err) {
          console.warn("Aurelia frame failed:", err);
        }
      };
      raf = requestAnimationFrame((t) => {
        void tick(t);
      });

      const onResize = () => {
        if (!hostRef.current || disposed) return;
        const w = hostRef.current.clientWidth;
        const h = hostRef.current.clientHeight;
        if (w < 2 || h < 2) return;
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

    void start().catch((error) => fail(error));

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

  return (
    <div
      ref={hostRef}
      className={`aurelia-stage absolute inset-0${ready ? " aurelia-stage--ready" : ""}`}
    />
  );
}
