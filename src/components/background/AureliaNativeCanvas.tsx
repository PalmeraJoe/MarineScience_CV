"use client";

import { useEffect, useRef, useState } from "react";
import { signalOceanReady } from "@/lib/oceanReady";

/** Extra simulated frames after the last medusa exists — flock settles while hidden. */
const WARM_FRAMES = 18;
/** Gap between each medusa starting its rise from below the screen. */
const MEDUSA_STAGGER_MS = 1400;
/** Slow swim-up so arms settle without whipping. */
const MEDUSA_RISE_MS = 14000;
/** World Y below the camera frustum, so bells enter from the bottom edge. */
const ENTER_FROM_Y = -15.2;

type MedusaNode = {
  object?: { visible: boolean };
  homeY?: number;
  entranceOffsetY?: number;
  enterT0?: number;
  enterStartOffset?: number;
  enterDone?: boolean;
  needsPositionUpdate?: boolean;
  entranceDeltaY?: number;
  _appliedEntranceOffset?: number;
  transformationObject?: {
    position: { y: number };
    updateMatrix: () => void;
  };
  updatePosition?: (delta: number, elapsed: number) => void;
  _entranceInstalled?: boolean;
};

let medusaRevealAt = 0;

/** Zero velocity at both ends, and a gentler peak than cubic easing. */
function smootherstep(t: number) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function installMedusaEntrance(medusa: MedusaNode) {
  if (medusa._entranceInstalled || !medusa.updatePosition) return;
  medusa._entranceInstalled = true;
  medusa.entranceOffsetY = 0;
  const original = medusa.updatePosition.bind(medusa);
  medusa.updatePosition = (delta: number, elapsed: number) => {
    original(delta, elapsed);
    const offset = medusa.entranceOffsetY ?? 0;
    const previous = medusa._appliedEntranceOffset ?? 0;
    medusa.entranceDeltaY = (medusa.entranceDeltaY ?? 0) + (offset - previous);
    medusa._appliedEntranceOffset = offset;
    if (!offset || !medusa.transformationObject) return;
    medusa.transformationObject.position.y += offset;
    medusa.transformationObject.updateMatrix();
  };
}

function parkMedusaBelow(medusa: MedusaNode) {
  installMedusaEntrance(medusa);
  const home = medusa.homeY ?? medusa.transformationObject?.position.y ?? 0;
  medusa.enterStartOffset = Math.min(0, ENTER_FROM_Y - home);
  medusa.entranceOffsetY = medusa.enterStartOffset;
  medusa.enterT0 = 0;
  medusa.enterDone = false;
  // Snap physics vertices to the parked transform so tentacles do not stretch.
  medusa.needsPositionUpdate = true;
}

function advanceMedusaRise(medusa: MedusaNode, now: number) {
  if (!medusa.enterT0) return;
  const t = Math.min(1, (now - medusa.enterT0) / MEDUSA_RISE_MS);
  const start = medusa.enterStartOffset ?? 0;
  medusa.entranceOffsetY = start * (1 - smootherstep(t));
  if (t >= 1) {
    medusa.entranceOffsetY = 0;
    medusa.enterT0 = 0;
    medusa.enterDone = true;
  }
}

/** Hide the flock while it loads, then let each medusa swim up with live physics. */
function syncMedusaVisibility(instance: {
  bridge?: { medusae?: MedusaNode[] };
  godrays?: { object?: { visible: boolean } };
}) {
  const html = document.documentElement;
  const booting =
    html.classList.contains("ocean-booting") ||
    Boolean(document.querySelector(".ocean-boot"));
  const reveal = html.classList.contains("ocean-medusas-in");
  const medusae = instance.bridge?.medusae ?? [];
  const now = performance.now();

  for (const medusa of medusae) installMedusaEntrance(medusa);

  if (!booting) {
    medusaRevealAt = 0;
    for (const medusa of medusae) {
      if (medusa.object) medusa.object.visible = true;
      advanceMedusaRise(medusa, now);
    }
    if (instance.godrays?.object) instance.godrays.object.visible = true;
    return;
  }

  if (!reveal) {
    medusaRevealAt = 0;
    for (const medusa of medusae) {
      parkMedusaBelow(medusa);
      if (medusa.object) medusa.object.visible = false;
    }
    if (instance.godrays?.object) instance.godrays.object.visible = false;
    return;
  }

  if (!medusaRevealAt) medusaRevealAt = now;
  const elapsed = now - medusaRevealAt;
  const order = medusae
    .map((medusa, index) => ({ medusa, index, y: medusa.homeY ?? 0 }))
    .sort((a, b) => b.y - a.y || a.index - b.index);
  let anyVisible = false;
  order.forEach(({ medusa }, rank) => {
    const due = elapsed >= rank * MEDUSA_STAGGER_MS;
    if (!due) {
      parkMedusaBelow(medusa);
      if (medusa.object) medusa.object.visible = false;
      return;
    }
    if (!medusa.enterDone && !medusa.enterT0) {
      if ((medusa.entranceOffsetY ?? 0) >= 0) parkMedusaBelow(medusa);
      medusa.enterT0 = now;
    }
    if (medusa.object) medusa.object.visible = true;
    advanceMedusaRise(medusa, now);
    anyVisible = true;
  });
  if (instance.godrays?.object) instance.godrays.object.visible = anyVisible;
}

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
      syncMedusaVisibility(instance);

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
          syncMedusaVisibility(instance);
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
