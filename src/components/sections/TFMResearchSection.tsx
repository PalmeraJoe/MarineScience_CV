"use client";

import { useEffect, useRef, useState } from "react";
import TFMResearchClient from "./TFMResearchClient";
import type { TFMDataPoint } from "@/lib/tfm/types";

function ChartSkeleton({ message }: { message?: string }) {
  return (
    <div className="chart-container-immersive flex flex-col items-center justify-center gap-3 text-slate-500">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-ocean-400/30 border-t-ocean-400" />
      <p className="text-sm">{message ?? "Loading 3D chart data…"}</p>
    </div>
  );
}

async function fetchTFMData(signal: AbortSignal): Promise<TFMDataPoint[]> {
  const response = await fetch("/api/tfm-data", { signal, cache: "no-store" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json() as Promise<TFMDataPoint[]>;
}

export default function TFMResearchSection() {
  const [data, setData] = useState<TFMDataPoint[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [shouldLoad, setShouldLoad] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const controller = new AbortController();
    let cancelled = false;

    fetchTFMData(controller.signal)
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((e) => {
        if (cancelled || controller.signal.aborted) return;
        if (attempt < 2) {
          window.setTimeout(() => setAttempt((n) => n + 1), 1200);
          return;
        }
        setError(e instanceof Error ? e.message : "Load failed");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [attempt, shouldLoad]);

  if (error) {
    return (
      <div
        id="tfm-research"
        className="section-container py-16 text-center text-slate-500"
      >
        <p>Could not load TFM data: {error}</p>
        <p className="mt-2 text-xs text-slate-600">
          Try a hard refresh (Ctrl+Shift+R). If it persists, stop the dev server
          and run <code className="text-ocean-400">npm run dev:clean</code>.
        </p>
        <button
          type="button"
          className="mt-4 text-sm text-ocean-400 underline"
          onClick={() => {
            setError(null);
            setData(null);
            setAttempt((n) => n + 1);
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  const yearRange =
    data && data.length > 0
      ? { min: data[0].year, max: data[data.length - 1].year }
      : null;

  return (
    <div id="tfm-research" ref={hostRef}>
      {!shouldLoad ? (
        <div className="chart-container-immersive" aria-hidden />
      ) : !data ? (
        <ChartSkeleton
          message={
            attempt > 0 ? "Retrying 3D chart data…" : "Loading 3D chart data…"
          }
        />
      ) : (
        <TFMResearchClient data={data} yearRange={yearRange} />
      )}
    </div>
  );
}
