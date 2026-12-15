"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";

const BUBBLE_COUNT = 16;
const RESPAWN_MS = 2800;

export type BubbleConfig = {
  id: number;
  left: string;
  top: string;
  size: number;
  drift: number;
  duration: number;
  delay: number;
  opacity: number;
};

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

function buildBubbles(): BubbleConfig[] {
  return Array.from({ length: BUBBLE_COUNT }, (_, i) => ({
    id: i,
    left: `${4 + seededRandom(i) * 92}%`,
    top: `${seededRandom(i + 50) * 120}%`,
    size: 6 + Math.floor(seededRandom(i + 100) * 14),
    drift: 6 + seededRandom(i + 150) * 10,
    duration: 10 + seededRandom(i + 200) * 12,
    delay: seededRandom(i + 250) * 6,
    opacity: 0.25 + seededRandom(i + 300) * 0.45,
  }));
}

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function BubbleBurst({ size }: { size: number }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      {BURST_ANGLES.map((deg) => (
        <span
          key={deg}
          className="bubble-shard absolute left-1/2 top-1/2 block rounded-full bg-ocean-300/80"
          style={{
            width: Math.max(2, size * 0.22),
            height: Math.max(2, size * 0.22),
            ["--shard-angle" as string]: `${deg}deg`,
            ["--shard-dist" as string]: `${size * 1.4}px`,
          }}
        />
      ))}
      <span className="bubble-flash absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50" />
    </div>
  );
}

function InteractiveBubble({ bubble }: { bubble: BubbleConfig }) {
  const [phase, setPhase] = useState<"idle" | "exploding" | "hidden">("idle");

  const explode = useCallback(() => {
    if (phase !== "idle") return;
    setPhase("exploding");
    window.setTimeout(() => setPhase("hidden"), 480);
    window.setTimeout(() => setPhase("idle"), RESPAWN_MS);
  }, [phase]);

  const hitSize = Math.max(32, bubble.size + 20);

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: bubble.left, top: bubble.top }}
    >
      <button
        type="button"
        aria-label="Pop bubble"
        onMouseEnter={explode}
        onFocus={explode}
        className="bubble-hit relative flex items-center justify-center rounded-full border-0 bg-transparent p-0 outline-none"
        style={{ width: hitSize, height: hitSize }}
      >
        <AnimatePresence mode="wait">
          {phase === "idle" && (
            <motion.span
              key="bubble"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: bubble.opacity, scale: 1 }}
              exit={{ opacity: 0, scale: 1.85 }}
              transition={{ duration: 0.22 }}
              className="scroll-bubble block rounded-full"
              style={{
                width: bubble.size,
                height: bubble.size,
                animationDuration: `${bubble.duration}s`,
                animationDelay: `${bubble.delay}s`,
                ["--bubble-drift" as string]: `${bubble.drift}px`,
              }}
            />
          )}
          {phase === "exploding" && (
            <motion.span
              key="burst"
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 0.2 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative block"
              style={{ width: bubble.size, height: bubble.size }}
            >
              <BubbleBurst size={bubble.size} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}

export default function ScrollBubbles() {
  const { scrollYProgress } = useScroll();
  const bubbles = useMemo(() => buildBubbles(), []);

  const layerY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.92, 1],
    [0.28, 0.5, 0.45, 0.32]
  );

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[15] overflow-hidden"
      style={{ opacity }}
      aria-hidden
    >
      <motion.div className="absolute -top-[20%] h-[160%] w-full" style={{ y: layerY }}>
        {bubbles.map((b) => (
          <div key={b.id} className="pointer-events-auto">
            <InteractiveBubble bubble={b} />
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
