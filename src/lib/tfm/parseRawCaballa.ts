import type { TraitRange, TFMYearTraitRanges } from "./types";

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return NaN;
  if (sorted.length === 1) return sorted[0];
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

function median(values: number[]): number | undefined {
  if (values.length === 0) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

function traitRange(values: number[]): TraitRange | undefined {
  const valid = values.filter((v) => !Number.isNaN(v) && Number.isFinite(v));
  if (valid.length < 4) return undefined;
  const sorted = [...valid].sort((a, b) => a - b);
  return {
    min: sorted[0],
    q1: percentile(sorted, 0.25),
    q3: percentile(sorted, 0.75),
    max: sorted[sorted.length - 1],
  };
}

type YearBucket = {
  edad: number[];
  talla: number[];
  peso: number[];
  kn: number[];
};

function passesReproductiveFilter(cols: string[]): boolean {
  const year = Number(cols[10]);
  const maduracion = Number(cols[15]);
  const validez = cols[20]?.trim().toUpperCase();
  if (validez !== "TRUE") return false;
  if (year === 1993 || Number.isNaN(year)) return false;
  if (![3, 4, 5].includes(maduracion)) return false;
  return true;
}

/** Length–weight regression for Le Cren Kn (Caballa_TFM.R) */
function fitLengthWeightCoeffs(lines: string[]): { a: number; b: number } {
  const pts: { logL: number; logW: number }[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(";");
    if (cols.length < 21) continue;

    const validez = cols[20]?.trim().toUpperCase();
    if (validez !== "TRUE") continue;

    const year = Number(cols[10]);
    if (year === 1993 || Number.isNaN(year)) continue;

    const edadRaw = cols[16]?.trim();
    if (edadRaw && edadRaw.toUpperCase() !== "NA") {
      const edad = Number(edadRaw);
      if (!Number.isNaN(edad) && edad >= 15) continue;
    }

    const talla = Number(cols[11]);
    const peso = Number(cols[12]);
    if (Number.isNaN(talla) || Number.isNaN(peso) || talla <= 0 || peso <= 0) {
      continue;
    }

    pts.push({ logL: Math.log(talla), logW: Math.log(peso) });
  }

  if (pts.length < 2) return { a: 1, b: 3 };

  let sx = 0;
  let sy = 0;
  let sxx = 0;
  let sxy = 0;
  const n = pts.length;

  for (const p of pts) {
    sx += p.logL;
    sy += p.logW;
    sxx += p.logL * p.logL;
    sxy += p.logL * p.logW;
  }

  const denom = n * sxx - sx * sx;
  const b = denom === 0 ? 3 : (n * sxy - sx * sy) / denom;
  const logA = (sy - b * sx) / n;

  return { a: Math.exp(logA), b };
}

function leCrenKn(peso: number, talla: number, a: number, b: number): number {
  return peso / (a * Math.pow(talla, b));
}

/** Single pass over raw CSV — medians + quartile ranges by year */
export function parseRawCaballaByYear(csvContent: string): {
  ageByYear: Record<number, number>;
  rangesByYear: Record<number, TFMYearTraitRanges>;
} {
  const lines = csvContent.trim().split(/\r?\n/);
  const { a, b } = fitLengthWeightCoeffs(lines);
  const byYear = new Map<number, YearBucket>();

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(";");
    if (cols.length < 21 || !passesReproductiveFilter(cols)) continue;

    const year = Number(cols[10]);
    if (!byYear.has(year)) {
      byYear.set(year, { edad: [], talla: [], peso: [], kn: [] });
    }
    const bucket = byYear.get(year)!;

    const talla = Number(cols[11]);
    const peso = Number(cols[12]);
    const edadRaw = cols[16]?.trim();

    if (!Number.isNaN(talla)) bucket.talla.push(talla);
    if (!Number.isNaN(peso)) bucket.peso.push(peso);
    if (!Number.isNaN(talla) && !Number.isNaN(peso) && talla > 0 && peso > 0) {
      bucket.kn.push(leCrenKn(peso, talla, a, b));
    }

    if (edadRaw && edadRaw.toUpperCase() !== "NA") {
      const edad = Number(edadRaw);
      if (!Number.isNaN(edad) && edad < 15) bucket.edad.push(edad);
    }
  }

  const ageByYear: Record<number, number> = {};
  const rangesByYear: Record<number, TFMYearTraitRanges> = {};

  for (const [year, traits] of byYear) {
    const med = median(traits.edad);
    if (med != null) ageByYear[year] = med;
    rangesByYear[year] = {
      edad: traitRange(traits.edad),
      talla: traitRange(traits.talla),
      peso: traitRange(traits.peso),
      kn: traitRange(traits.kn),
    };
  }

  return { ageByYear, rangesByYear };
}
