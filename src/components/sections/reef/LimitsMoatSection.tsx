import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import {
  HONEST_LIMITS,
  MOAT_ITEMS,
  VIABILITY_MATRIX,
} from "@/lib/reef-prior/business";

export default function LimitsMoatSection() {
  return (
    <section id="viabilidad" className="section-container">
      <PitchSectionHeader
        label="Viabilidad"
        title="Honestidad comercial y ventaja defendible"
        subtitle="El foso no es el Random Forest: es datos locales, validación, flujo operativo y confianza institucional."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 font-display text-lg text-coral-400">
            Lo que impide venderlo hoy como alerta global
          </h3>
          <div className="space-y-3">
            {HONEST_LIMITS.map((limit) => (
              <article key={limit.title} className="glass-card text-sm">
                <h4 className="font-semibold text-white">{limit.title}</h4>
                <p className="mt-1 leading-relaxed text-slate-400">{limit.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg text-ocean-300">
            Ventaja competitiva
          </h3>
          <ul className="space-y-2">
            {MOAT_ITEMS.map((item) => (
              <li
                key={item}
                className="flex gap-2 text-sm text-slate-300"
              >
                <span className="text-ocean-400">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="viability-table w-full text-left text-sm">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-slate-400">Dimensión</th>
                  <th className="px-4 py-3 text-slate-400">Valoración</th>
                </tr>
              </thead>
              <tbody>
                {VIABILITY_MATRIX.map((row) => (
                  <tr key={row.dimension} className="border-t border-white/5">
                    <td className="px-4 py-2.5 text-slate-300">{row.dimension}</td>
                    <td className="px-4 py-2.5 font-medium text-ocean-300">
                      {row.rating}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
