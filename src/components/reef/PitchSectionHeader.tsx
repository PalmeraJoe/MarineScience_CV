"use client";

import { motion } from "framer-motion";
import { sectionHeaderVariants, scrollViewport } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";

interface PitchSectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export default function PitchSectionHeader({
  label,
  title,
  subtitle,
  className = "",
}: PitchSectionHeaderProps) {
  const hydrated = useHydrated();

  return (
    <motion.div
      initial={hydrated ? "hidden" : false}
      whileInView="visible"
      viewport={scrollViewport}
      variants={sectionHeaderVariants}
      className={`content-surface mb-10 ${className}`}
    >
      {label && (
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-ocean-400">
          {label}
        </p>
      )}
      <h2 className="section-title text-balance">{title}</h2>
      {subtitle && <p className="section-subtitle max-w-3xl">{subtitle}</p>}
    </motion.div>
  );
}
