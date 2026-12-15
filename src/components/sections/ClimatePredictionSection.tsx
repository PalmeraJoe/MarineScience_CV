"use client";

import { motion } from "framer-motion";
import { scrollViewport, sectionHeaderVariants } from "@/lib/motion";
import {
  CLIMATE_PROJECTION,
  MASTER_DS_PROJECT,
  MERLUZA_ATLANTICO,
} from "@/lib/tfm2/project";
import { climateEffectSummary } from "@/lib/tfm2/mseEvaluation";
import L50VsSSTChart from "@/components/charts/L50VsSSTChart";

export default function ClimatePredictionSection() {
  const { startYear, endYear, deltaSST, horizonYears } = CLIMATE_PROJECTION;
  const effect = climateEffectSummary();

  return (
    <section id="climate-model" className="relative py-16 lg:py-24">
      <div className="section-container !pb-6 !pt-0">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={sectionHeaderVariants}
          className="mb-8"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-coral-400">
            MSc DS · L50 vs temperature
          </p>
          <h2 className="section-title text-balance">
            How{" "}
            <span className="text-ocean-400">L<sub>50</sub></span> changes with
            rising temperature
          </h2>
          <p className="section-subtitle max-w-3xl">
            Predictive model based on{" "}
            <strong className="text-ocean-300">Beverton (1992)</strong> and{" "}
            <strong className="text-ocean-300">Haddon (2011)</strong>. Scenario:
            SST {effect.sstStart}°C → {effect.sstEnd.toFixed(1)}°C ({startYear}–
            {endYear}).
          </p>
        </motion.div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="glass-card border-ocean-500/20">
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Direction of effect
            </p>
            <p className="mt-2 font-display text-lg font-semibold text-coral-400">
              ↓ Decrease
            </p>
            <p className="mt-1 text-sm text-slate-400">
              As SST rises, L<sub>50</sub> falls — smaller size at maturity with
              warming.
            </p>
          </div>
          <div className="glass-card border-coral-500/20">
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Magnitude of effect
            </p>
            <p className="mt-2 font-display text-lg font-semibold text-white">
              {effect.L50Start.toFixed(2)} → {effect.L50End.toFixed(2)} cm
            </p>
            <p className="mt-1 text-sm text-slate-400">
              ΔL<sub>50</sub> ={" "}
              <strong className="text-coral-300">
                {effect.deltaL50.toFixed(2)} cm
              </strong>{" "}
              ({effect.pctChange.toFixed(2)}%) over {horizonYears} years. ≈{" "}
              {effect.perDegree.toFixed(1)} cm/°C
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-3 text-xs">
          <span className="rounded-full border border-ocean-500/30 bg-ocean-500/10 px-3 py-1 text-ocean-300">
            L50 baseline: {MERLUZA_ATLANTICO.L50.toFixed(1)} cm
          </span>
          <span className="rounded-full border border-white/10 px-3 py-1 text-slate-500">
            L∞ = {MERLUZA_ATLANTICO.Linf} cm · Lm/L∞ = {MERLUZA_ATLANTICO.Lm_Linf}
          </span>
          <span className="rounded-full border border-coral-500/30 bg-coral-500/10 px-3 py-1 text-coral-300">
            ΔSST = +{deltaSST}°C / {horizonYears} yr
          </span>
        </div>

        <L50VsSSTChart />
      </div>

      <div className="section-container !pt-6">
        <p className="text-center text-xs text-slate-600">
          {MASTER_DS_PROJECT.title} — {MASTER_DS_PROJECT.species}
        </p>
      </div>
    </section>
  );
}
