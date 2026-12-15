"use client";

import { motion } from "framer-motion";
import { Camera, Compass, GitBranch } from "lucide-react";
import { GOALS_DATA } from "@/lib/data";
import {
  cardPopVariants,
  scrollViewport,
  sectionHeaderVariants,
  staggerContainerVariants,
} from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const ICON_MAP = {
  field: Compass,
  photogrammetry: Camera,
  workflow: GitBranch,
} as const;

export default function GoalsSection() {
  const hydrated = useHydrated();
  const { t } = useLanguage();

  return (
    <section id="metas" className="section-container">
      <motion.div
        initial={hydrated ? "hidden" : false}
        whileInView="visible"
        viewport={scrollViewport}
        variants={sectionHeaderVariants}
        className="mb-16 text-center"
      >
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-ocean-400">
          {t.goals.label}
        </p>
        <h2 className="section-title">{t.goals.title}</h2>
        <p className="section-subtitle mx-auto">
          {t.goals.subtitleBefore}
          <a
            href="https://reefscapers.com/careers/"
            className="text-ocean-400 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Reefscapers
          </a>
          {t.goals.subtitleAfter}
        </p>
      </motion.div>

      <motion.div
        initial={hydrated ? "hidden" : false}
        whileInView="visible"
        viewport={scrollViewport}
        variants={staggerContainerVariants}
        className="grid gap-8 md:grid-cols-3"
      >
        {GOALS_DATA.map((goal, i) => {
          const Icon = ICON_MAP[goal.icon];
          const copy = t.goals.cards[i];
          return (
            <motion.article
              key={goal.id}
              variants={cardPopVariants}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 40px rgba(52, 198, 244, 0.18)",
                transition: { duration: 0.25 },
              }}
              className="glass-card-hover group relative overflow-hidden"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-ocean-500/5 transition group-hover:bg-ocean-500/10" />
              <div className="relative">
                <div className="mb-5 inline-flex rounded-xl bg-gradient-to-br from-ocean-600/30 to-ocean-500/10 p-3">
                  <Icon className="h-7 w-7 text-ocean-400" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {copy?.title ?? goal.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {copy?.description ?? goal.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
