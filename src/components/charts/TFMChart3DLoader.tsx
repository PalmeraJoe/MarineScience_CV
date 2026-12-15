"use client";

import dynamic from "next/dynamic";
import type { TFMDataPoint } from "@/lib/tfm/types";

function ChartLoading() {
  return (
    <div className="chart-container-immersive flex flex-col items-center justify-center gap-3 text-slate-400">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-ocean-400/30 border-t-ocean-400" />
      <p className="text-sm">Loading 3D chart engine…</p>
    </div>
  );
}

const TFMTemporalCharts3D = dynamic(
  () => import("@/components/charts/TFMTemporalCharts3D"),
  { ssr: false, loading: ChartLoading }
);

export default function TFMChart3DLoader({ data }: { data: TFMDataPoint[] }) {
  return <TFMTemporalCharts3D data={data} />;
}
