/** Professional profile — Reefscapers / IMR Dauin demo. */

export const PROFILE = {
  name: "Raúl Acuña Ruiz",
  /** Hero headline under the name — one hook */
  hookTitle: "From bleaching data to living reefs",
  hook:
    "Marine biologist and Rescue Diver turning coral science, field time and honest models into restoration-ready work — next stop IMR Dauin, then reef teams like Reefscapers.",
  role: "Marine biologist · Reef data & field science",
  summary:
    "Marine sciences (UVigo) and sustainable fisheries management (ULPGC), with a recently completed MSc in Data Science. I combine coral-bleaching analysis, Ocean Data Platform workflows, and daily operational work at a fish market with PADI Rescue Diver experience across Spain. Next: confirmed IMR placement in Dauin (May) — Divemaster + coral research assistant — aiming at reef restoration and guest education roles such as Reefscapers.",
  location: "Spain",
  email: "acrzrl38@gmail.com",
  badges: [
    "PADI Rescue Diver",
    "MSc Data Science · completed",
    "IMR Dauin · accepted May",
  ],
  cvPath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/documents/Raul_Acuna_CV.pdf`,
  tfm1PdfPath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/documents/tfm-pesquerias.pdf`,
  tfm2MemoriaPath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/documents/tfm2-memoria.pdf`,
  /**
   * Dive clip. Locally: /public/videos. On GitHub Pages LFS pointers are not
   * served as media, so production uses the GitHub LFS media CDN URL.
   */
  diveVideoUrl: process.env.NEXT_PUBLIC_BASE_PATH
    ? "https://media.githubusercontent.com/media/PalmeraJoe/MarineScience_CV/main/public/videos/dive-spain.mp4?v=34392"
    : "/videos/dive-spain.mp4",
  socials: {
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/raulruiz29",
      color: "#0A66C2",
    },
    github: {
      label: "GitHub",
      href: "https://github.com/PalmeraJoe",
      color: "#E6EDF3",
    },
    /** Update the handle if your Instagram username differs */
    instagram: {
      label: "Instagram",
      href: "https://www.instagram.com/raulruiz29/",
      color: "#E4405F",
    },
  },
} as const;

export const SKILL_PILLARS = [
  {
    title: "Reef & field",
    items: [
      "Coral bleaching severity classification (NOAA CRW / DHW)",
      "PADI Rescue Diver · snorkel & dive sites across Spain",
      "IMR Dauin (May) — Divemaster + coral research assistant",
    ],
  },
  {
    title: "Data & monitoring",
    items: [
      "Ocean Data Platform (ODP Academy) + QGIS — coral / MPA layers",
      "R, Python, spatial validation, SHAP explainability",
      "TFM utility — human-in-the-loop decision support for reef alerts",
    ],
  },
  {
    title: "People & operations",
    items: [
      "Guest-ready English + Spanish",
      "Marine biologist & technical assistant — San Juan port fish market (Redondela)",
      "Reports, talks and visual storytelling for non-specialists",
    ],
  },
] as const;

export const TFM1_CARD = {
  id: "tfm1",
  label: "Thesis 1 · ULPGC",
  title: "Influence of temperature on parental attributes of mackerel",
  species: "Scomber scombrus",
  period: "1992–2024 · PELACUS (IEO-CSIC)",
  hook: "GLM models and temporal variability of age, length, weight and Kn under Cantabrian warming.",
} as const;

export const TFM2_CARD = {
  id: "tfm2",
  label: "MSc Data Science thesis",
  title: "Classifying coral bleaching severity",
  dataset: "Global Bleaching & Environmental Data · NOAA CRW",
  period: "34,515 obs. · 11,068 sites",
  hook: "ML pipeline with spatially honest validation, Coral Reef Watch baseline and SHAP explainability — the scientific base for prioritising reef monitoring.",
} as const;

export const TFM2_FINDINGS = [
  {
    title: "Site-level validation",
    stat: "PR-AUC 0.514",
    text: "Depth-capped Random Forest (max_depth=8) + DHW keeps operational value on monitored networks.",
  },
  {
    title: "Method honesty",
    stat: "Δ F1 −4.4%",
    text: "Grouping by Site_ID yields a bounded drop versus collapse of an unregularised forest.",
  },
  {
    title: "NOAA competitor",
    stat: "Recall 33.8%",
    text: "CRW DHW≥4 sets the bar; added value is prioritisation and local calibration.",
  },
  {
    title: "Geographic transfer",
    stat: "36% applicability",
    text: "Leave-one-ocean-out: limited generalisation; the model needs an explicit applicability area.",
  },
] as const;
