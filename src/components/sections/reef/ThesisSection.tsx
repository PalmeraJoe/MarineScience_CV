"use client";

import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import ThesisReader from "@/components/thesis/ThesisReader";

export default function ThesisSection() {
  return (
    <section id="tfm2-memoria" className="section-container">
      <PitchSectionHeader
        label="TFM 2 · Documento"
        title="Memoria — solo lectura"
        subtitle="Fuente inmutable: TFM2/reports/. Clasificación de severidad del blanqueamiento coralino (Máster Data Science)."
      />
      <ThesisReader />
    </section>
  );
}
