"use client";

import TFMResearchClient from "./TFMResearchClient";
import chartData from "@/data/tfm-temporal-chart.json";
import type { TFMDataPoint } from "@/lib/tfm/types";

const DATA = chartData as TFMDataPoint[];

export default function TFMResearchSection() {
  const yearRange =
    DATA.length > 0
      ? { min: DATA[0].year, max: DATA[DATA.length - 1].year }
      : null;

  return (
    <div id="tfm-research">
      <TFMResearchClient data={DATA} yearRange={yearRange} />
    </div>
  );
}
