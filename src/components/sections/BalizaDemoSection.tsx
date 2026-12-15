"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CheckCircle2, Eye, MapPin, Shield } from "lucide-react";
import { fadeUpVariants, scrollViewport } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type Step = "alert" | "evidence" | "options" | "decided";

const STEP_IDS: Step[] = ["alert", "evidence", "options", "decided"];

/**
 * Compact interactive mock of a decision-support flow derived from the coral TFM —
 * not a product brand; demo of how thesis science becomes operational decisions.
 */
export default function BalizaDemoSection() {
  const hydrated = useHydrated();
  const { t } = useLanguage();
  const [step, setStep] = useState<Step>("alert");
  const [choice, setChoice] = useState<string | null>(null);

  return (
    <section id="tfm-utility" className="section-container">
      <motion.div
        initial={hydrated ? "hidden" : false}
        whileInView="visible"
        viewport={scrollViewport}
        variants={fadeUpVariants}
        className="section-heading mb-8"
      >
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-ocean-400">
          {t.utility.label}
        </p>
        <h2 className="section-title">{t.utility.title}</h2>
        <p className="section-subtitle">{t.utility.subtitle}</p>
      </motion.div>

      <div className="glass-panel">
        <div className="mb-6 flex flex-wrap gap-2">
          {STEP_IDS.map((id, i) => (
            <button
              key={id}
              type="button"
              onClick={() => setStep(id)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                step === id
                  ? "bg-ocean-500 text-white"
                  : "border border-white/10 bg-white/5 text-slate-400 hover:border-ocean-400/40 hover:text-ocean-300"
              }`}
            >
              {t.utility.steps[i]}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === "alert" && (
            <motion.div
              key="alert"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]"
            >
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-5">
                <div className="mb-3 flex items-center gap-2 text-amber-300">
                  <AlertTriangle className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Candidate alert · Moderate bleaching risk
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Spot · North lagoon frame cluster
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  DHW rising · model severity band Moderate · CRW watch level
                  elevated. Rule version v3.2 triggered on indicator package
                  “thermal_stress_7d”.
                </p>
                <button
                  type="button"
                  onClick={() => setStep("evidence")}
                  className="btn-imr mt-5"
                >
                  {t.utility.openEvidence}
                </button>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/30 p-5">
                <div className="mb-3 flex items-center gap-2 text-ocean-300">
                  <MapPin className="h-4 w-4" />
                  <span className="text-xs uppercase tracking-wider">Scope</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>· Site network: resort house reef</li>
                  <li>· Uncertainty: medium (local calibration pending)</li>
                  <li>· Epistemic label: rule-supported, model-assisted</li>
                  <li>· Human review required before action</li>
                </ul>
              </div>
            </motion.div>
          )}

          {step === "evidence" && (
            <motion.div
              key="evidence"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-ocean-300">
                <Eye className="h-5 w-5" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Evidence package
                </h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { t: "Observation", d: "SST anomaly +0.9 °C · last 7 days" },
                  { t: "Indicator", d: "DHW 4.2 · CRW Alert Level 1" },
                  { t: "Model note", d: "P(severe) 0.31 · SHAP: DHW, SST, depth" },
                ].map((item) => (
                  <div
                    key={item.t}
                    className="rounded-xl border border-white/10 bg-black/25 p-4"
                  >
                    <p className="text-xs uppercase tracking-wider text-ocean-400">
                      {item.t}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">{item.d}</p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStep("options")}
                className="btn-imr"
              >
                {t.utility.assemble}
              </button>
            </motion.div>
          )}

          {step === "options" && (
            <motion.div
              key="options"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-ocean-300">
                <Shield className="h-5 w-5" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Action options (human decides)
                </h3>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {[
                  {
                    id: "inspect",
                    title: "Prioritise inspection",
                    text: "Schedule snorkel/dive check of frames this week.",
                  },
                  {
                    id: "monitor",
                    title: "Increase photo monitoring",
                    text: "Daily photos + note guest briefings if stress persists.",
                  },
                  {
                    id: "hold",
                    title: "Hold · watch only",
                    text: "Keep thermal watch; no field surge unless DHW rises.",
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setChoice(opt.title);
                      setStep("decided");
                    }}
                    className={`rounded-xl border p-4 text-left transition ${
                      choice === opt.title
                        ? "border-ocean-400 bg-ocean-500/20"
                        : "border-white/10 bg-black/25 hover:border-ocean-400/40"
                    }`}
                  >
                    <p className="font-display font-semibold text-white">
                      {opt.title}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">{opt.text}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === "decided" && (
            <motion.div
              key="decided"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5"
            >
              <div className="mb-3 flex items-center gap-2 text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {t.utility.decided}
                </span>
              </div>
              <p className="font-display text-xl font-semibold text-white">
                {choice ?? "Prioritise inspection"}
              </p>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                {t.utility.decidedBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setChoice(null);
                  setStep("alert");
                }}
                className="btn-imr-outline mt-5"
              >
                {t.utility.replay}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
