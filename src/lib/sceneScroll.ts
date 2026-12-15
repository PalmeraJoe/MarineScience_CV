/** Interpolación lineal con clamp */
export function lerpClamped(
  progress: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number
): number {
  if (inEnd === inStart) return outStart;
  const t = Math.max(0, Math.min(1, (progress - inStart) / (inEnd - inStart)));
  return outStart + t * (outEnd - outStart);
}

export interface ChartLayerState {
  opacity: number;
  scale: number;
  x: number;
  y: number;
  z: number;
  rotY: number;
}

/** TFM superficie — emerge en zona TFM, se desvanece al llegar a MSE */
export function tfmLayerState(p: number): ChartLayerState {
  return {
    opacity: lerpClamped(p, 0.12, 0.22, 0, 1) * (1 - lerpClamped(p, 0.48, 0.62, 0, 1)),
    scale:
      lerpClamped(p, 0.12, 0.28, 0.35, 1) *
      lerpClamped(p, 0.48, 0.62, 1, 0.55),
    x: lerpClamped(p, 0.18, 0.42, 5.5, 2.8),
    y: lerpClamped(p, 0.18, 0.38, -2.5, 0),
    z: lerpClamped(p, 0.18, 0.42, -6, -2),
    rotY: lerpClamped(p, 0.18, 0.45, 0.4, -0.25),
  };
}

/** MSE / L50 — entra cuando TFM sale, baja y atenúa en Metas */
export function mseLayerState(p: number): ChartLayerState {
  const fadeIn = lerpClamped(p, 0.44, 0.58, 0, 1);
  const fadeGoals = 1 - lerpClamped(p, 0.82, 0.94, 0, 1) * 0.75;
  return {
    opacity: fadeIn * fadeGoals,
    scale:
      lerpClamped(p, 0.44, 0.6, 0.4, 1.05) *
      lerpClamped(p, 0.82, 0.94, 1, 0.65),
    x: lerpClamped(p, 0.5, 0.68, -3, 0.5),
    y: lerpClamped(p, 0.5, 0.68, 1.5, -0.3) + lerpClamped(p, 0.82, 0.94, 0, -2.8),
    z: lerpClamped(p, 0.5, 0.68, -4, -1.5),
    rotY: lerpClamped(p, 0.5, 0.72, -0.3, 0.35),
  };
}

/** Intensidad partículas — máxima en Hero */
export function particleIntensity(p: number): number {
  return lerpClamped(p, 0, 0.2, 1, 0.45) * (1 - lerpClamped(p, 0.85, 1, 0, 0.3));
}

/** Posición cámara según scroll */
export function cameraState(p: number) {
  return {
    x: lerpClamped(p, 0, 0.35, 0, 1.2) + lerpClamped(p, 0.5, 0.75, 0, -0.8),
    y: lerpClamped(p, 0, 0.35, 1.5, 0.8) + lerpClamped(p, 0.82, 0.95, 0, 2.2),
    z: lerpClamped(p, 0, 0.35, 14, 10) + lerpClamped(p, 0.5, 0.75, 0, -1.5),
  };
}
