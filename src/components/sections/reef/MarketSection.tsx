import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import { BUYER_SEGMENTS } from "@/lib/reef-prior/business";

export default function MarketSection() {
  return (
    <section id="mercado" className="section-container">
      <PitchSectionHeader
        label="Mercado"
        title="¿Quién pagaría?"
        subtitle="Comprador principal: gestión pública y conservación marina. Segmentos secundarios: turismo costero y blue finance — fase posterior."
      />

      <ol className="space-y-3">
        {BUYER_SEGMENTS.map((segment, index) => (
          <li
            key={segment}
            className="glass-card-hover flex items-start gap-4 text-sm text-slate-300"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ocean-400/20 text-sm font-semibold text-ocean-300">
              {index + 1}
            </span>
            {segment}
          </li>
        ))}
      </ol>
    </section>
  );
}
