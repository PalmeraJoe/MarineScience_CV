/** Career timeline entry */
export interface TimelineEntry {
  id: string;
  title: string;
  institution: string;
  period?: string;
  highlight?: string;
  icon: "briefcase" | "graduation" | "award" | "flask" | "waves" | "map";
}

export const TRAJECTORY_DATA: TimelineEntry[] = [
  {
    id: "lonja",
    title: "Marine biologist & technical assistant",
    institution: "San Juan port fish market · Redondela",
    period: "Current",
    highlight:
      "Day-to-day fisheries operations: biological support, technical assistance and contact with the sector — pace, responsibility and applied marine science.",
    icon: "briefcase",
  },
  {
    id: "imr-dauin",
    title: "Research Assistant + Divemaster",
    institution: "IMR · Dauin, Philippines",
    period: "Accepted · May",
    highlight:
      "Confirmed place: PADI Divemaster pathway and coral research assistant training — reef surveys, impact protocols and underwater field work.",
    icon: "waves",
  },
  {
    id: "odp",
    title: "Ocean Data Platform Academy",
    institution: "ODP / HubOcean",
    period: "Recent",
    highlight:
      "Python + ODP API and QGIS: coral reef layers (UNEP-WCMC), seagrass, ProtectedSeas; GeoJSON workflows for Negros / Dauin–Apo and Galicia (Cíes).",
    icon: "map",
  },
  {
    id: "master-ds",
    title: "MSc Data Science & Business Analytics",
    institution: "Indra / UCAV",
    period: "Completed recently",
    highlight:
      "Thesis track on coral bleaching severity classification (NOAA CRW) with spatially honest validation — flagship project on this page.",
    icon: "graduation",
  },
  {
    id: "csic-ieo",
    title: "Research Fisheries Data Specialist",
    institution: "CSIC-IEO Vigo",
    period: "May – Sep 2025",
    highlight:
      "PELACUS campaigns (1992–2024): SST impact on mackerel, R & Python workflows, regularised regression and reproducible fisheries reporting.",
    icon: "briefcase",
  },
  {
    id: "master-pesquerias",
    title: "MSc Sustainable Management of Fishery Resources",
    institution: "ULPGC",
    period: "9.4/10 · 2024–2025",
    highlight:
      "Thesis: temperature and parental attributes of Iberian mackerel. Fisheries science, biological modelling in R, MPA plans & stakeholders.",
    icon: "award",
  },
  {
    id: "grado-mar",
    title: "BSc Marine Sciences",
    institution: "University of Vigo",
    period: "2019–2024",
    highlight:
      "Thesis: beach-width variability, artisanal fishing and shellfish gathering — satellite imagery and in situ observations.",
    icon: "flask",
  },
];

/** Goals — Reefscapers + IMR alignment */
export interface GoalCard {
  id: string;
  title: string;
  description: string;
  icon: "field" | "photogrammetry" | "workflow";
}

export const GOALS_DATA: GoalCard[] = [
  {
    id: "coral-field",
    title: "Coral restoration field work",
    description:
      "Support fragment collection, transplanting, frame maintenance and photo monitoring — the daily craft of reefscaping teams.",
    icon: "field",
  },
  {
    id: "guest-ocean",
    title: "Guest education & ocean time",
    description:
      "Guided snorkels, marine-life talks and clear storytelling — turning science into memorable resort experiences.",
    icon: "photogrammetry",
  },
  {
    id: "data-to-decision",
    title: "From data to decisions",
    description:
      "Reports, evidence packages and decision-support flows from the TFM so monitoring feeds real human choices on the reef.",
    icon: "workflow",
  },
];
