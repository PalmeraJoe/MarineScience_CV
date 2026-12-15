"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WHY_IMR_BULLETS } from "@/lib/whyImr";
import { scrollViewport, sectionHeaderVariants } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";

export default function WhyIMRSection() {
  const hydrated = useHydrated();
  const [activeId, setActiveId] = useState(WHY_IMR_BULLETS[0].id);
  const active = WHY_IMR_BULLETS.find((b) => b.id === activeId) ?? WHY_IMR_BULLETS[0];

  return (
    <section id="why-imr" className="section-container">
      <motion.div
        initial={hydrated ? "hidden" : false}
        whileInView="visible"
        viewport={scrollViewport}
        variants={sectionHeaderVariants}
        className="section-heading mb-12 text-center md:mb-16"
      >
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-ocean-400">
          Why this programme
        </p>
        <h2 className="section-title text-balance">Why I chose IMR</h2>
        <p className="section-subtitle mx-auto">
          Hover each point — my reasons for applying, beyond the CV.
        </p>
      </motion.div>

      <div className="grid gap-8">
        <ul className="flex flex-col gap-3" role="tablist" aria-label="Reasons for applying">
          {WHY_IMR_BULLETS.map((bullet, index) => {
            const isActive = bullet.id === activeId;
            return (
              <li key={bullet.id}>
                <div
                  role="tab"
                  tabIndex={0}
                  aria-selected={isActive}
                  aria-controls={`why-panel-${bullet.id}`}
                  id={`why-tab-${bullet.id}`}
                  onMouseEnter={() => setActiveId(bullet.id)}
                  onFocus={() => setActiveId(bullet.id)}
                  className={`why-bullet group flex w-full cursor-default items-start gap-4 rounded-2xl border px-4 py-4 text-left backdrop-blur-xl transition md:px-5 md:py-5 ${
                    isActive
                      ? "border-ocean-400/50 bg-white/10 shadow-[0_0_28px_rgba(26,102,230,0.22)]"
                      : "border-white/10 bg-black/30 hover:border-ocean-400/30 hover:bg-white/5"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition ${
                      isActive
                        ? "bg-ocean-400 text-ocean-950"
                        : "bg-ocean-800/50 text-ocean-300 group-hover:bg-ocean-700/60"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block font-display text-base font-semibold md:text-lg ${
                        isActive ? "text-white" : "text-slate-200"
                      }`}
                    >
                      {bullet.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-400">
                      {bullet.summary}
                    </span>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="relative min-h-[16rem] lg:min-h-[20rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              id={`why-panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`why-tab-${active.id}`}
              initial={hydrated ? { opacity: 0, y: 16, scale: 0.96 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel h-full"
            >
              <p className="text-xs font-medium uppercase tracking-widest text-ocean-400">
                {active.title}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-200 md:text-xl">
                {active.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
