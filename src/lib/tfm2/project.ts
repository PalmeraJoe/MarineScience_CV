/**
 * MSc Data Science project (independent from mackerel MSc thesis)
 * Sources: TFM2/Beverton_1992 + Haddon_2011
 */

export const TFM_CABALLA = {
  id: "tfm-caballa",
  title: "MSc Fisheries Management — Mackerel (Scomber scombrus)",
  species: "Scomber scombrus",
  focus: "Parental attributes vs SST — empirical GLM (PELACUS 1992–2024)",
  dataPath: "TFM/datos_Raul/Finales/",
  dashboardSections: ["#tfm-hallazgos", "#tfm-research"],
} as const;

export const MERLUZA_ATLANTICO = {
  species: "Merluccius merluccius",
  common: "European hake — NE Atlantic",
  Linf: 86,
  Lm_Linf: 0.42,
  L50: 86 * 0.42,
  sstBaseline: 15.0,
} as const;

export const CLIMATE_PROJECTION = {
  startYear: 2025,
  horizonYears: 50,
  endYear: 2075,
  deltaSST: 0.2,
  sstRatePerYear: 0.2 / 50,
} as const;

export const MASTER_DS_PROJECT = {
  id: "master-ds-climate",
  title: "MSc Data Science — Hake L50 under climate change",
  status: "in progress",
  hypothesis:
    "Project how L50 (length at 50% maturity) of Merluccius merluccius in the Atlantic changes under a +0.2 °C SST increase over 50 years.",
  species: "Merluccius merluccius — European hake, NE Atlantic",
  sources: [
    "Beverton (1992) — L50, L∞, VBGF parameters",
    "Haddon (2011) — MSE, Monte Carlo",
  ],
  outputs: [
    "L50 vs SST curve (50-year horizon)",
    "Parametric uncertainty (stochastic simulation)",
  ],
  dashboardSections: ["#master-ds", "#climate-model"],
  note: "Independent project from the mackerel MSc thesis. Based on the two PDFs in TFM2/.",
} as const;

export const TFM2_SOURCES = {
  beverton1992: {
    file: "TFM2/Beverton_1992_LifeHistoryInvariants_JFB_41_137-160.pdf",
    title:
      "Patterns of reproductive strategy parameters in some marine teleost fishes",
    author: "R. J. H. Beverton (1992)",
    journal: "Journal of Fish Biology, 41 (Suppl. B), 137–160",
    focus: [
      "L50 (Lm), L∞, K — VBGF parameters",
      "GML plots: Lm/L∞ vs K·Tmax",
      "Gadiformes — Fig. 3 (hake)",
    ],
  },
  haddon2011: {
    file: "TFM2/Haddon_2011_Cap1-EvaluacionModelos..pdf",
    title: "Modelling and Quantitative Methods in Fisheries — Ch. 1",
    author: "Malcolm Haddon (2011, 2nd ed.)",
    focus: [
      "Predictive model evaluation",
      "Descriptive vs explanatory",
      "Monte Carlo, parametric uncertainty",
    ],
    onlineReference: "https://haddonm.github.io/URMQMF/on-modelling.html",
  },
} as const;

export const BEVERTON_PARAMS = {
  Lm: "L50 — length at 50% maturity",
  Linf: "L∞ — asymptotic VBGF length",
  gmlPlot: "GML: Lm/L∞ vs K·Tmax",
} as const;
