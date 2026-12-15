"use client";

import { useCallback, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Locale } from "@/lib/i18n/types";
import LanguageFlipTransition from "./LanguageFlipTransition";

export default function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();
  const [flipLocale, setFlipLocale] = useState<Locale | null>(null);
  const pendingRef = useRef<Locale | null>(null);
  const [busy, setBusy] = useState(false);

  const swapLocale = useCallback(() => {
    const next = pendingRef.current;
    if (next) setLocale(next);
  }, [setLocale]);

  const finishFlip = useCallback(() => {
    pendingRef.current = null;
    setBusy(false);
    setFlipLocale(null);
  }, []);

  const choose = (next: Locale) => {
    if (next === locale || busy) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setLocale(next);
      return;
    }

    pendingRef.current = next;
    setBusy(true);
    setFlipLocale(next);
  };

  const pending = pendingRef.current;
  const esActive = locale === "es" || (busy && pending === "es");

  return (
    <>
      <div
        className={`lang-toggle ${esActive ? "lang-toggle--es" : "lang-toggle--en"}`}
        role="group"
        aria-label={t.lang.aria}
      >
        <span
          className="lang-toggle-thumb"
          aria-hidden
          data-side={esActive ? "es" : "en"}
        />
        <button
          type="button"
          onClick={() => choose("en")}
          className="lang-toggle-btn"
          aria-pressed={locale === "en" && !busy}
          disabled={busy}
        >
          {t.lang.en}
        </button>
        <button
          type="button"
          onClick={() => choose("es")}
          className="lang-toggle-btn"
          aria-pressed={esActive}
          disabled={busy}
        >
          {t.lang.es}
        </button>
      </div>

      {flipLocale && (
        <LanguageFlipTransition
          locale={flipLocale}
          onSwap={swapLocale}
          onComplete={finishFlip}
        />
      )}
    </>
  );
}
