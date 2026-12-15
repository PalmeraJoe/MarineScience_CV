import fs from "fs";
import path from "path";
import {
  TFM2_FIGURES_DIR,
  TFM2_REPORTS_DIR,
  THESIS_FIGURES,
  THESIS_SECTIONS,
  type ThesisFigureSlug,
  type ThesisSectionId,
} from "./config";

export function getThesisSectionMeta() {
  return THESIS_SECTIONS.map(({ id, label }) => ({ id, label }));
}

export function loadThesisSection(sectionId: ThesisSectionId): {
  id: string;
  label: string;
  content: string;
} {
  const entry = THESIS_SECTIONS.find((s) => s.id === sectionId);
  if (!entry) {
    throw new Error(`Unknown thesis section: ${sectionId}`);
  }

  const filePath = path.join(TFM2_REPORTS_DIR, entry.file);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Thesis file not found: ${entry.file}`);
  }

  return {
    id: entry.id,
    label: entry.label,
    content: fs.readFileSync(filePath, "utf-8"),
  };
}

export function loadThesisFigure(slug: ThesisFigureSlug): Buffer {
  if (!THESIS_FIGURES.includes(slug)) {
    throw new Error(`Unknown figure: ${slug}`);
  }

  const filePath = path.join(TFM2_FIGURES_DIR, `${slug}.png`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Figure not found: ${slug}.png`);
  }

  return fs.readFileSync(filePath);
}
