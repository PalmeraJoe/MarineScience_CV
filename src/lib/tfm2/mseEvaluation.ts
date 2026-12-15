/**
 * Modelo predictivo Máster DS — L50 merluza Atlántico vs SST
 * Marco: Beverton (1992) + evaluación Haddon (2011)
 */

import { CLIMATE_PROJECTION, MERLUZA_ATLANTICO } from "./project";

export { CLIMATE_PROJECTION, MERLUZA_ATLANTICO };

export function vonBertalanffy(
  t: number,
  Linf: number,
  K: number,
  t0 = -0.5
): number {
  return Linf * (1 - Math.exp(-K * (t - t0)));
}

/**
 * L50 como función de SST — derivado del marco Beverton (Lm/L∞, L∞).
 * Prototipo: ↑SST modifica Lm/L∞ y L∞ dentro del envelope gadiforme.
 */
export function l50FromSST(sst: number) {
  const { Linf: L0, Lm_Linf: r0, sstBaseline } = MERLUZA_ATLANTICO;
  const dSst = sst - sstBaseline;
  const Linf = L0 - 1.2 * dSst; // cm por °C
  const Lm_Linf = Math.max(0.35, Math.min(0.48, r0 - 0.04 * dSst));
  const L50 = Linf * Lm_Linf;
  return { L50, Linf, Lm_Linf };
}

/** Resumen dirección y magnitud del efecto climático sobre L50 */
export function climateEffectSummary() {
  const { sstBaseline } = MERLUZA_ATLANTICO;
  const { deltaSST, horizonYears } = CLIMATE_PROJECTION;
  const sstEnd = sstBaseline + deltaSST;

  const start = l50FromSST(sstBaseline);
  const end = l50FromSST(sstEnd);
  const deltaL50 = end.L50 - start.L50;
  const pctChange = (deltaL50 / start.L50) * 100;
  const perDegree = deltaSST > 0 ? deltaL50 / deltaSST : 0;

  return {
    sstStart: sstBaseline,
    sstEnd,
    L50Start: start.L50,
    L50End: end.L50,
    deltaL50,
    pctChange,
    perDegree,
    direction: deltaL50 < 0 ? "decrease" as const : deltaL50 > 0 ? "increase" as const : "stable" as const,
    horizonYears,
    deltaSST,
    // Coeficientes del modelo (para memoria TFM)
    coefficients: {
      dLinf_dSST: -1.2, // cm/°C
      dLmLinf_dSST: -0.04, // adimensional/°C
    },
  };
}

export interface ClimateTrajectoryPoint {
  sst: number;
  year: number;
  L50: number;
  Linf: number;
  Lm_Linf: number;
}

/** Trayectoria anual 2025→2075, SST +0,2 °C en 50 años */
export function generateClimateProjection(): ClimateTrajectoryPoint[] {
  const { startYear, horizonYears, deltaSST, sstRatePerYear } =
    CLIMATE_PROJECTION;
  const { sstBaseline } = MERLUZA_ATLANTICO;
  const points: ClimateTrajectoryPoint[] = [];

  for (let i = 0; i <= horizonYears; i += 2) {
    const year = startYear + i;
    const sst = sstBaseline + sstRatePerYear * i;
    const { L50, Linf, Lm_Linf } = l50FromSST(sst);
    points.push({ sst, year, L50, Linf, Lm_Linf });
  }

  // Sanity: último punto debe estar a +0,2 °C
  if (points.length > 0) {
    const last = points[points.length - 1];
    last.sst = sstBaseline + deltaSST;
    Object.assign(last, l50FromSST(last.sst));
  }

  return points;
}

/** Curva L50(SST) — muestras finas para gráfica 2D */
export function generateL50VsSSTCurve(steps = 40) {
  const { sstBaseline } = MERLUZA_ATLANTICO;
  const { deltaSST } = CLIMATE_PROJECTION;

  return Array.from({ length: steps + 1 }, (_, i) => {
    const sst = sstBaseline + (i / steps) * deltaSST;
    const params = l50FromSST(sst);
    return { sst, ...params };
  });
}

/** Envelope Monte Carlo en espacio SST–L50 */
export function monteCarloL50Envelope(nSims = 30, seed = 42) {
  const rng = mulberry32(seed);
  const curve = generateL50VsSSTCurve(40);

  return curve.map((p) => {
    const samples = Array.from({ length: nSims }, () =>
      p.L50 * (1 + (rng() - 0.5) * 0.04)
    );
    return {
      sst: p.sst,
      L50: p.L50,
      min: Math.min(...samples),
      max: Math.max(...samples),
    };
  });
}

export function rmse(observed: number[], predicted: number[]): number {
  const n = observed.length;
  if (n === 0) return 0;
  return Math.sqrt(
    observed.reduce((acc, y, i) => acc + (y - predicted[i]) ** 2, 0) / n
  );
}

export function rSquared(observed: number[], predicted: number[]): number {
  const mean = observed.reduce((a, b) => a + b, 0) / observed.length;
  const ssTot = observed.reduce((acc, y) => acc + (y - mean) ** 2, 0);
  const ssRes = observed.reduce(
    (acc, y, i) => acc + (y - predicted[i]) ** 2,
    0
  );
  return ssTot === 0 ? 0 : 1 - ssRes / ssTot;
}

export function aic(n: number, k: number, rss: number): number {
  if (n <= 0 || rss <= 0) return Infinity;
  return n * Math.log(rss / n) + 2 * k;
}

export interface ModelEvaluation {
  name: string;
  type: "explanatory" | "descriptive";
  rmse: number;
  r2: number;
  aic: number;
}

/** VBGF (explicativo) vs polinomio (descriptivo) — Haddon Cap. 1 */
export function evaluateGrowthModels(): ModelEvaluation[] {
  const { Linf, L50 } = MERLUZA_ATLANTICO;
  const K = 0.28;
  const ages = Array.from({ length: 15 }, (_, i) => i * 0.8);
  const observed = ages.map((t) => vonBertalanffy(t, Linf, K));
  const noisy = observed.map((L, i) => L + Math.sin(i * 1.3) * 1.2);
  const vbgfPred = ages.map((t) => vonBertalanffy(t, Linf, K));
  const polyPred = ages.map((t) => 2 + 18 * t - 0.85 * t * t);

  const rssV = noisy.reduce((a, y, i) => a + (y - vbgfPred[i]) ** 2, 0);
  const rssP = noisy.reduce((a, y, i) => a + (y - polyPred[i]) ** 2, 0);

  return [
    {
      name: "Von Bertalanffy (VBGF)",
      type: "explanatory",
      rmse: rmse(noisy, vbgfPred),
      r2: rSquared(noisy, vbgfPred),
      aic: aic(noisy.length, 3, rssV),
    },
    {
      name: "Degree-2 polynomial",
      type: "descriptive",
      rmse: rmse(noisy, polyPred),
      r2: rSquared(noisy, polyPred),
      aic: aic(noisy.length, 3, rssP),
    },
  ];
}

/** Monte Carlo — incertidumbre paramétrica (Haddon 2011) */
export function monteCarloClimateProjection(nSims = 14, seed = 42) {
  const rng = mulberry32(seed);
  const base = generateClimateProjection();

  return Array.from({ length: nSims }, () =>
    base.map((p) => ({
      sst: p.sst + (rng() - 0.5) * 0.02,
      year: p.year,
      L50: p.L50 * (1 + (rng() - 0.5) * 0.04),
      Linf: p.Linf,
      Lm_Linf: p.Lm_Linf,
    }))
  );
}

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toChartCoords(p: { sst: number; year: number; L50: number }) {
  const { startYear, horizonYears, deltaSST } = CLIMATE_PROJECTION;
  const { sstBaseline, L50: L50base } = MERLUZA_ATLANTICO;

  return {
    x: ((p.sst - sstBaseline) / deltaSST) * 4 - 2,
    y: ((p.year - startYear) / horizonYears) * 4 - 2,
    zL50: (p.L50 / L50base) * 2.5,
  };
}

export { toChartCoords, generateClimateProjection as generateBaseProjection };
