"use client";

import { useEffect, useState } from "react";
import { motion, useTransform } from "framer-motion";
import { SceneScrollProvider, useSceneScroll } from "@/context/SceneScrollContext";
import {
  JOURNEY_CHAPTERS,
  chapterIndex,
  chapterOpacity,
} from "@/lib/reefJourney";
import { PROFILE, SKILL_PILLARS, TFM2_FINDINGS } from "@/lib/profile";
import { TRAJECTORY_DATA } from "@/lib/data";
import { TFM_KEY_FINDINGS } from "@/lib/tfm/findings";
import OceanBackground from "@/components/layout/OceanBackground";
import AquariumOverlay from "@/components/layout/AquariumOverlay";
import JourneyScrollSnap from "./JourneyScrollSnap";

function ChapterOverlay({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useSceneScroll();
  const opacity = useTransform(scrollYProgress, (p) => chapterOpacity(p, index));

  return (
    <motion.div className="journey-overlay-inner" style={{ opacity }}>
      {children}
    </motion.div>
  );
}

function JourneyContent() {
  const { scrollYProgress } = useSceneScroll();
  const [activeChapter, setActiveChapter] = useState(0);
  const [loopHint, setLoopHint] = useState(false);

  useEffect(() => {
    return scrollYProgress.on("change", (p) => {
      setActiveChapter(chapterIndex(p));
      if (p > 0.96) setLoopHint(true);
      else setLoopHint(false);
    });
  }, [scrollYProgress]);

  useEffect(() => {
    let looping = false;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0 || looping) return;
      if (window.scrollY >= max - 4) {
        looping = true;
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.setTimeout(() => {
          looping = false;
        }, 1200);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="journey-root">
      <OceanBackground />
      <AquariumOverlay />
      <JourneyScrollSnap />

      <nav className="journey-dots" aria-label="Capítulos">
        {JOURNEY_CHAPTERS.map((ch, i) => (
          <a
            key={ch.id}
            href={`#chapter-${ch.id}`}
            className={`journey-dot ${activeChapter === i ? "journey-dot--active" : ""}`}
            title={ch.label}
          />
        ))}
      </nav>

      <div className="journey-scroll-track">
        <section id="chapter-reef" className="journey-chapter" data-chapter="0">
          <ChapterOverlay index={0}>
            <p className="journey-kicker">Portfolio · {PROFILE.name}</p>
            <h1 className="journey-title">
              Arrecife de <span className="gradient-text">datos marinos</span>
            </h1>
            <p className="journey-lead">{PROFILE.summary}</p>
            <p className="journey-hint">{JOURNEY_CHAPTERS[0].hint}</p>
            <a href={PROFILE.cvPath} className="btn-imr-outline mt-8 inline-block">
              Descargar CV
            </a>
          </ChapterOverlay>
        </section>

        <section id="chapter-caballa" className="journey-chapter" data-chapter="1">
          <ChapterOverlay index={1}>
            <p className="journey-kicker">TFM 1 · ULPGC</p>
            <h2 className="journey-title-sm">TFM caballa</h2>
            <p className="journey-lead">
              Atributos parentales de <em>Scomber scombrus</em> (1992–2024).
            </p>
            <ul className="journey-metric-list">
              {TFM_KEY_FINDINGS.slice(0, 4).map((f) => (
                <li key={f.id} className="glass-card text-sm">
                  {f.stat && (
                    <span className="font-mono text-ocean-300">{f.stat}</span>
                  )}
                  <strong className="mt-1 block text-white">{f.title}</strong>
                  <span className="text-slate-400">{f.description}</span>
                </li>
              ))}
            </ul>
          </ChapterOverlay>
        </section>

        <section id="chapter-coral" className="journey-chapter" data-chapter="2">
          <ChapterOverlay index={2}>
            <p className="journey-kicker">Classifying coral bleaching severity</p>
            <h2 className="journey-title-sm">Pieza de arrecife · ML</h2>
            <p className="journey-lead">
              Severidad del blanqueamiento coralino — validación espacial honesta.
            </p>
            <ul className="journey-metric-list">
              {TFM2_FINDINGS.map((f) => (
                <li key={f.title} className="glass-card text-sm">
                  <span className="font-mono text-ocean-300">{f.stat}</span>
                  <strong className="mt-1 block text-white">{f.title}</strong>
                  <span className="text-slate-400">{f.text}</span>
                </li>
              ))}
            </ul>
            <a href="#chapter-cv" className="mt-6 inline-block text-sm text-ocean-400 underline">
              Continuar al perfil →
            </a>
          </ChapterOverlay>
        </section>

        <section id="chapter-cv" className="journey-chapter" data-chapter="3">
          <ChapterOverlay index={3}>
            <p className="journey-kicker">CV · Trayectoria</p>
            <h2 className="journey-title-sm">{PROFILE.role}</h2>
            <div className="journey-cv-grid">
              {TRAJECTORY_DATA.map((entry) => (
                <article key={entry.id} className="glass-card-hover text-sm">
                  <p className="text-xs text-ocean-400">{entry.period}</p>
                  <h3 className="font-display font-semibold text-white">{entry.title}</h3>
                  <p className="text-ocean-300">{entry.institution}</p>
                  {entry.highlight && (
                    <p className="mt-2 text-slate-400">{entry.highlight}</p>
                  )}
                </article>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {SKILL_PILLARS.map((pillar) => (
                <div key={pillar.title} className="glass-card text-xs text-slate-400">
                  <p className="font-semibold text-ocean-300">{pillar.title}</p>
                  <ul className="mt-2 space-y-1">
                    {pillar.items.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {loopHint && (
              <p className="journey-loop-hint mt-10 text-center text-sm text-ocean-400">
                Fin del recorrido — volviendo al inicio…
              </p>
            )}
          </ChapterOverlay>
        </section>

        {/* Sentinel para altura de loop (igloo-style) */}
        <div className="journey-loop-sentinel" aria-hidden />
      </div>
    </div>
  );
}

export default function ReefJourneyShell() {
  return (
    <SceneScrollProvider>
      <JourneyContent />
    </SceneScrollProvider>
  );
}
