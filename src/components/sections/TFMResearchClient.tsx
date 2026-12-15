"use client";

import { motion } from "framer-motion";
import { scrollViewport, sectionHeaderVariants } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import type { TFMDataPoint } from "@/lib/tfm/types";
import ChartViewport from "@/components/charts/ChartViewport";
import TFMChart3DLoader from "@/components/charts/TFMChart3DLoader";

interface TFMResearchClientProps {
  data: TFMDataPoint[];
  yearRange?: { min: number; max: number } | null;
}

export default function TFMResearchClient({
  data,
  yearRange,
}: TFMResearchClientProps) {
  const hydrated = useHydrated();

  return (
    <section className="relative py-8 lg:py-12">
      <div className="section-container !pb-8 !pt-0">
        <motion.div
          initial={hydrated ? "hidden" : false}
          whileInView="visible"
          viewport={scrollViewport}
          variants={sectionHeaderVariants}
          className="section-heading mb-8"
        >
          <h2 className="section-title text-balance">
            Temporal variability of parental attributes{" "}
            <span className="italic text-ocean-400">(Scomber scombrus)</span>
          </h2>
          <p className="section-subtitle max-w-3xl">
            Four 3D panels — Age, Length, Weight and Kn vs Year. Line = annual
            median; diffused bands = interquartile range (Q1–Q3) and min–max
            extension per year. Click two points to compare metrics.
          </p>
        </motion.div>
      </div>

      {data.length === 0 ? (
        <div className="chart-container-immersive flex items-center justify-center text-slate-500">
          No data found in TFM/datos_Raul/Finales/medianas_por_año.csv
        </div>
      ) : (
        <ChartViewport immersive>
          <TFMChart3DLoader data={data} />
        </ChartViewport>
      )}

      <div className="section-container !pt-5">
        <div className="section-heading space-y-4">
          <div className="grid grid-cols-2 gap-4 text-base font-medium text-slate-100 sm:grid-cols-4 sm:text-lg">
            <span className="flex items-center gap-2.5">
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#a78bfa]" />
              Age (years)
            </span>
            <span className="flex items-center gap-2.5">
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#34c6f4]" />
              Length (cm)
            </span>
            <span className="flex items-center gap-2.5">
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#2a9d8f]" />
              Weight (g)
            </span>
            <span className="flex items-center gap-2.5">
              <span className="h-3 w-3 shrink-0 rounded-full bg-[#e76f51]" />
              Kn
            </span>
          </div>

          {data.length > 0 && (
            <motion.p
              initial={hydrated ? { opacity: 0, y: 6 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={scrollViewport}
              className="chart-interaction-hint"
            >
              {data.length} years ({yearRange?.min}–{yearRange?.max}) · Bands:
              Q1–Q3 + min–max · Drag bubble to rotate · Side slider to zoom ·
              Click two points to compare
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
