"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { useScrollProgressRef } from "@/context/SceneScrollContext";
import { journeyCamera, sceneWeights } from "@/lib/reefJourney";
import BioluminescentParticles from "@/components/background/BioluminescentParticles";
import CoralReefStructure from "./CoralReefStructure";
import MackerelSchool from "./MackerelSchool";
import CoralFocusPiece from "./CoralFocusPiece";
import CVOrbCluster from "./CVOrbCluster";

function SceneContent({
  onSelectFish,
  highlightFishId,
}: {
  onSelectFish: (id: number) => void;
  highlightFishId: number | null;
}) {
  const scrollRef = useScrollProgressRef();
  const camRef = useRef<THREE.PerspectiveCamera>(null);
  const reefRef = useRef<THREE.Group>(null);
  const fishRef = useRef<THREE.Group>(null);
  const coralRef = useRef<THREE.Group>(null);
  const cvRef = useRef<THREE.Group>(null);
  const weightsRef = useRef({ reef: 1, mackerel: 0, coralPiece: 0, cvGlow: 0 });

  useFrame(() => {
    const p = scrollRef.current;
    const cam = journeyCamera(p);
    const w = sceneWeights(p);
    weightsRef.current = w;

    if (camRef.current) {
      camRef.current.position.set(...cam.position);
      camRef.current.fov = cam.fov;
      camRef.current.updateProjectionMatrix();
      camRef.current.lookAt(0, w.cvGlow > 0.5 ? 0.5 : 0, 0);
    }

    if (reefRef.current) {
      reefRef.current.visible = w.reef > 0.02;
      reefRef.current.scale.setScalar(0.85 + w.reef * 0.2);
    }
    if (fishRef.current) {
      fishRef.current.visible = w.mackerel > 0.02;
      fishRef.current.scale.setScalar(w.mackerel);
    }
    if (coralRef.current) {
      coralRef.current.visible = w.coralPiece > 0.02;
      coralRef.current.scale.setScalar(w.coralPiece * 1.1);
    }
    if (cvRef.current) {
      cvRef.current.visible = w.cvGlow > 0.02;
      cvRef.current.scale.setScalar(w.cvGlow);
    }
  });

  return (
    <>
      <PerspectiveCamera ref={camRef} makeDefault position={[0, 1.8, 11]} fov={52} />
      <fog attach="fog" args={["#041f2c", 10, 32]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 3]} intensity={0.85} color="#7dd3fc" />
      <pointLight position={[-3, 2, -2]} intensity={0.5} color="#a78bfa" />

      <BioluminescentParticles />

      <group ref={reefRef}>
        <CoralReefStructure opacity={1} />
      </group>

      <group ref={fishRef} position={[0, 0, -1]}>
        <MackerelSchool
          opacity={1}
          onSelectFish={onSelectFish}
          highlightId={highlightFishId}
        />
      </group>

      <group ref={coralRef} position={[0.5, 0, 0]}>
        <CoralFocusPiece opacity={1} />
      </group>

      <group ref={cvRef} position={[0, 1.2, 0]}>
        <CVOrbCluster opacity={1} />
      </group>
    </>
  );
}

export default function ReefJourneyScene({
  onSelectFish,
  highlightFishId,
}: {
  onSelectFish: (id: number) => void;
  highlightFishId: number | null;
}) {
  return (
    <div className="journey-canvas" aria-hidden>
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
        dpr={[1, 1.75]}
        frameloop="always"
      >
        <SceneContent onSelectFish={onSelectFish} highlightFishId={highlightFishId} />
      </Canvas>
    </div>
  );
}
