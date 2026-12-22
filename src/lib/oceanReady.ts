/** Fired when Aurelia (or fallback) has painted and the boot screen may leave. */
export const OCEAN_READY_EVENT = "imr-ocean-ready";

let oceanReady = false;

export function isOceanReady() {
  return oceanReady;
}

export function resetOceanReady() {
  oceanReady = false;
}

export function signalOceanReady() {
  if (typeof window === "undefined") return;
  oceanReady = true;
  window.dispatchEvent(new Event(OCEAN_READY_EVENT));
}

/** Runs `cb` immediately if already ready; otherwise on the next ready signal. */
export function whenOceanReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (oceanReady) {
    cb();
    return () => {};
  }
  const onReady = () => cb();
  window.addEventListener(OCEAN_READY_EVENT, onReady);
  return () => window.removeEventListener(OCEAN_READY_EVENT, onReady);
}
