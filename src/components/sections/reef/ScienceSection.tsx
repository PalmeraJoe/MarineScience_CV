"use client";

import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import {
  KEY_METRICS,
  OPERATIONAL_SCENARIOS,
} from "@/lib/reef-prior/business";

const FIGURE_PAIRS = [
  {
    slug: "baseline_crw",
    caption: "Baseline Coral Reef Watch vs modelos ML",
  },
  {
    slug: "shap_summary",
    caption: "Explicabilidad SHAP — factores de severidad",
  },
  {
    slug: "esquemas_validacion",
    caption: "Esquemas de validación espacial",
  },
  {
    slug: "area_aplicabilidad",
    caption: "Área de aplicabilidad geográfica",
  },
] as const;

export default function ScienceSection() {
  return (
    <section id="evidencia" className="section-container">
      <PitchSectionHeader
        label="Evidencia científica"
        title="Resultados honestos del TFM2"
        subtitle="Métricas validadas espacialmente. El competidor real no es otra startup: es NOAA CRW más la hoja de cálculo del gestor."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KEY_METRICS.map((metric) => (
          <div key={metric.label} className="metric-card">
            <p className="metric-card-value">{metric.value}</p>
            <p className="metric-card-label">{metric.label}</p>
            <p className="mt-1 text-xs text-slate-500">{metric.context}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {OPERATIONAL_SCENARIOS.map((scenario) => (
          <article key={scenario.title} className="glass-panel">
            <h3 className="font-display text-lg font-semibold text-white">
              {scenario.title}
            </h3>
            <p className="mt-2 text-sm text-ocean-300">{scenario.question}</p>
            <p className="mt-3 font-mono text-sm text-ocean-400">{scenario.metric}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              {scenario.note}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {FIGURE_PAIRS.map((fig) => (
          <figure
            key={fig.slug}
            className="overflow-hidden rounded-2xl border border-white/10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/api/tfm2-thesis/figures/${fig.slug}`}
              alt={fig.caption}
              className="w-full bg-ocean-950/80"
              loading="lazy"
            />
            <figcaption className="px-3 py-2 text-center text-xs text-slate-500">
              {fig.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
