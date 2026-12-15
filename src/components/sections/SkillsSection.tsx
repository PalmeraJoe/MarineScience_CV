"use client";

import { motion } from "framer-motion";
import PitchSectionHeader from "@/components/reef/PitchSectionHeader";
import { cardPopVariants, staggerContainerVariants } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function SkillsSection() {
  const hydrated = useHydrated();
  const { t } = useLanguage();

  return (
    <section id="perfil" className="section-container">
      <PitchSectionHeader
        label={t.skills.label}
        title={t.skills.title}
        subtitle={t.skills.subtitle}
      />

      <motion.div
        initial={hydrated ? "hidden" : false}
        whileInView="visible"
        viewport={{ once: true, amount: 0.05, margin: "0px 0px -10% 0px" }}
        variants={staggerContainerVariants}
        className="grid gap-6 md:grid-cols-3"
      >
        {t.skills.pillars.map((pillar) => (
          <motion.article
            key={pillar.title}
            variants={cardPopVariants}
            className="skills-card glass-panel"
          >
            <h3 className="font-display text-lg font-semibold text-ocean-300">
              {pillar.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-200">
              {pillar.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-0.5 shrink-0 text-ocean-400" aria-hidden>
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
