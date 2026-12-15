"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { IMR_COURSE } from "@/lib/imr";
import { fadeUpVariants } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";

export default function HeroSection() {
  const hydrated = useHydrated();

  return (
    <section className="relative flex min-h-[88vh] flex-col items-center justify-center pt-24 pb-10">
      <div className="relative z-10 mx-auto flex w-full flex-col items-center text-center">
        <motion.div
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.15 }}
          className="mb-8"
        >
          <div className="imr-badge">
            <span>{IMR_COURSE.orgShort} · Application Portfolio</span>
          </div>
        </motion.div>

        <motion.h1
          className="font-display text-4xl font-semibold tracking-tight text-white md:text-6xl lg:text-7xl"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.3 }}
        >
          Raúl Acuña{" "}
          <span className="gradient-text">Ruiz</span>
        </motion.h1>

        <motion.p
          className="mt-8 max-w-xl text-xl leading-relaxed text-slate-200 md:text-2xl"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.45 }}
        >
          Marine Scientist ·{" "}
          <span className="text-ocean-400">Fisheries Data Analyst</span>
        </motion.p>

        <motion.p
          className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.58 }}
        >
          Quantitative marine research, 3D data visualisation and evidence-based
          fisheries analysis — portfolio for the IMR internship application.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.72 }}
        >
          <a href="#trayectoria" className="btn-imr min-w-[10rem]">
            View trajectory
          </a>
          <a href="#tfm-research" className="btn-imr-outline min-w-[10rem]">
            3D Research charts
          </a>
        </motion.div>

        <motion.a
          href={IMR_COURSE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-ocean-400"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.82 }}
        >
          IMR course page
          <ExternalLink className="h-3.5 w-3.5" />
        </motion.a>
      </div>
    </section>
  );
}
