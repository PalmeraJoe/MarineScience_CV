"use client";

import { motion } from "framer-motion";
import { Play, Waves } from "lucide-react";
import { PROFILE } from "@/lib/profile";
import { fadeUpVariants, scrollViewport } from "@/lib/motion";
import { useHydrated } from "@/lib/useHydrated";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

function isDirectVideo(url: string) {
  return (
    /\.(mp4|webm|ogg)(\?.*)?$/i.test(url) ||
    url.includes("/videos/") ||
    url.includes("media.githubusercontent.com")
  );
}

export default function DiveVideoSection() {
  const hydrated = useHydrated();
  const { t } = useLanguage();
  const videoUrl = PROFILE.diveVideoUrl;

  return (
    <section id="in-the-water" className="section-container">
      <motion.div
        initial={hydrated ? "hidden" : false}
        whileInView="visible"
        viewport={scrollViewport}
        variants={fadeUpVariants}
        className="section-heading mb-10"
      >
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-ocean-400">
          {t.dive.label}
        </p>
        <h2 className="section-title">{t.dive.title}</h2>
        <p className="section-subtitle">{t.dive.subtitle}</p>
      </motion.div>

      <motion.div
        initial={hydrated ? { opacity: 0, y: 20 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={scrollViewport}
        transition={{ duration: 0.5 }}
        className="glass-panel overflow-hidden !p-0"
      >
        {videoUrl ? (
          <div className="aspect-video w-full bg-black">
            {isDirectVideo(videoUrl) ? (
              <video
                className="h-full w-full object-contain"
                controls
                playsInline
                preload="metadata"
              >
                <source src={videoUrl} type="video/mp4" />
              </video>
            ) : (
              <iframe
                title={t.dive.title}
                src={videoUrl}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        ) : (
          <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-ocean-950 via-[#041422] to-black px-6 text-center">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse at 30% 40%, rgba(52,198,244,0.25), transparent 55%), radial-gradient(ellipse at 70% 70%, rgba(14,116,144,0.2), transparent 50%)",
              }}
            />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-ocean-400/40 bg-ocean-500/15 shadow-[0_0_40px_rgba(52,198,244,0.25)]">
              <Play className="ml-1 h-9 w-9 text-ocean-300" fill="currentColor" />
            </div>
            <div className="relative max-w-md space-y-2">
              <p className="font-display text-lg font-semibold text-white">
                {t.dive.comingSoon}
              </p>
              <p className="text-sm leading-relaxed text-slate-400">
                {t.dive.comingBody}
              </p>
            </div>
            <div className="relative mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                <Waves className="h-3 w-3 text-ocean-400" />
                Galicia · Cíes
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                Atlantic coast
              </span>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
