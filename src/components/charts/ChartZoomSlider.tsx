"use client";

import { useCallback, useState, type ChangeEvent, type MutableRefObject, type WheelEvent } from "react";

const MIN_Z = 6;
const MAX_Z = 16;
const DEFAULT_Z = 8.5;

export type ZoomRef = MutableRefObject<number>;

function zFromSlider(slider: number) {
  return MAX_Z + MIN_Z - slider;
}

export default function ChartZoomSlider({ zoomRef }: { zoomRef: ZoomRef }) {
  const [slider, setSlider] = useState(zFromSlider(DEFAULT_Z));

  const onChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const next = Number(event.target.value);
      setSlider(next);
      zoomRef.current = zFromSlider(next);
    },
    [zoomRef]
  );

  const blockWheel = useCallback((event: WheelEvent<HTMLInputElement>) => {
    event.preventDefault();
    event.stopPropagation();
  }, []);

  return (
    <label className="chart-zoom-bar pointer-events-auto">
      <span className="chart-zoom-bar-label">Zoom</span>
      <span className="chart-zoom-bar-end chart-zoom-bar-end-plus" aria-hidden>
        +
      </span>
      <span className="chart-zoom-range-wrap">
        <input
          type="range"
          min={MIN_Z}
          max={MAX_Z}
          step={0.05}
          value={slider}
          onChange={onChange}
          onWheel={blockWheel}
          aria-valuemin={MIN_Z}
          aria-valuemax={MAX_Z}
          aria-valuenow={zFromSlider(slider)}
          aria-label="Chart zoom"
          className="chart-zoom-range"
          style={{ touchAction: "none" }}
        />
      </span>
      <span className="chart-zoom-bar-end" aria-hidden>
        −
      </span>
    </label>
  );
}
