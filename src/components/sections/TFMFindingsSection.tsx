"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  BarChart3,
  Download,
  Fish,
  Scale,
  Thermometer,
  Users,
} from "lucide-react";
import {
  TFM_GLM_STATS,
  TFM_HYPOTHESIS,
  TFM_KEY_FINDINGS,
  TFM_META,
  TFM_METHODOLOGY,
  type TFMFinding,
} from "@/lib/tfm/findings";
import {
  cardPopVariants,
  scrollViewport,
  sectionHeaderVariants,
  staggerContainerVariants,
} from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const ICON_MAP = {
  thermometer: Thermometer,
  fish: Fish,
  chart: BarChart3,
  age: Users,
  warning: AlertTriangle,
  scale: Scale,
} as const;

function FindingCard({ finding }: { finding: TFMFinding }) {
  const Icon = ICON_MAP[finding.icon];

  return (
    <motion.article
      variants={cardPopVariants}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass-card-hover"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="rounded-xl bg-ocean-600/20 p-2.5">
          <Icon className="h-5 w-5 text-ocean-400" />
        </div>
        {finding.stat && (
          <span className="shrink-0 rounded-full bg-coral-500/15 px-2.5 py-1 text-xs font-medium text-coral-400">
            {finding.stat}
          </span>
        )}
      </div>
      <h3 className="font-display text-base font-semibold text-white">
        {finding.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        {finding.description}
      </p>
    </motion.article>
  );
}

export default function TFMFindingsSection() {
  const hydrated = useHydrated();
  const { t } = useLanguage();

  return (
    <section id="tfm1" className="section-container">
      <motion.div
        initial={hydrated ? "hidden" : false}
        whileInView="visible"
        viewport={scrollViewport}
        variants={sectionHeaderVariants}
        className="section-heading mb-12"
      >
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-ocean-400">
          {t.fisheries.label}
        </p>
        <h2 className="section-title text-balance">{TFM_META.title}</h2>
        <p className="section-subtitle">{TFM_HYPOTHESIS}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={TFM_META.pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ocean-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ocean-400"
          >
            <Download className="h-4 w-4" />
            {t.fisheries.readPdf}
          </a>
          <span className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-xs text-slate-500">
            {TFM_META.campaigns} · {TFM_META.period}
          </span>
        </div>
      </motion.div>

      {/* Methodology strip */}
      <motion.div
        initial={hydrated ? { opacity: 0, y: 20 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={scrollViewport}
        className="glass-panel mb-12"
      >
        <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-ocean-300">
          Materials & methods
        </h3>
        <div className="grid gap-4 text-sm text-slate-400 md:grid-cols-2">
          <p>
            <strong className="text-slate-300">Data:</strong>{" "}
            {TFM_METHODOLOGY.data}
          </p>
          <p>
            <strong className="text-slate-300">Model:</strong>{" "}
            <code className="text-ocean-300">{TFM_METHODOLOGY.model}</code>
          </p>
          <p>
            <strong className="text-slate-300">Variables:</strong>{" "}
            {TFM_METHODOLOGY.variables.join(" · ")}
          </p>
          <p>
            <strong className="text-slate-300">SST:</strong>{" "}
            {TFM_METHODOLOGY.sstSource}
          </p>
        </div>
        <p className="mt-4 text-xs text-slate-600">
          Tutors: {TFM_META.tutors.join(" · ")}
        </p>
      </motion.div>

      {/* Key findings grid */}
      <motion.div
        initial={hydrated ? "hidden" : false}
        whileInView="visible"
        viewport={scrollViewport}
        variants={staggerContainerVariants}
        className="mb-12 grid gap-5 sm:grid-cols-2"
      >
        {TFM_KEY_FINDINGS.map((finding) => (
          <FindingCard key={finding.id} finding={finding} />
        ))}
      </motion.div>

      {/* GLM stats table */}
      <motion.div
        initial={hydrated ? { opacity: 0, y: 24 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={scrollViewport}
        className="glass-panel overflow-hidden p-0"
      >
        <div className="border-b border-white/10 bg-white/5 px-6 py-4">
          <h3 className="font-display font-semibold text-white">
            GLM explanatory power
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Negative SST effect on all three traits · Positive and significant
            year×SST interaction
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5 text-left text-slate-500">
                <th className="px-6 py-3 font-medium">Parental trait</th>
                <th className="px-6 py-3 font-medium">R²</th>
                <th className="px-6 py-3 font-medium">SST effect</th>
                <th className="px-6 py-3 font-medium">Model</th>
              </tr>
            </thead>
            <tbody>
              {TFM_GLM_STATS.map((row) => (
                <tr
                  key={row.trait}
                  className="border-b border-white/5 text-slate-300 last:border-0"
                >
                  <td className="px-6 py-3 font-medium text-ocean-300">
                    {row.trait}
                  </td>
                  <td className="px-6 py-3">{row.r2}</td>
                  <td className="px-6 py-3 text-coral-400">{row.sstEffect}</td>
                  <td className="px-6 py-3 text-slate-500">{row.model}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Conclusion quote */}
      <motion.blockquote
        initial={hydrated ? { opacity: 0 } : false}
        whileInView={{ opacity: 1 }}
        viewport={scrollViewport}
        className="mt-10 border-l-4 border-ocean-500 pl-6 text-slate-400"
      >
        <p className="text-base italic leading-relaxed">
          &ldquo;Rising SST negatively impacts length, weight and physiological
          condition, but the greater age of spawners partially mitigates these
          effects. The year×SST interaction shows that thermal impact intensifies
          over time — biological and environmental factors must be integrated
          into stock assessment under the EAF.&rdquo;
        </p>
        <footer className="mt-3 text-sm text-slate-600">
          — Conclusions, MSc thesis Raúl Acuña Ruiz (2025)
        </footer>
      </motion.blockquote>
    </section>
  );
}
