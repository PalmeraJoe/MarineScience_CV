import path from "path";

/** Absolute path to TFM2 reports — read-only source of truth. */
export const TFM2_REPORTS_DIR = path.join(process.cwd(), "TFM2", "reports");
export const TFM2_FIGURES_DIR = path.join(TFM2_REPORTS_DIR, "figures");

/** Whitelisted thesis sections — no arbitrary file reads. */
export const THESIS_SECTIONS = [
  {
    id: "full",
    file: "TFM_memoria_completa.md",
    label: "Memoria completa",
  },
  {
    id: "01",
    file: "01_resumen_abstract.md",
    label: "Resumen / Abstract",
  },
  {
    id: "02",
    file: "02_introduccion_y_antecedentes.md",
    label: "Introducción",
  },
  {
    id: "03",
    file: "03_objetivos.md",
    label: "Objetivos",
  },
  {
    id: "04",
    file: "04_marco_teorico.md",
    label: "Marco teórico",
  },
  {
    id: "05",
    file: "05_material_y_metodos.md",
    label: "Material y métodos",
  },
  {
    id: "06",
    file: "06_resultados_y_discusion.md",
    label: "Resultados y discusión",
  },
  {
    id: "07",
    file: "07_conclusiones.md",
    label: "Conclusiones",
  },
  {
    id: "08",
    file: "08_referencias_bibliograficas.md",
    label: "Referencias",
  },
] as const;

export type ThesisSectionId = (typeof THESIS_SECTIONS)[number]["id"];

/** Whitelisted figure slugs (without .png). */
export const THESIS_FIGURES = [
  "pipeline_pronostico",
  "baseline_crw",
  "shap_summary",
  "esquemas_validacion",
  "area_aplicabilidad",
  "validacion_grupos_reef_id",
  "moran_autocorrelacion",
  "confusion_matrix_random_forest",
  "ssta_vs_bleaching",
  "calibracion_severo",
] as const;

export type ThesisFigureSlug = (typeof THESIS_FIGURES)[number];
