/** Key findings extracted from MSc thesis — Raúl Acuña (2025) */

export const TFM_META = {
  title:
    "Influence of temperature on parental attributes of mackerel in the Iberian Peninsula",
  species: "Scomber scombrus",
  area: "FAO 27.8.c — Cantabrian Sea",
  period: "1992–2024",
  campaigns: "PELACUS (IEO-CSIC)",
  tutors: [
    "María Rosario Domínguez Petit (IEO-CSIC)",
    "José Mario González Pajuelo (i-UNAT-ULPGC)",
  ],
  master: "MSc Sustainable Fisheries Management — ULPGC",
  pdfPath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/documents/tfm-pesquerias.pdf`,
} as const;

export interface TFMFinding {
  id: string;
  title: string;
  description: string;
  stat?: string;
  icon: "thermometer" | "fish" | "chart" | "age" | "warning" | "scale";
}

export const TFM_KEY_FINDINGS: TFMFinding[] = [
  {
    id: "sst-warming",
    title: "Cantabrian Sea warming",
    description:
      "SST increased significantly between 1992 and 2024, with a trend of +0.031 °C/year (R² = 0.49; p < 0.001). Minimum in 1999 (~15 °C) and maximum in 2023 (>17 °C).",
    stat: "+0.031 °C/yr",
    icon: "thermometer",
  },
  {
    id: "stock-aging",
    title: "Ageing of the spawning stock",
    description:
      "Median age rose from 4–5 years (1997–2008) to 8 years in 2023–2024, suggesting reduced recruitment of young fish or delayed maturation.",
    stat: "8 yrs (2024)",
    icon: "age",
  },
  {
    id: "size-weight-recovery",
    title: "Length and weight recovery since 2013",
    description:
      "After a decline in 2013, median length grew from ~35 cm to 38.9 cm (2024) and weight from ~300 g to 406.4 g — a more homogeneous, larger spawning population.",
    stat: "38.9 cm · 406 g",
    icon: "fish",
  },
  {
    id: "kn-fluctuation",
    title: "Fluctuating condition index (Kn)",
    description:
      "Kn reached a historic low of 0.93 in 2016 (−13.5% vs 1992) and recovered to 1.05 in 2023. It is the only parental trait with a long-term downward trend.",
    stat: "Kn min 0.93 (2016)",
    icon: "scale",
  },
  {
    id: "glm-results",
    title: "GLM models — Key effects",
    description:
      "Age: positive effect on length, weight and Kn (p < 0.001). Year and SST: negative effect. Significant year×SST interaction — thermal impact on parental traits intensifies over time.",
    stat: "R² length 59.3%",
    icon: "chart",
  },
  {
    id: "management",
    title: "Management implications",
    description:
      "Parental attributes are modulated by demographic and environmental factors. Integrating them into stock assessment is essential under the Ecosystem Approach (EAF), especially with sustained warming and fishing pressure.",
    stat: "EAF · ICES 2024",
    icon: "warning",
  },
];

export const TFM_GLM_STATS = [
  { trait: "Length", r2: "59.3%", sstEffect: "−42.15 cm/°C", model: "Gaussian GLM" },
  { trait: "Weight", r2: "58.6%", sstEffect: "−1299 g/°C", model: "Gaussian GLM" },
  { trait: "Kn", r2: "4.9%", sstEffect: "−2.025/°C", model: "Gaussian GLM" },
] as const;

export const TFM_HYPOTHESIS =
  "Sea surface temperature (SST) significantly influences parental traits of Northeast Atlantic mackerel, controlling for age and sampling year.";

export const TFM_METHODOLOGY = {
  data: "PELACUS surveys (IEO-CSIC), 1992–2024. Mature individuals (Walsh et al. 2007, stages 3–5), age < 15 years.",
  model: "Y ~ year + age + SST + year×SST",
  variables: ["Length (cm)", "Weight (g)", "Kn (Le Cren)", "SST (°C)", "Age"],
  sstSource: "ERDDAP NOAA — median 43.65°N, 6.5°W",
} as const;
