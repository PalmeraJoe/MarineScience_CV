"use client";

import { useMemo } from "react";
import * as THREE from "three";

const TARGET_LENGTH = 0.2;

function createMackerelGeometry() {
  const shape = new THREE.Shape();

  shape.moveTo(-1.05, 0.0);
  shape.quadraticCurveTo(-1.0, 0.1, -0.78, 0.16);
  shape.quadraticCurveTo(-0.35, 0.26, 0.05, 0.2);
  shape.quadraticCurveTo(0.22, 0.36, 0.32, 0.2);
  shape.lineTo(0.48, 0.13);
  shape.quadraticCurveTo(0.58, 0.3, 0.68, 0.11);
  shape.quadraticCurveTo(0.82, 0.07, 0.92, 0.16);
  shape.lineTo(1.18, 0.3);
  shape.lineTo(1.02, 0.0);
  shape.lineTo(1.18, -0.26);
  shape.quadraticCurveTo(0.82, -0.05, 0.68, -0.1);
  shape.quadraticCurveTo(0.52, -0.26, 0.42, -0.12);
  shape.quadraticCurveTo(0.08, -0.2, -0.38, -0.16);
  shape.quadraticCurveTo(-0.72, -0.12, -0.88, -0.07);
  shape.quadraticCurveTo(-1.02, -0.04, -1.05, 0.0);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geometry.center();
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  const size = new THREE.Vector3();
  geometry.boundingBox?.getSize(size);
  const scale = TARGET_LENGTH / Math.max(size.x, 0.001);
  geometry.scale(scale, scale, scale);
  return geometry;
}

let sharedGeometry: THREE.ExtrudeGeometry | null = null;

export function getMackerelGeometry() {
  if (!sharedGeometry) sharedGeometry = createMackerelGeometry();
  return sharedGeometry;
}

export default function MackerelMarker({
  color,
  selected,
}: {
  color: string;
  selected: boolean;
}) {
  const geometry = useMemo(() => getMackerelGeometry(), []);

  return (
    <mesh geometry={geometry} rotation={[0, 0, 0]} scale={selected ? 1.45 : 1}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={selected ? 0.95 : 0.4}
        roughness={0.32}
        metalness={0.18}
        toneMapped
      />
    </mesh>
  );
}
