import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import { PRICING_TIERS } from "@/lib/reef-prior/business";

export default function BusinessModelSection() {
  return (
    <section id="modelo" className="section-container">
      <PitchSectionHeader
        label="Modelo de ingresos"
        title="Piloto → suscripción → servicios"
        subtitle="Cuota inicial de implantación + suscripción anual, ajustada por estaciones, frecuencia de actualización y nivel de soporte."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => (
          <article key={tier.name} className="glass-panel flex flex-col">
            <h3 className="font-display text-xl font-semibold text-ocean-300">
              {tier.name}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
              {tier.description}
            </p>
            <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
              {tier.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-ocean-400">·</span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        El precio debe reflejar campañas evitadas, horas de buceo ahorradas y
        menor probabilidad de omitir un episodio severo — no el número de
        predicciones.
      </p>
    </section>
  );
}
