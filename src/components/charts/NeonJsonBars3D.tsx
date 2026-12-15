"use client";

import { useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Edges, Float, OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import Chart3DShell from "./Chart3DShell";

export interface NeonBarDatum {
  id: string;
  label: string;
  value: number;
  color: string;
  invertHeight?: boolean;
  displayMax?: number;
}

export interface NeonChartSpec {
  id: string;
  label: string;
  subtitle: string;
  yLabel: string;
  max: number;
  bars: NeonBarDatum[];
}

function oceanMaterial(color: string, selected: boolean) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: selected ? 0.75 : 0.48,
    metalness: 0.2,
    roughness: 0.28,
    transparent: true,
    opacity: 0.96,
  });
}

function BarMesh({
  datum,
  index,
  count,
  chartMax,
  selected,
  onSelect,
}: {
  datum: NeonBarDatum;
  index: number;
  count: number;
  chartMax: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const span = Math.max(count - 1, 1);
  const x = (index - span / 2) * 1.35;
  const denom = datum.displayMax ?? chartMax;
  const raw = Math.min(Math.max(datum.value / denom, 0.04), 1);
  const h = (datum.invertHeight ? 1 - raw * 0.85 : raw) * 3.2 + 0.25;
  const mat = useMemo(
    () => oceanMaterial(datum.color, selected),
    [datum.color, selected]
  );

  return (
    <group position={[x, 0, 0]}>
      <mesh
        position={[0, h / 2, 0]}
        material={mat}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <boxGeometry args={[0.8, h, 0.8]} />
        <Edges
          threshold={15}
          color={selected ? "#ffffff" : "#f8fafc"}
          scale={1.01}
        />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.48, 24]} />
        <meshBasicMaterial color={datum.color} transparent opacity={0.28} />
      </mesh>
      <Text
        position={[0, -0.42, 0.55]}
        fontSize={0.24}
        color="#ffffff"
        anchorX="center"
        anchorY="top"
        maxWidth={1.2}
        textAlign="center"
        lineHeight={1.2}
        outlineWidth={0.035}
        outlineColor="#020617"
        outlineOpacity={0.95}
        fillOpacity={1}
      >
        {datum.label}
      </Text>
      {selected && (
        <Float speed={1.6} floatIntensity={0.25}>
          <Text
            position={[0, h + 0.35, 0]}
            fontSize={0.24}
            color="#ffffff"
            anchorX="center"
            anchorY="bottom"
            outlineWidth={0.03}
            outlineColor="#020617"
          >
            {datum.value.toFixed(3)}
          </Text>
        </Float>
      )}
    </group>
  );
}

function Scene({
  chart,
  selectedId,
  onSelect,
}: {
  chart: NeonChartSpec;
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 6, 4]} intensity={1.15} color="#ff6b9d" />
      <pointLight position={[-4, 3, -2]} intensity={0.7} color="#2dd4bf" />
      <pointLight position={[0, 5, 3]} intensity={0.45} color="#fb923c" />
      <gridHelper
        args={[10, 8, "#0e3d4a", "#0a1a22"]}
        position={[0, -0.02, 0]}
        ref={(helper) => {
          if (!helper) return;
          const mat = helper.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => {
              m.transparent = true;
              m.opacity = 0.22;
            });
          } else {
            mat.transparent = true;
            mat.opacity = 0.22;
          }
        }}
      />

      {chart.bars.map((bar, i) => (
        <BarMesh
          key={bar.id}
          datum={bar}
          index={i}
          count={chart.bars.length}
          chartMax={chart.max}
          selected={selectedId === bar.id}
          onSelect={() => onSelect(bar.id)}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={14}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 1.2, 0]}
      />
    </>
  );
}

export default function NeonJsonBars3D({ chart }: { chart: NeonChartSpec }) {
  const [selectedId, setSelectedId] = useState<string | null>(
    chart.bars[0]?.id ?? null
  );
  const selected = chart.bars.find((b) => b.id === selectedId) ?? null;

  return (
    <div className="glass-panel overflow-hidden !p-0">
      <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-ocean-400">
            Interactive 3D
          </p>
          <h3 className="font-display text-lg font-semibold text-white">
            {chart.label}
          </h3>
          <p className="text-sm text-slate-400">{chart.subtitle}</p>
        </div>
        {selected && (
          <div className="metric-card min-w-[7.5rem] text-right !py-2.5">
            <p className="text-[10px] uppercase tracking-wider text-slate-500">
              Selected
            </p>
            <p className="text-sm text-ocean-300">
              {selected.label.replace(/\n/g, " ")}
            </p>
            <p className="metric-card-value !text-xl">
              {selected.value.toFixed(3)}
            </p>
          </div>
        )}
      </div>
      <div className="relative h-[340px] w-full sm:h-[400px]">
        <Chart3DShell
          fallback={
            <div className="flex h-full items-center justify-center text-sm text-coral-400">
              Could not load 3D chart. Refresh the page.
            </div>
          }
        >
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [5.5, 4.2, 7.5], fov: 42 }}
            style={{ width: "100%", height: "100%", display: "block" }}
            gl={{
              antialias: true,
              alpha: true,
              premultipliedAlpha: false,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl, scene }) => {
              gl.setClearColor(0x000000, 0);
              scene.background = null;
            }}
          >
            <Scene
              chart={chart}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </Canvas>
        </Chart3DShell>
      </div>
    </div>
  );
}
