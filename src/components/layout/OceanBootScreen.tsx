"use client";

import { useEffect, useState, type CSSProperties } from "react";
import BootParticleText from "@/components/layout/BootParticleText";
import { whenOceanReady } from "@/lib/oceanReady";

const MIN_MS = 1400;
/** Only a last-resort escape if WebGPU/WebGL never finishes the flock. */
const FAILSAFE_MS = 20000;
const LINE = "let's go deeper";
/** Side lights dim first… then page + medusas fade in. */
const LIGHTS_OUT_MS = 780;
/** Unmount boot after particles leave. */
const BURST_MS = 1200;

function clearBootingClass() {
  document.documentElement.classList.remove("ocean-booting");
}

/**
 * Boot holds until the flock is warm. Then: phrase particles spray,
 * side lights fade out, then the one-pager reveals smoothly.
 */
export default function OceanBootScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("ocean-booting");
    return () => clearBootingClass();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      clearBootingClass();
      setVisible(false);
      return;
    }

    const started = performance.now();
    let closed = false;
    let leaveTimer = 0;
    let lightsTimer = 0;
    let hideTimer = 0;

    const dismiss = () => {
      if (closed) return;
      closed = true;
      const waited = performance.now() - started;
      const waitMore = Math.max(0, MIN_MS - waited);
      leaveTimer = window.setTimeout(() => {
        setBurst(true);
        setLeaving(true);
        // Lights dim first; only then reveal page + medusas
        lightsTimer = window.setTimeout(() => {
          clearBootingClass();
        }, LIGHTS_OUT_MS);
        hideTimer = window.setTimeout(() => setVisible(false), BURST_MS);
      }, waitMore);
    };

    const stopReady = whenOceanReady(dismiss);
    const failsafe = window.setTimeout(dismiss, FAILSAFE_MS);

    return () => {
      closed = true;
      stopReady();
      window.clearTimeout(leaveTimer);
      window.clearTimeout(lightsTimer);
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
      aria-label={LINE}
      style={{ "--boot-lights-ms": `${LIGHTS_OUT_MS}ms` } as CSSProperties}
    >
      <div className="ocean-boot-base" aria-hidden />
      <div className="ocean-boot-glow" aria-hidden />
      <BootParticleText
        text={LINE}
        burst={burst}
        className="ocean-boot-particles"
      />
    </div>
  );
}
