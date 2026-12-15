"use client";

import { useEffect } from "react";

/** Activa scroll-snap en html mientras dura la experiencia journey. */
export default function JourneyScrollSnap() {
  useEffect(() => {
    document.documentElement.classList.add("journey-scroll");
    return () => document.documentElement.classList.remove("journey-scroll");
  }, []);
  return null;
}
