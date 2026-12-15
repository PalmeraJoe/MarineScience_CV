"use client";

import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import { TFM1_CARD } from "@/lib/profile";

/** Puente visual antes de los hallazgos detallados del TFM1. */
export default function TFM1IntroSection() {
  return (
    <section id="tfm1" className="section-container !pb-4">
      <PitchSectionHeader
        label={TFM1_CARD.label}
        title={TFM1_CARD.title}
        subtitle={`${TFM1_CARD.species} · ${TFM1_CARD.period}. ${TFM1_CARD.hook}`}
      />
    </section>
  );
}
