"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Line, PerspectiveCamera, Text } from "@react-three/drei";
import * as THREE from "three";
import type { TFMDataPoint, TraitRange } from "@/lib/tfm/types";
import Chart3DShell from "./Chart3DShell";
import ChartPointComparePanel from "./ChartPointComparePanel";
import ChartRotationBubble, {
  type ChartRotationRef,
} from "./ChartRotationBubble";
import ChartZoomSlider from "./ChartZoomSlider";

type RangeKey = "edad" | "talla" | "peso" | "kn";

const PANELS = [
  {
    id: "edad",
    label: "Age (years)",
    color: "#a78bfa",
    zOffset: 2.7,
    rangeKey: "edad" as RangeKey,
    format: (v: number) => `${v.toFixed(1)}`,
    getValue: (d: TFMDataPoint) => d.medAge ?? NaN,
  },
  {
    id: "talla",
    label: "Length (cm)",
    color: "#34c6f4",
    zOffset: 0.9,
    rangeKey: "talla" as RangeKey,
    format: (v: number) => `${v.toFixed(1)}`,
    getValue: (d: TFMDataPoint) => d.medLength ?? 0,
  },
  {
    id: "peso",
    label: "Weight (g)",
    color: "#2a9d8f",
    zOffset: -0.9,
    rangeKey: "peso" as RangeKey,
    format: (v: number) => `${Math.round(v)}`,
    getValue: (d: TFMDataPoint) => d.medWeight ?? 0,
  },
  {
    id: "kn",
    label: "Kn",
    color: "#e76f51",
    zOffset: -2.7,
    rangeKey: "kn" as RangeKey,
    format: (v: number) => v.toFixed(2),
    getValue: (d: TFMDataPoint) => d.medKn ?? d.parentalAttribute,
  },
] as const;

type Panel = (typeof PANELS)[number];

function normalizeYear(year: number, min: number, max: number) {
  return max === min ? 0 : ((year - min) / (max - min)) * 6 - 3;
}

function normalizeValue(value: number, min: number, max: number) {
  return max === min ? 0 : ((value - min) / (max - min)) * 2.4 - 0.2;
}

function buildYearTicks(min: number, max: number): number[] {
  const ticks: number[] = [];
  const start = Math.ceil(min / 5) * 5;
  for (let y = start; y <= max; y += 5) ticks.push(y);
  if (!ticks.includes(min)) ticks.unshift(min);
  if (!ticks.includes(max)) ticks.push(max);
  return [...new Set(ticks)].sort((a, b) => a - b);
}

function buildValueTicks(min: number, max: number): number[] {
  const steps = 4;
  const ticks: number[] = [];
  for (let i = 0; i <= steps; i++) {
    ticks.push(min + ((max - min) * i) / steps);
  }
  return ticks;
}

function padValueRange(min: number, max: number, fraction = 0.08): [number, number] {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [0, 1];
  if (min === max) return [min * 0.98, max * 1.02];
  const pad = (max - min) * fraction;
  return [min - pad, max + pad];
}

function getPanelRange(d: TFMDataPoint, key: RangeKey): TraitRange | undefined {
  return d.ranges?.[key];
}

/** Banda difuminada entre curva inferior y superior */
function RangeRibbon({
  data,
  panel,
  yearMin,
  yearMax,
  valueMin,
  valueMax,
  lower,
  upper,
  opacity,
  zOffset = 0,
}: {
  data: TFMDataPoint[];
  panel: Panel;
  yearMin: number;
  yearMax: number;
  valueMin: number;
  valueMax: number;
  lower: (r: TraitRange) => number;
  upper: (r: TraitRange) => number;
  opacity: number;
  zOffset?: number;
}) {
  const geometry = useMemo(() => {
    const sorted = [...data]
      .filter((d) => getPanelRange(d, panel.rangeKey))
      .sort((a, b) => a.year - b.year);

    if (sorted.length < 2) return null;

    const verts: number[] = [];
    const indices: number[] = [];
    const z = panel.zOffset + zOffset;

    for (let i = 0; i < sorted.length - 1; i++) {
      const d0 = sorted[i];
      const d1 = sorted[i + 1];
      const r0 = getPanelRange(d0, panel.rangeKey)!;
      const r1 = getPanelRange(d1, panel.rangeKey)!;

      const x0 = normalizeYear(d0.year, yearMin, yearMax);
      const x1 = normalizeYear(d1.year, yearMin, yearMax);
      const yL0 = normalizeValue(lower(r0), valueMin, valueMax);
      const yU0 = normalizeValue(upper(r0), valueMin, valueMax);
      const yL1 = normalizeValue(lower(r1), valueMin, valueMax);
      const yU1 = normalizeValue(upper(r1), valueMin, valueMax);

      const base = verts.length / 3;
      verts.push(x0, yL0, z, x0, yU0, z, x1, yU1, z, x1, yL1, z);
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, [data, panel, yearMin, yearMax, valueMin, valueMax, lower, upper, zOffset]);

  if (!geometry) return null;

  return (
    <mesh geometry={geometry} renderOrder={0}>
      <meshBasicMaterial
        color={panel.color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped
      />
    </mesh>
  );
}

function DiffusedRangeBands({
  data,
  panel,
  yearMin,
  yearMax,
  valueMin,
  valueMax,
}: {
  data: TFMDataPoint[];
  panel: Panel;
  yearMin: number;
  yearMax: number;
  valueMin: number;
  valueMax: number;
}) {
  const soft = (r: TraitRange) => {
    const iqr = r.q3 - r.q1;
    return {
      lo: r.q1 - iqr * 0.4,
      hi: r.q3 + iqr * 0.4,
    };
  };

  return (
    <group>
      {/* Capa exterior — min–max (difuminado amplio) */}
      <RangeRibbon
        data={data}
        panel={panel}
        yearMin={yearMin}
        yearMax={yearMax}
        valueMin={valueMin}
        valueMax={valueMax}
        lower={(r) => r.min}
        upper={(r) => r.max}
        opacity={0.06}
        zOffset={-0.02}
      />
      {/* Capa intermedia — IQR extendido */}
      <RangeRibbon
        data={data}
        panel={panel}
        yearMin={yearMin}
        yearMax={yearMax}
        valueMin={valueMin}
        valueMax={valueMax}
        lower={(r) => soft(r).lo}
        upper={(r) => soft(r).hi}
        opacity={0.1}
        zOffset={-0.01}
      />
      {/* Núcleo — Q1–Q3 (rango intercuartílico) */}
      <RangeRibbon
        data={data}
        panel={panel}
        yearMin={yearMin}
        yearMax={yearMax}
        valueMin={valueMin}
        valueMax={valueMax}
        lower={(r) => r.q1}
        upper={(r) => r.q3}
        opacity={0.2}
        zOffset={0}
      />
    </group>
  );
}

function PanelAxisLabels({
  panel,
  yearMin,
  yearMax,
  valueMin,
  valueMax,
}: {
  panel: Panel;
  yearMin: number;
  yearMax: number;
  valueMin: number;
  valueMax: number;
}) {
  const yearTicks = useMemo(
    () => buildYearTicks(yearMin, yearMax),
    [yearMin, yearMax]
  );
  const valueTicks = useMemo(
    () => buildValueTicks(valueMin, valueMax),
    [valueMin, valueMax]
  );

  return (
    <group>
      <Text
        position={[-3.5, 2.35, panel.zOffset]}
        fontSize={0.11}
        color={panel.color}
        anchorX="left"
        anchorY="middle"
        maxWidth={2.5}
      >
        {panel.label}
      </Text>

      {yearTicks.map((year) => {
        const x = normalizeYear(year, yearMin, yearMax);
        return (
          <group key={`y-${year}`}>
            <Line
              points={[
                [x, -0.28, panel.zOffset],
                [x, -0.22, panel.zOffset],
              ]}
              color="#c9d4de"
              lineWidth={1}
            />
            <Text
              position={[x, -0.42, panel.zOffset]}
              fontSize={0.08}
              color="#c9d4de"
              anchorX="center"
              anchorY="middle"
            >
              {String(year)}
            </Text>
          </group>
        );
      })}

      <Text
        position={[0, -0.62, panel.zOffset]}
        fontSize={0.08}
        color="#9aa8b5"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.06}
      >
        YEAR
      </Text>

      {valueTicks.map((val, i) => {
        const y = normalizeValue(val, valueMin, valueMax);
        return (
          <group key={`v-${i}`}>
            <Line
              points={[
                [-3.15, y, panel.zOffset],
                [-3.05, y, panel.zOffset],
              ]}
              color="#c9d4de"
              lineWidth={1}
            />
            <Text
              position={[-3.38, y, panel.zOffset]}
              fontSize={0.08}
              color="#c9d4de"
              anchorX="right"
              anchorY="middle"
            >
              {panel.format(val)}
            </Text>
          </group>
        );
      })}

      {/* Y axis baseline */}
      <Line
        points={[
          [-3.1, -0.2, panel.zOffset],
          [3.1, -0.2, panel.zOffset],
        ]}
        color={`${panel.color}55`}
        lineWidth={1}
      />
      <Line
        points={[
          [-3.1, -0.2, panel.zOffset],
          [-3.1, 2.2, panel.zOffset],
        ]}
        color={`${panel.color}55`}
        lineWidth={1}
      />
    </group>
  );
}

function DataPointMarker({
  position,
  color,
  year,
  selected,
  slot,
  onToggle,
  onHoverChange,
}: {
  position: [number, number, number];
  color: string;
  year: number;
  selected: boolean;
  slot: number;
  onToggle: (year: number) => void;
  onHoverChange: (hovering: boolean) => void;
}) {
  return (
    <group position={position}>
      <mesh
        scale={selected ? 1.55 : 1}
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          onToggle(year);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverChange(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          onHoverChange(false);
        }}
      >
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={selected ? 0.9 : 0.38}
          roughness={0.28}
          metalness={0.12}
          toneMapped
        />
      </mesh>
      {selected && (
        <mesh>
          <ringGeometry args={[0.12, 0.145, 24]} />
          <meshBasicMaterial
            color={slot === 0 ? "#f4d19a" : "#7dd3fc"}
            transparent
            opacity={0.85}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

function TemporalPanel({
  data,
  panel,
  yearMin,
  yearMax,
  valueMin,
  valueMax,
  selectedYears,
  onToggleYear,
  onHoverChange,
}: {
  data: TFMDataPoint[];
  panel: Panel;
  yearMin: number;
  yearMax: number;
  valueMin: number;
  valueMax: number;
  selectedYears: number[];
  onToggleYear: (year: number) => void;
  onHoverChange: (hovering: boolean) => void;
}) {
  const linePoints = useMemo(() => {
    return data.map((d) => {
      const x = normalizeYear(d.year, yearMin, yearMax);
      const y = normalizeValue(panel.getValue(d), valueMin, valueMax);
      return [x, y, panel.zOffset] as [number, number, number];
    });
  }, [data, panel, yearMin, yearMax, valueMin, valueMax]);

  return (
    <group>
      <PanelAxisLabels
        panel={panel}
        yearMin={yearMin}
        yearMax={yearMax}
        valueMin={valueMin}
        valueMax={valueMax}
      />

      <DiffusedRangeBands
        data={data}
        panel={panel}
        yearMin={yearMin}
        yearMax={yearMax}
        valueMin={valueMin}
        valueMax={valueMax}
      />

      <Line points={linePoints} color={panel.color} lineWidth={2.5} />

      {data.map((d) => {
        const x = normalizeYear(d.year, yearMin, yearMax);
        const y = normalizeValue(panel.getValue(d), valueMin, valueMax);
        const selected = selectedYears.includes(d.year);
        const slot = selectedYears.indexOf(d.year);
        return (
          <DataPointMarker
            key={`${panel.id}-${d.year}`}
            position={[x, y, panel.zOffset]}
            color={panel.color}
            year={d.year}
            selected={selected}
            slot={slot}
            onToggle={onToggleYear}
            onHoverChange={onHoverChange}
          />
        );
      })}

      <mesh position={[0, -0.21, panel.zOffset]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.5, 3.2]} />
        <meshStandardMaterial
          color={panel.color}
          transparent
          opacity={0.05}
          roughness={0.55}
          metalness={0.05}
          emissive={panel.color}
          emissiveIntensity={0.08}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Scene({
  data,
  selectedYears,
  onToggleYear,
  rotationRef,
  zoomRef,
}: {
  data: TFMDataPoint[];
  selectedYears: number[];
  onToggleYear: (year: number) => void;
  rotationRef: ChartRotationRef;
  zoomRef: React.MutableRefObject<number>;
}) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const hoverCountRef = useRef(0);
  const smoothRotation = useRef({ x: 0, y: 0 });

  const sorted = useMemo(
    () => [...data].sort((a, b) => a.year - b.year),
    [data]
  );

  const yearMin = sorted[0]?.year ?? 1992;
  const yearMax = sorted[sorted.length - 1]?.year ?? 2024;

  const handleHoverChange = useCallback((hovering: boolean) => {
    hoverCountRef.current = Math.max(
      0,
      hoverCountRef.current + (hovering ? 1 : -1)
    );
    document.body.style.cursor =
      hoverCountRef.current > 0 ? "pointer" : "auto";
  }, []);

  useFrame((_, delta) => {
    camera.position.x = 0;
    camera.position.y = 2.15;
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      zoomRef.current,
      6,
      delta
    );
    camera.lookAt(0, 1.15, 0);

    if (!groupRef.current) return;
    const target = rotationRef.current;
    const blend = 1 - Math.exp(-24 * delta);
    smoothRotation.current.x = THREE.MathUtils.lerp(
      smoothRotation.current.x,
      target.x,
      blend
    );
    smoothRotation.current.y = THREE.MathUtils.lerp(
      smoothRotation.current.y,
      target.y,
      blend
    );
    groupRef.current.rotation.x = smoothRotation.current.x;
    groupRef.current.rotation.y = smoothRotation.current.y;
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2.15, 8.5]} fov={52} />
      <hemisphereLight args={["#ffe6c4", "#16386e", 0.7]} />
      <directionalLight position={[10, 28, 6]} intensity={2.15} color="#ffd4a0" />
      <pointLight position={[3.5, 8, 2]} intensity={6} distance={22} decay={2} color="#ffb060" />
      <ambientLight intensity={0.1} color="#1a3358" />

      <group ref={groupRef} position={[0, 0.42, 0]}>
        {PANELS.map((panel) => {
          const panelData = sorted.filter((d) => !Number.isNaN(panel.getValue(d)));
          if (panelData.length === 0) return null;

          const allValues = panelData.flatMap((d) => {
            const v = panel.getValue(d);
            const r = getPanelRange(d, panel.rangeKey);
            if (r) return [v, r.min, r.max, r.q1, r.q3];
            return [v];
          });

          const rawMin = Math.min(...allValues);
          const rawMax = Math.max(...allValues);
          const [valueMin, valueMax] = padValueRange(rawMin, rawMax);

          return (
            <TemporalPanel
              key={panel.id}
              data={panelData}
              panel={panel}
              yearMin={yearMin}
              yearMax={yearMax}
              valueMin={valueMin}
              valueMax={valueMax}
              selectedYears={selectedYears}
              onToggleYear={onToggleYear}
              onHoverChange={handleHoverChange}
            />
          );
        })}
      </group>
    </>
  );
}

export default function TFMTemporalCharts3D({ data }: { data: TFMDataPoint[] }) {
  const [selectedYears, setSelectedYears] = useState<number[]>([]);
  const [inView, setInView] = useState(true);
  const hostRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef({ x: 0, y: 0 });
  const zoomRef = useRef(8.5);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const active = entry.isIntersecting;
        setInView(active);
        window.dispatchEvent(
          new CustomEvent("imr-chart-active", { detail: active })
        );
      },
      { threshold: 0.12, rootMargin: "40px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.dispatchEvent(new CustomEvent("imr-chart-active", { detail: false }));
    };
  }, []);

  const toggleYear = useCallback((year: number) => {
    setSelectedYears((prev) => {
      if (prev.includes(year)) return prev.filter((y) => y !== year);
      if (prev.length < 2) return [...prev, year];
      return [prev[1], year];
    });
  }, []);

  const removeYear = useCallback((year: number) => {
    setSelectedYears((prev) => prev.filter((y) => y !== year));
  }, []);

  const selectedPoints = useMemo(
    () =>
      selectedYears
        .map((year) => data.find((d) => d.year === year))
        .filter((p): p is TFMDataPoint => p != null),
    [selectedYears, data]
  );

  return (
    <div ref={hostRef} className="absolute inset-0 overflow-visible">
      <Chart3DShell>
        <Canvas
          style={{ width: "100%", height: "100%", display: "block", background: "transparent" }}
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1]}
          performance={{ min: 0.5, max: 1, debounce: 200 }}
          gl={{
            antialias: false,
            alpha: true,
            premultipliedAlpha: false,
            powerPreference: "high-performance",
            stencil: false,
          }}
          onCreated={({ gl, scene }) => {
            gl.setClearColor(0x000000, 0);
            scene.background = null;
            gl.domElement.style.touchAction = "pan-y";
          }}
        >
          <Scene
            data={data}
            selectedYears={selectedYears}
            onToggleYear={toggleYear}
            rotationRef={rotationRef}
            zoomRef={zoomRef}
          />
        </Canvas>
      </Chart3DShell>

      <div className="chart-zoom-dock">
        <ChartZoomSlider zoomRef={zoomRef} />
      </div>
      <div className="chart-scene-controls">
        <ChartRotationBubble rotationRef={rotationRef} />
      </div>

      <ChartPointComparePanel
        points={selectedPoints}
        selectionOrder={selectedYears}
        onRemove={removeYear}
        onClear={() => setSelectedYears([])}
      />
    </div>
  );
}
