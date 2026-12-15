"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n/types";

type Props = {
  locale: Locale;
  onSwap: () => void;
  onComplete: () => void;
};

const OUT_MS = 360;
const IN_MS = 560;

/**
 * Axis flip on page copy only — never touches .ocean-bg / Aurelia medusas.
 */
export default function LanguageFlipTransition({
  locale,
  onSwap,
  onComplete,
}: Props) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onSwap();
      onComplete();
      return;
    }

    const stage =
      (document.querySelector(".lang-flip-content") as HTMLElement | null) ??
      (document.querySelector(".page-axis-stack") as HTMLElement | null);
    if (!stage) {
      onSwap();
      onComplete();
      return;
    }

    const dir = locale === "es" ? "right" : "left";
    stage.classList.add("lang-flip-stage", `lang-flip--${dir}`, "lang-flip-out");

    const swapId = window.setTimeout(() => {
      onSwap();
      stage.classList.remove("lang-flip-out");
      stage.classList.add("lang-flip-in");
    }, OUT_MS);

    const doneId = window.setTimeout(() => {
      stage.classList.remove(
        "lang-flip-stage",
        "lang-flip--right",
        "lang-flip--left",
        "lang-flip-out",
        "lang-flip-in"
      );
      onComplete();
    }, OUT_MS + IN_MS);

    return () => {
      window.clearTimeout(swapId);
      window.clearTimeout(doneId);
      stage.classList.remove(
        "lang-flip-stage",
        "lang-flip--right",
        "lang-flip--left",
        "lang-flip-out",
        "lang-flip-in"
      );
    };
  }, [locale, onComplete, onSwap]);

  return null;
}
