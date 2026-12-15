"use client";

import { Download } from "lucide-react";
import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import CoralTfmCharts3D from "@/components/charts/CoralTfmCharts3D";
import { PROFILE, TFM2_FINDINGS } from "@/lib/profile";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function TFM2ShowcaseSection() {
  const { t } = useLanguage();

  return (
    <section id="tfm2" className="section-container !py-6 lg:!py-8">
      <PitchSectionHeader
        label={t.tfm2.label}
        title={t.tfm2.title}
        subtitle={t.tfm2.subtitle}
        className="!mb-4"
      />

      <div className="mb-5 flex flex-wrap gap-3">
        <a
          href={PROFILE.tfm2MemoriaPath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-ocean-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ocean-400"
        >
          <Download className="h-4 w-4" />
          {t.tfm2.readPdf}
        </a>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        {t.tfm2.findings.map((finding, i) => (
          <article key={finding.title} className="glass-card-hover !p-4">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-white">
                {finding.title}
              </h3>
              <span className="shrink-0 rounded-full bg-ocean-500/20 px-2 py-0.5 font-mono text-xs text-ocean-300">
                {TFM2_FINDINGS[i]?.stat}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">{finding.text}</p>
          </article>
        ))}
      </div>

      <CoralTfmCharts3D />
    </section>
  );
}
