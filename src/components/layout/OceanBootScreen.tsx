"use client";

import { useEffect, useState } from "react";
import { isOceanReady, whenOceanReady } from "@/lib/oceanReady";
import { loadPageContent } from "@/lib/pageContentReady";

const MIN_MS = 2200;
/** Highest medusa first; last starts after 5×1400ms and rises for 14000ms. */
const MEDUSA_SHOW_MS = 22500;
/** Last-resort escape if WebGPU/WebGL never finishes the flock. */
const FAILSAFE_MS = 48000;
/** Smooth uncover after the medusas have settled and the page is loaded. */
const EXIT_MS = 2300;

function clearBootingClass() {
  document.documentElement.classList.remove("ocean-booting");
  document.documentElement.classList.remove("ocean-medusas-in");
  document.documentElement.classList.remove("ocean-page-in");
}

function revealMedusas() {
  document.documentElement.classList.add("ocean-medusas-in");
}

function revealPage() {
  document.documentElement.classList.add("ocean-page-in");
}

/**
 * Medusas rise on the loading screen while the page loads out of sight.
 * When the flock has settled, the loaded page deploys with a smooth transition.
 */
export default function OceanBootScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;
    document.documentElement.classList.add("ocean-booting");
    return () => clearBootingClass();
  }, [visible]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let closed = false;
    let cancelled = false;
    let leaveTimer = 0;
    let hideTimer = 0;
    const contentReady = loadPageContent();

    const finish = () => {
      clearBootingClass();
      setVisible(false);
    };

    const deployPage = () => {
      if (cancelled) return;
      revealPage();
      setLeaving(true);
      hideTimer = window.setTimeout(finish, EXIT_MS);
    };

    const playExit = () => {
      if (closed) return;
      closed = true;
      if (reduce) {
        finish();
        return;
      }
      revealMedusas();
      const waited = performance.now() - started;
      const waitMore = Math.max(MEDUSA_SHOW_MS, MIN_MS - waited);
      leaveTimer = window.setTimeout(() => {
        void contentReady.finally(deployPage);
      }, waitMore);
    };

    if (isOceanReady()) playExit();
    const stopReady = whenOceanReady(playExit);
    const failsafe = window.setTimeout(playExit, FAILSAFE_MS);

    return () => {
      closed = true;
      cancelled = true;
      stopReady();
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(failsafe);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`ocean-boot${leaving ? " ocean-boot--leave" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Cargando"
    />
  );
}
