"use client";

import { motion } from "framer-motion";
import { fadeUpVariants } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import {
  HERO_STATS,
  PRODUCT_NAME,
  PRODUCT_TAGLINE,
} from "@/lib/reef-prior/business";

export default function ReefHeroSection() {
  const hydrated = useHydrated();

  return (
    <section className="relative flex min-h-[88vh] flex-col items-center justify-center pt-24 pb-10">
      <div className="relative z-10 mx-auto flex w-full flex-col items-center text-center">
        <motion.div
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="imr-badge">
            <span>Propuesta de negocio · TFM2</span>
          </div>
        </motion.div>

        <motion.h1
          className="max-w-4xl font-display text-4xl font-semibold tracking-tight text-white md:text-6xl"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.2 }}
        >
          <span className="gradient-text">{PRODUCT_NAME}</span>
        </motion.h1>

        <motion.p
          className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-200 md:text-xl"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.35 }}
        >
          Plataforma de{" "}
          <span className="text-ocean-400">priorización de inspecciones</span>{" "}
          para gestores de arrecifes — apoyo a decisiones, no alerta global
          autónoma.
        </motion.p>

        <motion.p
          className="mt-5 max-w-2xl text-base italic text-ocean-300/90"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.45 }}
        >
          «{PRODUCT_TAGLINE}»
        </motion.p>

        <motion.div
          className="mt-10 grid grid-cols-3 gap-4 md:gap-8"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.55 }}
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="metric-chip">
              <span className="metric-chip-value">{stat.value}</span>
              <span className="metric-chip-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.65 }}
        >
          <a href="#producto" className="btn-imr min-w-[10rem]">
            Ver producto
          </a>
          <a href="#memoria" className="btn-imr-outline min-w-[10rem]">
            Memoria TFM
          </a>
        </motion.div>
      </div>
    </section>
  );
}
