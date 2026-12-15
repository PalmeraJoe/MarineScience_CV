"use client";

import { useEffect, useState } from "react";

export interface MousePosition {
  x: number;
  y: number;
}

/**
 * Tracks normalized mouse position relative to viewport center (-1 to 1).
 * Used for parallax effects in Hero and floating cards.
 */
export function useMouseParallax(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setPosition({ x, y });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return position;
}

/**
 * Converts parallax offset to CSS transform string.
 */
export function parallaxTransform(
  mouse: MousePosition,
  strength: number,
  axis: "x" | "y" | "both" = "both"
): string {
  const tx = axis !== "y" ? mouse.x * strength : 0;
  const ty = axis !== "x" ? mouse.y * strength : 0;
  return `translate(${tx}px, ${ty}px)`;
}
