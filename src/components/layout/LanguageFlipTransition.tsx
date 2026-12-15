"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n/types";

type Props = {
  locale: Locale;
  onSwap: () => void;
  onComplete: () => void;
};

const OUT_MS = 420;
const IN_MS = 520;

/**
 * Axis flip: ES turns right, EN turns left — matched to the ocean glass look.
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

    const root = document.documentElement;
    const stage =
      (document.querySelector(".aquarium-sphere") as HTMLElement | null) ??
      document.body;
    const dir = locale === "es" ? "right" : "left";

    root.classList.add("lang-flip-on");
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
      root.classList.remove("lang-flip-on");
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
      root.classList.remove("lang-flip-on");
    };
  }, [locale, onComplete, onSwap]);

  return null;
}
