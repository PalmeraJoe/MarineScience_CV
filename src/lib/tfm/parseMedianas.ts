import type { MedianasRow, TFMDataPoint } from "./types";
import { SAMPLE_COUNTS_BY_YEAR } from "./types";

/**
 * Parses medianas_por_año.csv content into structured rows.
 * CSV format: year,med_length,med_weight,med_Kn,sst,a_VBGC,b_VBGC
 */
export function parseMedianasCSV(csvContent: string): MedianasRow[] {
  const lines = csvContent.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  return lines.slice(1).flatMap((line) => {
    const cols = line.split(",");
    if (cols.length < 7) return [];

    const year = Number(cols[0]);
    const med_length = Number(cols[1]);
    const med_weight = Number(cols[2]);
    const med_Kn = Number(cols[3]);
    const sst = Number(cols[4]);
    const a_VBGC = Number(cols[5]);
    const b_VBGC = Number(cols[6]);

    if ([year, med_Kn, sst].some((v) => Number.isNaN(v))) return [];

    return [{ year, med_length, med_weight, med_Kn, sst, a_VBGC, b_VBGC }];
  });
}

/**
 * Maps aggregated TFM rows to 3D chart coordinates (según memoria TFM):
 * - X: SST (°C) — variable ambiental
 * - Y: med_Kn — condición fisiológica (Le Cren)
 * - Z: med_weight — peso medio del stock reproductor (g)
 */
export function medianasToTFMPoints(rows: MedianasRow[]): TFMDataPoint[] {
  return rows.map((row) => ({
    sst: row.sst,
    parentalAttribute: row.med_Kn,
    density: row.med_weight,
    year: row.year,
    medLength: row.med_length,
    medWeight: row.med_weight,
    medKn: row.med_Kn,
    aVBGC: row.a_VBGC,
    bVBGC: row.b_VBGC,
    sampleCount: SAMPLE_COUNTS_BY_YEAR[row.year],
  }));
}

export function parseMedianasToTFMPoints(csvContent: string): TFMDataPoint[] {
  return medianasToTFMPoints(parseMedianasCSV(csvContent));
}
