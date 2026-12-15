"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { PROFILE } from "@/lib/profile";
import { fadeUpVariants } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function ProfessionalHeroSection() {
  const hydrated = useHydrated();
  const { t } = useLanguage();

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
          <div className="imr-badge max-w-xl text-balance">
            <span>{t.hero.hookTitle}</span>
          </div>
        </motion.div>

        <motion.h1
          className="font-display text-4xl font-semibold tracking-tight text-white md:text-6xl lg:text-7xl"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.2 }}
        >
          {PROFILE.name.split(" ").slice(0, 2).join(" ")}{" "}
          <span className="gradient-text">
            {PROFILE.name.split(" ").slice(2).join(" ")}
          </span>
        </motion.h1>

        <motion.p
          className="mt-8 max-w-xl text-xl text-white md:text-2xl"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.35 }}
        >
          {t.hero.role}
        </motion.p>

        <motion.div
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.4 }}
        >
          {t.hero.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-ocean-400/30 bg-ocean-500/10 px-3 py-1 text-xs font-medium text-ocean-300"
            >
              {badge}
            </span>
          ))}
        </motion.div>

        <motion.p
          className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.48 }}
        >
          {t.hero.summary}
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
          initial={hydrated ? "hidden" : false}
          animate="visible"
          variants={fadeUpVariants}
          transition={{ delay: 0.62 }}
        >
          <a href="#tfm2" className="btn-imr min-w-[10rem]">
            {t.hero.ctaBleaching}
          </a>
          <a href="#in-the-water" className="btn-imr-outline min-w-[10rem]">
            {t.hero.ctaDive}
          </a>
          <a
            href={PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-medusa min-w-[10rem]"
          >
            {t.hero.ctaCv}
            <Download className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
