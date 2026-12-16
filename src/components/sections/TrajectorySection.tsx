"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, FlaskConical, GraduationCap, Map, Waves } from "lucide-react";
import { TRAJECTORY_DATA, type TimelineEntry } from "@/lib/data";
import { scrollViewport, sectionHeaderVariants } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const ICON_MAP = {
  briefcase: Briefcase,
  graduation: GraduationCap,
  award: Award,
  flask: FlaskConical,
  waves: Waves,
  map: Map,
} as const;

function TimelineCard({
  entry,
  title,
  period,
  institution,
  highlight,
}: {
  entry: TimelineEntry;
  title: string;
  period?: string;
  institution?: string;
  highlight?: string;
}) {
  const Icon = ICON_MAP[entry.icon];

  return (
    <article className="glass-card-hover group flex h-full w-full flex-col transition-transform duration-200 hover:-translate-y-1.5 hover:scale-[1.02]">
      <div className="mb-4 flex h-12 items-center justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ocean-600/20 transition group-hover:bg-ocean-500/30">
          <Icon className="h-6 w-6 text-ocean-400" />
        </div>
        {period && (
          <span className="max-w-[52%] shrink-0 rounded-full bg-ocean-500/20 px-3 py-1 text-right text-xs font-medium leading-tight text-ocean-300">
            {period}
          </span>
        )}
      </div>
      <h3 className="min-h-[4.5rem] font-display text-lg font-semibold leading-snug text-white">
        {title}
      </h3>
      <p className="mt-1 min-h-[2.5rem] text-sm font-medium leading-snug text-ocean-400">
        {institution ?? entry.institution}
      </p>
      {highlight && (
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{highlight}</p>
      )}
    </article>
  );
}

export default function TrajectorySection() {
  const hydrated = useHydrated();
  const { t } = useLanguage();

  return (
    <section id="trayectoria" className="section-container">
      <motion.div
        initial={hydrated ? "hidden" : false}
        whileInView="visible"
        viewport={scrollViewport}
        variants={sectionHeaderVariants}
        className="section-heading mb-16"
      >
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-ocean-400">
          {t.trajectory.label}
        </p>
        <h2 className="section-title">{t.trajectory.title}</h2>
        <p className="section-subtitle">{t.trajectory.subtitle}</p>
      </motion.div>

      <motion.div
        initial={hydrated ? { opacity: 0, y: 16 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={scrollViewport}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="grid items-start gap-6 sm:grid-cols-2"
      >
        {TRAJECTORY_DATA.map((entry) => {
          const copy =
            t.trajectory.items[entry.id as keyof typeof t.trajectory.items];
          return (
            <TimelineCard
              key={entry.id}
              entry={entry}
              title={copy?.title ?? entry.title}
              period={copy?.period ?? entry.period}
              institution={
                (copy as { institution?: string } | undefined)?.institution
              }
              highlight={copy?.highlight ?? entry.highlight}
            />
          );
        })}
      </motion.div>
    </section>
  );
}
