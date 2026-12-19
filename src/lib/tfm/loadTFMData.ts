import fs from "fs";
import path from "path";
import staticChartData from "@/data/tfm-temporal-chart.json";
import { parseRawCaballaByYear } from "./parseRawCaballa";
import { parseMedianasToTFMPoints } from "./parseMedianas";
import type { TFMDataPoint } from "./types";
import { TFM_DATA_SOURCE } from "./types";

const STATIC_CHART_DATA = staticChartData as TFMDataPoint[];

function tfmPath(...segments: string[]): string {
  return path.join(process.cwd(), "TFM", "datos_Raul", "Finales", ...segments);
}

const DISK_CACHE = path.join(process.cwd(), ".cache", "tfm-chart.json");

let memoryCache: TFMDataPoint[] | null = null;

function mergeMedianAge(
  points: TFMDataPoint[],
  ageByYear: Record<number, number>
): TFMDataPoint[] {
  return points.map((p) => ({
    ...p,
    medAge: ageByYear[p.year],
  }));
}

function mergeTraitRanges(
  points: TFMDataPoint[],
  rangesByYear: Record<number, TFMDataPoint["ranges"]>
): TFMDataPoint[] {
  return points.map((p) => ({
    ...p,
    ranges: rangesByYear[p.year],
  }));
}

function sourceMtime(): number {
  const medianasPath = tfmPath("medianas_por_año.csv");
  const rawPath = tfmPath("df_caballa_completo.csv");
  let latest = 0;
  for (const p of [medianasPath, rawPath]) {
    try {
      latest = Math.max(latest, fs.statSync(p).mtimeMs);
    } catch {
      /* missing file */
    }
  }
  return latest;
}

function readDiskCache(sourceTime: number): TFMDataPoint[] | null {
  try {
    const raw = fs.readFileSync(DISK_CACHE, "utf-8");
    const parsed = JSON.parse(raw) as { mtime: number; data: TFMDataPoint[] };
    if (parsed.mtime >= sourceTime && Array.isArray(parsed.data)) {
      return parsed.data;
    }
  } catch {
    /* no cache yet */
  }
  return null;
}

function writeDiskCache(data: TFMDataPoint[], sourceTime: number) {
  fs.mkdirSync(path.dirname(DISK_CACHE), { recursive: true });
  fs.writeFileSync(
    DISK_CACHE,
    JSON.stringify({ mtime: sourceTime, data }),
    "utf-8"
  );
}

function parseFromCsv(): TFMDataPoint[] {
  const medianasPath = tfmPath("medianas_por_año.csv");
  if (!fs.existsSync(medianasPath)) {
    console.warn(
      `[TFM] CSV not found: ${medianasPath}; using bundled static chart data`
    );
    return STATIC_CHART_DATA;
  }

  const csvContent = fs.readFileSync(medianasPath, "utf-8");
  let points = parseMedianasToTFMPoints(csvContent);

  const rawPath = tfmPath("df_caballa_completo.csv");
  if (fs.existsSync(rawPath)) {
    const rawCsv = fs.readFileSync(rawPath, "utf-8");
    const { ageByYear, rangesByYear } = parseRawCaballaByYear(rawCsv);
    points = mergeMedianAge(points, ageByYear);
    points = mergeTraitRanges(points, rangesByYear);
  } else {
    console.warn(`[TFM] Raw CSV not found: ${rawPath}`);
  }

  return points.sort((a, b) => a.year - b.year);
}

/**
 * Loads TFM chart data — memory + disk cache after first CSV parse (~22k rows).
 */
export function loadTFMData(): TFMDataPoint[] {
  if (memoryCache) return memoryCache;

  const sourceTime = sourceMtime();
  const fromDisk = readDiskCache(sourceTime);
  if (fromDisk) {
    memoryCache = fromDisk;
    return memoryCache;
  }

  const points = parseFromCsv();
  memoryCache = points;
  if (points.length > 0) {
    writeDiskCache(points, sourceTime);
  }
  return memoryCache;
}

/** Metadata about available TFM files for the dashboard */
export function getTFMDataInfo() {
  const medianasPath = tfmPath("medianas_por_año.csv");
  const rawPath = tfmPath("df_caballa_completo.csv");
  const scriptPath = tfmPath("Caballa_TFM.R");
  const data = loadTFMData();

  return {
    sources: TFM_DATA_SOURCE,
    files: {
      medianas: fs.existsSync(medianasPath),
      raw: fs.existsSync(rawPath),
      script: fs.existsSync(scriptPath),
    },
    pointCount: data.length,
    yearsWithAge: data.filter((d) => d.medAge != null).length,
    yearRange:
      data.length > 0
        ? { min: data[0].year, max: data[data.length - 1].year }
        : null,
  };
}

export function clearTFMDataCache() {
  memoryCache = null;
  try {
    fs.unlinkSync(DISK_CACHE);
  } catch {
    /* ignore */
  }
}
