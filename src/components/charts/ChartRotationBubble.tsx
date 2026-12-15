"use client";

import { useCallback, useRef } from "react";
import * as THREE from "three";

export type ChartRotationRef = React.MutableRefObject<{ x: number; y: number }>;

interface ChartRotationBubbleProps {
  rotationRef: ChartRotationRef;
}

const ROTATE_Y = 0.012;
const ROTATE_X = 0.009;
const MAX_TILT = 0.45;

/** Fixed trackball bubble — drag to rotate the 3D chart (not the canvas). */
export default function ChartRotationBubble({
  rotationRef,
}: ChartRotationBubbleProps) {
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      dragging.current = true;
      last.current = { x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    []
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (!dragging.current) return;
      const dx = event.clientX - last.current.x;
      const dy = event.clientY - last.current.y;
      last.current = { x: event.clientX, y: event.clientY };
      if (dx === 0 && dy === 0) return;

      rotationRef.current.y -= dx * ROTATE_Y;
      rotationRef.current.x = THREE.MathUtils.clamp(
        rotationRef.current.x - dy * ROTATE_X,
        -MAX_TILT,
        MAX_TILT
      );
    },
    [rotationRef]
  );

  const handlePointerUp = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      dragging.current = false;
      event.currentTarget.releasePointerCapture(event.pointerId);
    },
    []
  );

  return (
    <div className="chart-rotation-bubble-wrap">
      <button
        type="button"
        aria-label="Drag bubble to rotate the 3D chart"
        className="chart-rotation-bubble pointer-events-auto"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <span className="chart-rotation-bubble-shine" aria-hidden />
        <span className="chart-rotation-bubble-core" aria-hidden />
      </button>
      <p className="pointer-events-none text-[10px] uppercase tracking-widest text-slate-500">
        Drag to rotate
      </p>
    </div>
  );
}
