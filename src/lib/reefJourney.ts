import { lerpClamped } from "./sceneScroll";

/** Capítulos del viaje (0 = arrecife intro … 3 = CV → loop). */
export const JOURNEY_CHAPTERS = [
  { id: "reef", label: "Arrecife", hint: "Scroll para descender" },
  { id: "caballa", label: "TFM Caballa", hint: "Clic en una caballa" },
  { id: "coral", label: "TFM Arrecifes", hint: "Datos ML" },
  { id: "cv", label: "Perfil", hint: "CV · loop al inicio" },
] as const;

export type JourneyChapterId = (typeof JOURNEY_CHAPTERS)[number]["id"];

export function chapterIndex(progress: number): number {
  if (progress < 0.25) return 0;
  if (progress < 0.5) return 1;
  if (progress < 0.75) return 2;
  return 3;
}

export function chapterOpacity(progress: number, index: number): number {
  const centers = [0.125, 0.375, 0.625, 0.875];
  const width = 0.22;
  const c = centers[index];
  const dist = Math.abs(progress - c);
  return Math.max(0, 1 - dist / width);
}

export interface JourneySceneWeights {
  reef: number;
  mackerel: number;
  coralPiece: number;
  cvGlow: number;
}

export function sceneWeights(progress: number): JourneySceneWeights {
  return {
    reef: lerpClamped(progress, 0, 0.2, 1, 0.15) * (1 - lerpClamped(progress, 0.85, 1, 0, 0.5)),
    mackerel: lerpClamped(progress, 0.18, 0.32, 0, 1) * (1 - lerpClamped(progress, 0.52, 0.62, 0, 1)),
    coralPiece:
      lerpClamped(progress, 0.48, 0.58, 0, 1) * (1 - lerpClamped(progress, 0.78, 0.88, 0, 1)),
    cvGlow: lerpClamped(progress, 0.72, 0.82, 0, 1),
  };
}

export function journeyCamera(progress: number) {
  const loopBlend = lerpClamped(progress, 0.92, 1, 0, 1);
  const p = progress * (1 - loopBlend * 0.08);

  const x =
    lerpClamped(p, 0, 0.25, 0, 0.5) +
    lerpClamped(p, 0.25, 0.5, 0, -2.5) +
    lerpClamped(p, 0.5, 0.75, 0, 1.2) +
    lerpClamped(p, 0.75, 0.92, 0, 0);

  const y =
    lerpClamped(p, 0, 0.25, 1.8, 0.2) +
    lerpClamped(p, 0.25, 0.5, 0, -0.8) +
    lerpClamped(p, 0.5, 0.75, 0, 0.6) +
    lerpClamped(p, 0.75, 0.92, 0, 2.5);

  const z =
    lerpClamped(p, 0, 0.25, 11, 7) +
    lerpClamped(p, 0.25, 0.5, 0, -2) +
    lerpClamped(p, 0.5, 0.75, 0, -1.5) +
    lerpClamped(p, 0.75, 0.92, 0, 3);

  return {
    position: [x, y, z] as [number, number, number],
    fov: lerpClamped(p, 0, 0.5, 52, 48) + lerpClamped(p, 0.75, 0.92, 0, 6),
  };
}

/** Altura total de scroll = capítulos × viewport */
export const CHAPTER_COUNT = JOURNEY_CHAPTERS.length;
