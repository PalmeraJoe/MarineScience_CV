"use client";

import { motion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { scrollViewport, sectionFlowTransition } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";

interface AquariumSectionProps {
  children: ReactNode;
  flat?: boolean;
  className?: string;
}

/** Smooth scroll reveal — sections flow into each other */
export default function AquariumSection({
  children,
  flat = false,
  className = "",
}: AquariumSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();

  return (
    <div ref={ref} className={`section-reveal-wrapper ${className}`}>
      <motion.div
        initial={
          hydrated
            ? {
                opacity: 0,
                y: flat ? 8 : 12,
                scale: 1,
              }
            : false
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={scrollViewport}
        transition={sectionFlowTransition}
        className="origin-center"
      >
        {children}
      </motion.div>
    </div>
  );
}
