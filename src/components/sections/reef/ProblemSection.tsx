import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import { PROBLEM_POINTS, VALUE_PROPOSITION } from "@/lib/reef-prior/business";

export default function ProblemSection() {
  return (
    <section id="problema" className="section-container">
      <PitchSectionHeader
        label="Problema"
        title="Campañas costosas, presupuesto limitado"
        subtitle="El blanqueamiento coralino exige decisiones operativas bajo restricción presupuestaria. La ciencia del TFM2 demuestra que hay valor en priorizar, no solo en predecir."
      />

      <ul className="grid gap-4 md:grid-cols-3">
        {PROBLEM_POINTS.map((point) => (
          <li key={point} className="glass-card-hover text-sm leading-relaxed text-slate-300">
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="glass-panel border-ocean-400/30">
          <p className="text-xs uppercase tracking-widest text-ocean-400">Vendemos</p>
          <p className="mt-2 text-lg text-white">{VALUE_PROPOSITION.sell}</p>
        </div>
        <div className="glass-panel border-white/10">
          <p className="text-xs uppercase tracking-widest text-slate-500">No vendemos</p>
          <p className="mt-2 text-lg text-slate-400">{VALUE_PROPOSITION.notSell}</p>
        </div>
      </div>
    </section>
  );
}
