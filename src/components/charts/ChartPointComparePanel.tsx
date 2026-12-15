"use client";

import { X } from "lucide-react";
import type { TFMDataPoint } from "@/lib/tfm/types";

interface ChartPointComparePanelProps {
  points: TFMDataPoint[];
  selectionOrder: number[];
  onRemove: (year: number) => void;
  onClear: () => void;
}

const TRAITS = [
  {
    key: "medAge" as const,
    label: "Age",
    unit: "years",
    format: (v: number) => v.toFixed(1),
  },
  {
    key: "medLength" as const,
    label: "Length",
    unit: "cm",
    format: (v: number) => v.toFixed(1),
  },
  {
    key: "medWeight" as const,
    label: "Weight",
    unit: "g",
    format: (v: number) => Math.round(v).toString(),
  },
  {
    key: "medKn" as const,
    label: "Kn",
    unit: "",
    format: (v: number) => v.toFixed(2),
  },
  {
    key: "sst" as const,
    label: "SST",
    unit: "°C",
    format: (v: number) => v.toFixed(2),
  },
];

function getTraitValue(point: TFMDataPoint, key: (typeof TRAITS)[number]["key"]) {
  if (key === "medKn") return point.medKn ?? point.parentalAttribute;
  return point[key];
}

function formatDelta(from: number, to: number, decimals = 1) {
  const diff = to - from;
  const pct = from !== 0 ? (diff / from) * 100 : 0;
  const sign = diff >= 0 ? "+" : "";
  return {
    diff: `${sign}${diff.toFixed(decimals)}`,
    pct: `${sign}${pct.toFixed(1)}%`,
    positive: diff >= 0,
  };
}

function YearChip({
  point,
  slot,
  onRemove,
}: {
  point: TFMDataPoint;
  slot: number;
  onRemove: () => void;
}) {
  const sampleN = point.sampleCount ?? point.density;

  return (
    <div className={`chart-data-bubble chart-data-chip ${slot === 0 ? "is-a" : "is-b"}`}>
      <span className="chart-data-bubble-shine" aria-hidden />
      <div className="relative z-[1]">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[10px] font-medium uppercase tracking-widest text-ocean-300/90">
            {slot === 0 ? "Year A" : "Year B"}
          </span>
          <button
            type="button"
            onClick={onRemove}
            className="rounded-full p-0.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            aria-label={`Close ${point.year}`}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="font-display text-lg font-semibold leading-none text-white">
          {point.year}
        </p>
        <dl className="mt-1.5 grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px]">
          {TRAITS.slice(0, 4).map(({ key, label, unit, format }) => {
            const raw = getTraitValue(point, key);
            if (raw == null || Number.isNaN(raw)) return null;
            return (
              <div key={key} className="min-w-0">
                <dt className="text-slate-500">{label}</dt>
                <dd className="truncate font-mono text-ocean-100">
                  {format(raw)}
                  {unit ? ` ${unit}` : ""}
                </dd>
              </div>
            );
          })}
          {sampleN != null && (
            <div className="min-w-0">
              <dt className="text-slate-500">n</dt>
              <dd className="font-mono text-slate-300">{sampleN}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}

function EmptySlot({ slot }: { slot: number }) {
  return (
    <div className="chart-data-chip-empty">
      <span className="text-[10px] uppercase tracking-widest text-slate-500">
        {slot === 0 ? "Year A" : "Year B"}
      </span>
      <p className="mt-1 text-xs text-slate-400">
        Click a second point
      </p>
    </div>
  );
}

function CompareBubble({
  pointA,
  pointB,
}: {
  pointA: TFMDataPoint;
  pointB: TFMDataPoint;
}) {
  return (
    <div className="chart-data-bubble chart-data-bubble-compare">
      <span className="chart-data-bubble-shine" aria-hidden />
      <div className="relative z-[1] w-full min-w-0">
        <p className="mb-1.5 text-[10px] font-medium uppercase tracking-widest text-ocean-300/90">
          Compare · {pointA.year} vs {pointB.year}
        </p>
        <table className="w-full text-[10px]">
          <tbody>
            {TRAITS.map(({ key, label, unit, format }) => {
              const a = getTraitValue(pointA, key);
              const b = getTraitValue(pointB, key);
              if (
                a == null ||
                b == null ||
                Number.isNaN(a) ||
                Number.isNaN(b)
              ) {
                return null;
              }
              const delta = formatDelta(a, b, key === "medKn" ? 2 : 1);
              return (
                <tr key={key} className="text-slate-200">
                  <td className="py-0.5 pr-2 text-slate-500">{label}</td>
                  <td className="py-0.5 pr-2 font-mono">
                    {format(a)}
                    {unit ? ` ${unit}` : ""}
                  </td>
                  <td className="py-0.5 pr-2 font-mono">
                    {format(b)}
                    {unit ? ` ${unit}` : ""}
                  </td>
                  <td
                    className={`py-0.5 whitespace-nowrap font-mono ${
                      delta.positive ? "text-emerald-400" : "text-coral-400"
                    }`}
                  >
                    {delta.diff}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ChartPointComparePanel({
  points,
  selectionOrder,
  onRemove,
  onClear,
}: ChartPointComparePanelProps) {
  const orderedPoints = selectionOrder
    .map((year) => points.find((p) => p.year === year))
    .filter((p): p is TFMDataPoint => p != null);

  const pointA = orderedPoints[0] ?? null;
  const pointB = orderedPoints[1] ?? null;

  if (!pointA && !pointB) return null;

  return (
    <div className="chart-compare-dock">
      <div className="pointer-events-auto flex max-w-full flex-wrap items-start gap-2">
        <div className="flex flex-wrap items-start gap-2">
          {pointA ? (
            <YearChip point={pointA} slot={0} onRemove={() => onRemove(pointA.year)} />
          ) : (
            <EmptySlot slot={0} />
          )}
          {pointB ? (
            <YearChip point={pointB} slot={1} onRemove={() => onRemove(pointB.year)} />
          ) : (
            <EmptySlot slot={1} />
          )}
        </div>

        {pointA && pointB && <CompareBubble pointA={pointA} pointB={pointB} />}

        {orderedPoints.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-[10px] uppercase tracking-wider text-slate-500 transition hover:text-ocean-400"
          >
            Clear selection
          </button>
        )}
      </div>
    </div>
  );
}
