/**
 * Median age per year from df_caballa_completo.csv
 * Filters match Caballa_TFM.R / Fig. 3 (p. 11):
 * - VALIDEZ == TRUE
 * - EDAD < 15
 * - year != 1993
 * - MADURACION in {3, 4, 5} (stock reproductor, Walsh et al. 2007)
 */
export function parseMedianAgeByYear(csvContent: string): Record<number, number> {
  const lines = csvContent.trim().split(/\r?\n/);
  if (lines.length < 2) return {};

  const agesByYear = new Map<number, number[]>();

  for (const line of lines.slice(1)) {
    const cols = line.split(";");
    if (cols.length < 21) continue;

    const year = Number(cols[10]);
    const maduracion = Number(cols[15]);
    const edadRaw = cols[16]?.trim();
    const validez = cols[20]?.trim().toUpperCase();

    if (validez !== "TRUE") continue;
    if (year === 1993 || Number.isNaN(year)) continue;
    if (![3, 4, 5].includes(maduracion)) continue;
    if (!edadRaw || edadRaw.toUpperCase() === "NA") continue;

    const edad = Number(edadRaw);
    if (Number.isNaN(edad) || edad >= 15) continue;

    if (!agesByYear.has(year)) agesByYear.set(year, []);
    agesByYear.get(year)!.push(edad);
  }

  const medians: Record<number, number> = {};
  for (const [year, ages] of agesByYear) {
    if (ages.length === 0) continue;
    ages.sort((a, b) => a - b);
    const mid = Math.floor(ages.length / 2);
    medians[year] =
      ages.length % 2 === 0
        ? (ages[mid - 1] + ages[mid]) / 2
        : ages[mid];
  }

  return medians;
}

/** Compute median of a numeric array */
export function median(values: number[]): number | undefined {
  if (values.length === 0) return undefined;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}
