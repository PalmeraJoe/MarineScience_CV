"use client";

/** Subtle film-grain / surface shimmer over the 3D volume */
export default function AquariumOverlay() {
  return (
    <div className="aquarium-shimmer pointer-events-none fixed inset-0 z-[2]" aria-hidden />
  );
}
