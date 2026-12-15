"use client";

import { useCallback, useEffect, useState } from "react";
import { BookOpen, Lock } from "lucide-react";
import SimpleMarkdown from "./SimpleMarkdown";
import type { ThesisSectionId } from "@/lib/tfm2-thesis/config";

interface SectionMeta {
  id: ThesisSectionId;
  label: string;
}

export default function ThesisReader() {
  const [sections, setSections] = useState<SectionMeta[]>([]);
  const [active, setActive] = useState<ThesisSectionId>("01");
  const [content, setContent] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/tfm2-thesis?list=1")
      .then((r) => r.json())
      .then((json: { sections: SectionMeta[] }) => {
        setSections(json.sections.filter((s) => s.id !== "full"));
      })
      .catch(() => setError("No se pudo cargar el índice de la memoria."));
  }, []);

  const loadSection = useCallback((sectionId: ThesisSectionId) => {
    setLoading(true);
    setError(null);
    fetch(`/api/tfm2-thesis?section=${sectionId}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((json: { label: string; content: string }) => {
        setTitle(json.label);
        setContent(json.content);
      })
      .catch(() => setError("No se pudo leer la memoria TFM."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadSection(active);
  }, [active, loadSection]);

  return (
    <div className="thesis-reader">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Lock className="h-3.5 w-3.5 text-ocean-400" aria-hidden />
        <span>Documento académico · solo lectura · fuente: TFM2/reports/</span>
      </div>

      <div className="thesis-reader-layout">
        <aside className="thesis-reader-nav">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-ocean-300">
            <BookOpen className="h-4 w-4" aria-hidden />
            Memoria TFM
          </p>
          <nav className="flex flex-col gap-1">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => setActive(section.id)}
                className={`thesis-nav-btn ${active === section.id ? "thesis-nav-btn-active" : ""}`}
              >
                {section.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActive("full")}
              className={`thesis-nav-btn mt-2 border-t border-white/10 pt-3 ${active === "full" ? "thesis-nav-btn-active" : ""}`}
            >
              Memoria completa
            </button>
          </nav>
        </aside>

        <div className="thesis-reader-panel">
          <header className="mb-4 border-b border-white/10 pb-3">
            <h3 className="font-display text-lg font-semibold text-white">
              {title || "Cargando…"}
            </h3>
          </header>

          {loading && (
            <p className="text-sm text-slate-500">Leyendo memoria…</p>
          )}
          {error && <p className="text-sm text-coral-400">{error}</p>}
          {!loading && !error && <SimpleMarkdown content={content} />}
        </div>
      </div>
    </div>
  );
}
