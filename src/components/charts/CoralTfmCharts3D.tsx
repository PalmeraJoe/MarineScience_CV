"use client";

import { useMemo, useState } from "react";
import chartPack from "@/data/coral-tfm-3d.json";
import NeonJsonBars3D, { type NeonChartSpec } from "./NeonJsonBars3D";

const CHARTS = chartPack.charts as NeonChartSpec[];

/** 3D bar charts from coral-tfm-3d.json — same bundle in localhost and LAN */
export default function CoralTfmCharts3D() {
  const [activeId, setActiveId] = useState(CHARTS[0]?.id ?? "");
  const active = useMemo(
    () => CHARTS.find((c) => c.id === activeId) ?? CHARTS[0],
    [activeId]
  );

  if (!active) return null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {CHARTS.map((chart) => (
          <button
            key={chart.id}
            type="button"
            onClick={() => setActiveId(chart.id)}
            className={
              activeId === chart.id
                ? "btn-imr !px-4 !py-2 text-xs"
                : "btn-imr-outline !px-4 !py-2 text-xs"
            }
          >
            {chart.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-slate-500">{chartPack.source}</p>
      <NeonJsonBars3D key={active.id} chart={active} />
    </div>
  );
}
