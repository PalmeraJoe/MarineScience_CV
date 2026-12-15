"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Grid } from "@react-three/drei";
import * as THREE from "three";
import type { TFMDataPoint } from "@/lib/tfm/types";

function normalizeData(data: TFMDataPoint[]) {
  if (data.length === 0) return { points: [], ranges: null };

  const sstValues = data.map((d) => d.sst);
  const attrValues = data.map((d) => d.parentalAttribute);
  const densityValues = data.map((d) => d.density);

  const ranges = {
    sst: { min: Math.min(...sstValues), max: Math.max(...sstValues) },
    attr: { min: Math.min(...attrValues), max: Math.max(...attrValues) },
    density: { min: Math.min(...densityValues), max: Math.max(...densityValues) },
  };

  const norm = (v: number, min: number, max: number) =>
    max === min ? 0.5 : (v - min) / (max - min);

  const points = data.map((d) => ({
    x: norm(d.sst, ranges.sst.min, ranges.sst.max) * 4 - 2,
    y: norm(d.parentalAttribute, ranges.attr.min, ranges.attr.max) * 4 - 2,
    z: norm(d.density, ranges.density.min, ranges.density.max) * 3,
    zNorm: norm(d.density, ranges.density.min, ranges.density.max),
    raw: d,
  }));

  return { points, ranges };
}

function ScatterPoints({ data }: { data: TFMDataPoint[] }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { points } = useMemo(() => normalizeData(data), [data]);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh || points.length === 0) return;

    const color = new THREE.Color();
    points.forEach((p, i) => {
      dummy.position.set(p.x, p.z, p.y);
      dummy.scale.setScalar(0.06 + p.zNorm * 0.06);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      const yearNorm = p.raw.year
        ? (p.raw.year - 1992) / (2024 - 1992)
        : p.zNorm;
      color.setHSL(0.52 - yearNorm * 0.18, 0.65, 0.42 + p.zNorm * 0.15);
      mesh.setColorAt(i, color);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [points, dummy]);

  if (points.length === 0) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, points.length]}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshStandardMaterial roughness={0.35} metalness={0.35} />
    </instancedMesh>
  );
}

function SurfaceMesh({ data }: { data: TFMDataPoint[] }) {
  const geometry = useMemo(() => {
    const { points } = normalizeData(data);
    if (points.length < 4) return null;

    const geo = new THREE.PlaneGeometry(4, 4, 20, 20);
    const positions = geo.attributes.position;

    for (let i = 0; i < positions.count; i++) {
      const px = positions.getX(i);
      const py = positions.getY(i);
      let wSum = 0;
      let zSum = 0;
      points.forEach((p) => {
        const dist = Math.sqrt((px - p.x) ** 2 + (py - p.y) ** 2) + 0.01;
        const w = 1 / dist ** 2;
        wSum += w;
        zSum += w * p.z;
      });
      positions.setZ(i, zSum / wSum);
    }
    geo.computeVertexNormals();
    return geo;
  }, [data]);

  if (!geometry) return null;

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <meshStandardMaterial
        color="#1a6b8a"
        transparent
        opacity={0.42}
        wireframe
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/** Superficie TFM SST × atributo parental — caballa */
export default function TFMSurfaceGroup({ data }: { data: TFMDataPoint[] }) {
  if (data.length === 0) return null;

  return (
    <group>
      <SurfaceMesh data={data} />
      <ScatterPoints data={data} />
      <Grid
        args={[4, 4]}
        cellSize={0.5}
        cellThickness={0.4}
        cellColor="#1a6b8a"
        sectionSize={1}
        sectionThickness={0.8}
        sectionColor="#2a9d8f"
        fadeDistance={14}
        fadeStrength={1}
        position={[0, -0.02, 0]}
      />
    </group>
  );
}
