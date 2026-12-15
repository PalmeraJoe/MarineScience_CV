/** Raw row from medianas_por_año.csv (TFM aggregated output) */
export interface MedianasRow {
  year: number;
  med_length: number;
  med_weight: number;
  med_Kn: number;
  sst: number;
  a_VBGC: number;
  b_VBGC: number;
}

/** Cuartiles anuales por rasgo (desde df_caballa_completo.csv) */
export interface TraitRange {
  min: number;
  q1: number;
  q3: number;
  max: number;
}

export interface TFMYearTraitRanges {
  edad?: TraitRange;
  talla?: TraitRange;
  peso?: TraitRange;
  kn?: TraitRange;
}

/** TFM data point for 3D visualization */
export interface TFMDataPoint {
  /** Sea Surface Temperature (°C) — Eje X */
  sst: number;
  /** Índice de condición Le Cren (Kn) — Eje Y (atributos parentales / condición) */
  parentalAttribute: number;
  /** Abundancia muestral (n ejemplares/año) — Eje Z (proxy stock/densidad) */
  density: number;
  year: number;
  /** Metadata from TFM analysis */
  medLength?: number;
  medWeight?: number;
  medKn?: number;
  /** Median age (years) — Fig. 3a, from df_caballa_completo.csv */
  medAge?: number;
  /** Q1–Q3 y min–max por rasgo (mismo año) */
  ranges?: TFMYearTraitRanges;
  aVBGC?: number;
  bVBGC?: number;
  sampleCount?: number;
}

export const TFM_AXIS_LABELS = {
  x: "SST (°C)",
  y: "Kn — Condición Le Cren",
  z: "Peso medio (g)",
} as const;

/** Sample counts per year from df_caballa_completo.csv (VALIDEZ filter applied in R scripts) */
export const SAMPLE_COUNTS_BY_YEAR: Record<number, number> = {
  1992: 170,
  1997: 400,
  1998: 550,
  1999: 921,
  2000: 592,
  2001: 1102,
  2002: 852,
  2003: 580,
  2004: 980,
  2005: 286,
  2006: 793,
  2007: 902,
  2008: 875,
  2009: 908,
  2010: 1236,
  2011: 696,
  2012: 655,
  2013: 993,
  2014: 993,
  2015: 1254,
  2016: 1007,
  2017: 1050,
  2018: 525,
  2019: 1723,
  2021: 784,
  2022: 462,
  2023: 231,
  2024: 293,
};

export const TFM_DATA_SOURCE = {
  medianas: "TFM/datos_Raul/Finales/medianas_por_año.csv",
  raw: "TFM/datos_Raul/Finales/df_caballa_completo.csv",
  scripts: "TFM/datos_Raul/Finales/Caballa_TFM.R",
} as const;
