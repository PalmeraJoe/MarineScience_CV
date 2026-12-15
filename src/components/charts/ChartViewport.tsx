"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ChartViewportProps {
  children: ReactNode;
  className?: string;
  immersive?: boolean;
}

export default function ChartViewport({
  children,
  className = "",
  immersive = false,
}: ChartViewportProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: immersive ? "220px" : "120px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immersive]);

  return (
    <div
      ref={ref}
      className={
        immersive
          ? `chart-container-immersive ${className}`
          : `chart-container relative ${className}`
      }
      style={{ transform: "none" }}
    >
      <div className="chart-porthole-inner">
        {visible ? (
          children
        ) : (
          <div className="flex h-full items-center justify-center text-slate-500">
            Preparando visualización 3D…
          </div>
        )}
      </div>
    </div>
  );
}
