"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  climateEffectSummary,
  generateL50VsSSTCurve,
  monteCarloL50Envelope,
} from "@/lib/tfm2/mseEvaluation";

const W = 640;
const H = 340;
const PAD = { top: 28, right: 28, bottom: 52, left: 58 };

function scale(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) {
  if (inMax === inMin) return (outMin + outMax) / 2;
  return outMin + ((v - inMin) / (inMax - inMin)) * (outMax - outMin);
}

function linePath(
  points: { x: number; y: number }[]
): string {
  return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
}

function bandPath(
  envelope: { sst: number; min: number; max: number }[],
  xScale: (s: number) => number,
  yScale: (l: number) => number
): string {
  if (envelope.length === 0) return "";
  const upper = envelope.map((p) => `${xScale(p.sst)},${yScale(p.max)}`);
  const lower = [...envelope]
    .reverse()
    .map((p) => `${xScale(p.sst)},${yScale(p.min)}`);
  return `M ${upper.join(" L ")} L ${lower.join(" L ")} Z`;
}

/** 2D chart: L50 vs SST — warming response */
export default function L50VsSSTChart() {
  const curve = useMemo(() => generateL50VsSSTCurve(50), []);
  const envelope = useMemo(() => monteCarloL50Envelope(30), []);
  const effect = useMemo(() => climateEffectSummary(), []);

  const [hover, setHover] = useState<number | null>(null);

  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const sstMin = curve[0].sst;
  const sstMax = curve[curve.length - 1].sst;
  const l50Values = curve.flatMap((p) => [p.L50]);
  const envMin = Math.min(...envelope.map((e) => e.min));
  const envMax = Math.max(...envelope.map((e) => e.max));
  const l50Min = Math.min(...l50Values, envMin) - 0.3;
  const l50Max = Math.max(...l50Values, envMax) + 0.3;

  const xScale = (sst: number) =>
    PAD.left + scale(sst, sstMin, sstMax, 0, plotW);
  const yScale = (l50: number) =>
    PAD.top + scale(l50, l50Max, l50Min, 0, plotH);

  const mainLine = curve.map((p) => ({ x: xScale(p.sst), y: yScale(p.L50) }));
  const hoverPoint = hover !== null ? curve[hover] : null;

  const xTicks = [sstMin, (sstMin + sstMax) / 2, sstMax];
  const yTicks = [l50Min, (l50Min + l50Max) / 2, l50Max];

  return (
    <div className="glass-card overflow-hidden border-ocean-500/20 p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-ocean-300">
            L<sub>50</sub> vs temperature (SST)
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Atlantic hake — maturity length decreases as SST rises
          </p>
        </div>
        {hoverPoint && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-coral-500/30 bg-coral-500/10 px-3 py-2 text-sm"
          >
            <span className="text-slate-400">SST </span>
            <strong className="text-white">{hoverPoint.sst.toFixed(2)}°C</strong>
            <span className="mx-2 text-slate-600">→</span>
            <span className="text-slate-400">L50 </span>
            <strong className="text-coral-300">
              {hoverPoint.L50.toFixed(2)} cm
            </strong>
          </motion.div>
        )}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto w-full max-w-3xl"
        role="img"
        aria-label="L50 versus sea surface temperature chart"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="l50-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0891b2" />
            <stop offset="100%" stopColor="#34c6f4" />
          </linearGradient>
          <linearGradient id="warm-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0c4a6e" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#34c6f4" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Zona de calentamiento */}
        <rect
          x={xScale(sstMin)}
          y={PAD.top}
          width={plotW}
          height={plotH}
          fill="url(#warm-gradient)"
          rx={4}
        />

        {/* Grid */}
        {xTicks.map((t) => (
          <g key={`x-${t}`}>
            <line
              x1={xScale(t)}
              y1={PAD.top}
              x2={xScale(t)}
              y2={PAD.top + plotH}
              stroke="rgba(255,255,255,0.06)"
            />
            <text
              x={xScale(t)}
              y={H - 18}
              textAnchor="middle"
              className="fill-slate-500 text-[11px]"
            >
              {t.toFixed(1)}°C
            </text>
          </g>
        ))}
        {yTicks.map((t) => (
          <g key={`y-${t}`}>
            <line
              x1={PAD.left}
              y1={yScale(t)}
              x2={PAD.left + plotW}
              y2={yScale(t)}
              stroke="rgba(255,255,255,0.06)"
            />
            <text
              x={PAD.left - 10}
              y={yScale(t) + 4}
              textAnchor="end"
              className="fill-slate-500 text-[11px]"
            >
              {t.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Ejes */}
        <line
          x1={PAD.left}
          y1={PAD.top + plotH}
          x2={PAD.left + plotW}
          y2={PAD.top + plotH}
          stroke="rgba(78,205,196,0.4)"
        />
        <line
          x1={PAD.left}
          y1={PAD.top}
          x2={PAD.left}
          y2={PAD.top + plotH}
          stroke="rgba(78,205,196,0.4)"
        />
        <text
          x={PAD.left + plotW / 2}
          y={H - 4}
          textAnchor="middle"
          className="fill-ocean-400 text-[12px] font-medium"
        >
          SST — sea surface temperature (°C)
        </text>
        <text
          x={16}
          y={PAD.top + plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90, 16, ${PAD.top + plotH / 2})`}
          className="fill-coral-400 text-[12px] font-medium"
        >
          L50 (cm)
        </text>

        {/* Banda MC */}
        <path
          d={bandPath(envelope, xScale, yScale)}
          fill="#e76f51"
          fillOpacity={0.12}
          stroke="none"
        />

        {/* Línea principal */}
        <motion.path
          d={linePath(mainLine)}
          fill="none"
          stroke="url(#l50-gradient)"
          strokeWidth={2.5}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        {/* Puntos inicio / fin */}
        {[curve[0], curve[curve.length - 1]].map((p, i) => (
          <g key={i}>
            <circle
              cx={xScale(p.sst)}
              cy={yScale(p.L50)}
              r={6}
              fill={i === 0 ? "#4ecdc4" : "#e76f51"}
              stroke="#0a1628"
              strokeWidth={2}
            />
            <text
              x={xScale(p.sst) + (i === 0 ? -8 : 8)}
              y={yScale(p.L50) - 12}
              textAnchor={i === 0 ? "end" : "start"}
              className="fill-slate-400 text-[10px]"
            >
              {p.L50.toFixed(1)} cm
            </text>
          </g>
        ))}

        {/* Flecha dirección */}
        <text
          x={xScale(sstMin) + plotW * 0.55}
          y={PAD.top + 20}
          className="fill-coral-400/80 text-[11px]"
        >
          ↘ L50 decreases with ↑ SST
        </text>

        {/* Hover targets */}
        {curve.map((p, i) => (
          <rect
            key={i}
            x={xScale(p.sst) - plotW / curve.length / 2}
            y={PAD.top}
            width={plotW / curve.length}
            height={plotH}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
          />
        ))}

        {hoverPoint && (
          <circle
            cx={xScale(hoverPoint.sst)}
            cy={yScale(hoverPoint.L50)}
            r={5}
            fill="#f4a261"
            stroke="#fff"
            strokeWidth={1.5}
          />
        )}
      </svg>

      <p className="mt-3 text-center text-xs text-slate-600">
        +{effect.deltaSST}°C over {effect.horizonYears} years → ΔL50 ={" "}
        {effect.deltaL50.toFixed(2)} cm ({effect.pctChange.toFixed(2)}%)
      </p>
    </div>
  );
}
