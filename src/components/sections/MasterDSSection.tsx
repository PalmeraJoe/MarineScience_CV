"use client";

import { motion } from "framer-motion";
import { scrollViewport, sectionHeaderVariants } from "@/lib/motion";
import { MASTER_DS_PROJECT, TFM2_SOURCES } from "@/lib/tfm2/project";
import { evaluateGrowthModels } from "@/lib/tfm2/mseEvaluation";

export default function MasterDSSection() {
  const models = evaluateGrowthModels();
  const best = models.reduce((a, b) => (a.aic < b.aic ? a : b));

  return (
    <section id="master-ds" className="relative py-16 lg:py-24">
      <div className="section-container !pb-4 !pt-0">
        <div className="mb-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-coral-500/40 to-transparent" />
          <span className="text-xs uppercase tracking-widest text-coral-400">
            Independent project · MSc DS
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-coral-500/40 to-transparent" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={sectionHeaderVariants}
          className="mb-8"
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-coral-400">
            MSc Data Science · In progress
          </p>
          <h2 className="section-title text-balance">
            Predictive model under climate change
          </h2>
          <p className="section-subtitle max-w-3xl">
            {MASTER_DS_PROJECT.hypothesis} {MASTER_DS_PROJECT.note}
          </p>
        </motion.div>

        <div className="glass-card mb-8 border-coral-500/20">
          <p className="text-xs uppercase tracking-wider text-slate-500">
            Bibliographic sources (TFM2/)
          </p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            {MASTER_DS_PROJECT.sources.map((d) => (
              <li key={d}>· {d}</li>
            ))}
          </ul>
        </div>

        <h3 className="mb-4 font-display text-lg font-semibold text-ocean-300">
          Predictive model validation (Haddon 2011)
        </h3>
        <p className="mb-6 max-w-2xl text-sm text-slate-500">
          A polynomial may fit as well as VBGF, but only the explanatory model
          extrapolates with biological meaning under new climate scenarios.
        </p>

        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-ocean-900/60 text-left text-slate-500">
                <th className="px-5 py-3 font-medium">Model</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">RMSE</th>
                <th className="px-5 py-3 font-medium">R²</th>
                <th className="px-5 py-3 font-medium">AIC</th>
              </tr>
            </thead>
            <tbody>
              {models.map((m) => (
                <tr
                  key={m.name}
                  className={`border-b border-white/5 text-slate-300 last:border-0 ${
                    m.name === best.name ? "bg-ocean-500/10" : ""
                  }`}
                >
                  <td className="px-5 py-3 font-medium text-white">
                    {m.name}
                    {m.name === best.name && (
                      <span className="ml-2 text-xs text-ocean-400">
                        ← lowest AIC
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3 capitalize text-slate-400">
                    {m.type}
                  </td>
                  <td className="px-5 py-3 font-mono">{m.rmse.toFixed(2)}</td>
                  <td className="px-5 py-3 font-mono">{m.r2.toFixed(3)}</td>
                  <td className="px-5 py-3 font-mono text-ocean-300">
                    {m.aic.toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-slate-600">
          {TFM2_SOURCES.beverton1992.file.split("/").pop()} ·{" "}
          {TFM2_SOURCES.haddon2011.file.split("/").pop()}
        </p>
      </div>
    </section>
  );
}
