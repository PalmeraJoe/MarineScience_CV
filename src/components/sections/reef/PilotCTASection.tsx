"use client";

import { motion } from "framer-motion";
import { scrollViewport } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";

export default function PilotCTASection() {
  const hydrated = useHydrated();

  return (
    <section id="piloto" className="section-container pb-16">
      <motion.div
        initial={hydrated ? { opacity: 0, y: 16 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={scrollViewport}
        className="glass-panel mx-auto max-w-3xl text-center"
      >
        <p className="text-sm uppercase tracking-widest text-ocean-400">
          Siguiente paso
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-white md:text-3xl">
          Piloto en una AMP concreta
        </h2>
        <p className="mt-4 text-slate-300">
          Demostrar con el mismo número de inmersiones: más eventos severos
          detectados, menos visitas a emplazamientos de baja prioridad, y
          trazabilidad para responsables y financiadores.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#memoria" className="btn-imr">
            Revisar evidencia científica
          </a>
          <a
            href="mailto:raul.acuna@example.com?subject=Piloto%20ReefInspect%20Prior"
            className="btn-imr-outline"
          >
            Proponer piloto
          </a>
        </div>
      </motion.div>
    </section>
  );
}
