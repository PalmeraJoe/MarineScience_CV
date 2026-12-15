export type { TFMDataPoint, MedianasRow } from "./types";
export { TFM_META, TFM_KEY_FINDINGS, TFM_GLM_STATS, TFM_HYPOTHESIS, TFM_METHODOLOGY } from "./findings";
export { TFM_AXIS_LABELS, TFM_DATA_SOURCE, SAMPLE_COUNTS_BY_YEAR } from "./types";
export { parseMedianasCSV, parseMedianasToTFMPoints, medianasToTFMPoints } from "./parseMedianas";
export { parseMedianAgeByYear, median } from "./parseCaballaAge";
export { loadTFMData, getTFMDataInfo } from "./loadTFMData";
