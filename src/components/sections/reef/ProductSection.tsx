import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import { PLATFORM_FEATURES } from "@/lib/reef-prior/business";

export default function ProductSection() {
  return (
    <section id="producto" className="section-container">
      <PitchSectionHeader
        label="Producto"
        title="Plataforma de priorización de inspecciones"
        subtitle="La lista priorizada, el umbral operativo y la integración con el calendario de campañas constituyen el producto. La predicción es solo uno de sus componentes."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PLATFORM_FEATURES.map((feature) => (
          <div key={feature} className="glass-card-hover flex gap-3 text-sm text-slate-300">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ocean-400" />
            {feature}
          </div>
        ))}
      </div>

      <figure className="mt-10 overflow-hidden rounded-2xl border border-white/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/api/tfm2-thesis/figures/pipeline_pronostico"
          alt="Pipeline de pronóstico operativo del TFM"
          className="w-full bg-ocean-950/80"
          loading="lazy"
        />
        <figcaption className="px-4 py-3 text-center text-xs text-slate-500">
          Figura del TFM2 — pipeline CRISP-DM (solo lectura)
        </figcaption>
      </figure>
    </section>
  );
}
