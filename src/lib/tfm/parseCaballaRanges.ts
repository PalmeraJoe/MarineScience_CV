import type { TraitRange, TFMDataPoint } from "./types";

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return NaN;
  if (sorted.length === 1) return sorted[0];
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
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

/** Filtros Fig. 3 — stock reproductor (Walsh et al. 2007) */
function passesReproductiveFilter(cols: string[]): boolean {
  const year = Number(cols[10]);
  const maduracion = Number(cols[15]);
  const validez = cols[20]?.trim().toUpperCase();
  if (validez !== "TRUE") return false;
  if (year === 1993 || Number.isNaN(year)) return false;
  if (![3, 4, 5].includes(maduracion)) return false;
  return true;
}

export type TraitRangesByYear = Record<
  number,
  {
    edad?: TraitRange;
    talla?: TraitRange;
    peso?: TraitRange;
    kn?: TraitRange;
  }
>;

/**
 * Cuartiles anuales por rasgo desde df_caballa_completo.csv
 * (mismos filtros que mediana de edad en parseCaballaAge).
 */
export function parseTraitRangesByYear(csvContent: string): TraitRangesByYear {
  const lines = csvContent.trim().split(/\r?\n/);
  if (lines.length < 2) return {};

  const byYear = new Map<
    number,
    { edad: number[]; talla: number[]; peso: number[]; kn: number[] }
  >();

  for (const line of lines.slice(1)) {
    const cols = line.split(";");
    if (cols.length < 21 || !passesReproductiveFilter(cols)) continue;

    const year = Number(cols[10]);
    if (!byYear.has(year)) {
      byYear.set(year, { edad: [], talla: [], peso: [], kn: [] });
    }
    const bucket = byYear.get(year)!;

    const talla = Number(cols[11]);
    const peso = Number(cols[12]);
    const kn = Number(cols[13]);
    const edadRaw = cols[16]?.trim();

    if (!Number.isNaN(talla)) bucket.talla.push(talla);
    if (!Number.isNaN(peso)) bucket.peso.push(peso);
    if (!Number.isNaN(kn)) bucket.kn.push(kn);

    if (edadRaw && edadRaw.toUpperCase() !== "NA") {
      const edad = Number(edadRaw);
      if (!Number.isNaN(edad) && edad < 15) bucket.edad.push(edad);
    }
  }

  const result: TraitRangesByYear = {};
  for (const [year, traits] of byYear) {
    result[year] = {
      edad: traitRange(traits.edad),
      talla: traitRange(traits.talla),
      peso: traitRange(traits.peso),
      kn: traitRange(traits.kn),
    };
  }
  return result;
}

export function mergeTraitRanges(
  points: TFMDataPoint[],
  rangesByYear: TraitRangesByYear
): TFMDataPoint[] {
  return points.map((p) => ({
    ...p,
    ranges: rangesByYear[p.year],
  }));
}
