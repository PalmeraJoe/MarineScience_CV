"use client";

import { X } from "lucide-react";
import { TFM_KEY_FINDINGS, TFM_META } from "@/lib/tfm/findings";

export default function TFM1FishPanel({
  fishId,
  onClose,
}: {
  fishId: number;
  onClose: () => void;
}) {
  const finding = TFM_KEY_FINDINGS[fishId % TFM_KEY_FINDINGS.length];

  return (
    <div className="journey-panel journey-panel--tfm1" role="dialog" aria-labelledby="tfm1-panel-title">
      <button type="button" className="journey-panel-close" onClick={onClose} aria-label="Cerrar">
        <X className="h-5 w-5" />
      </button>
      <p className="text-xs uppercase tracking-widest text-ocean-400">TFM 1 · Caballa</p>
      <h3 id="tfm1-panel-title" className="mt-2 font-display text-xl font-semibold text-white">
        {finding.title}
      </h3>
      {finding.stat && (
        <p className="mt-2 font-mono text-sm text-coral-400">{finding.stat}</p>
      )}
      <p className="mt-3 text-sm leading-relaxed text-slate-300">{finding.description}</p>
      <p className="mt-4 text-xs text-slate-500">
        {TFM_META.species} · {TFM_META.period} · {TFM_META.campaigns}
      </p>
      <a href={TFM_META.pdfPath} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-ocean-400 underline">
        PDF memoria caballa
      </a>
    </div>
  );
}
