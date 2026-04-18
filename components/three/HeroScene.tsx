"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function FloatingShape({
  position,
  geometry,
  scale = 1,
  speed = 1,
  distort = 0.3,
}: {
  position: [number, number, number];
  geometry: "icosahedron" | "torus" | "octahedron";
  scale?: number;
  speed?: number;
  distort?: number;
}) {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.12 * speed;
    ref.current.rotation.y += delta * 0.18 * speed;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={1.2}>
      <mesh ref={ref} position={position} scale={scale}>
        {geometry === "icosahedron" && <icosahedronGeometry args={[1, 1]} />}
        {geometry === "torus" && <torusGeometry args={[1, 0.32, 32, 100]} />}
        {geometry === "octahedron" && <octahedronGeometry args={[1, 0]} />}
        <MeshDistortMaterial
          color="#7C3AED"
          emissive="#7C3AED"
          emissiveIntensity={0.4}
          distort={distort}
          speed={1.5}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 7], fov: 45 }}
    >
      <color attach="background" args={["#0F0F0F"]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[10, 10, 10]} intensity={0.6} color="#C4B5FD" />
      <pointLight position={[-10, -10, -8]} intensity={0.4} color="#7C3AED" />

      <Suspense fallback={null}>
        <FloatingShape position={[-3.2, 1.4, -1]} geometry="icosahedron" scale={1.1} distort={0.4} />
        <FloatingShape position={[3.4, -0.8, -1.5]} geometry="torus" scale={0.9} speed={0.6} distort={0.25} />
        <FloatingShape position={[-1.5, -1.6, -2]} geometry="octahedron" scale={0.8} speed={1.4} distort={0.35} />
        <FloatingShape position={[2.4, 1.8, -2.4]} geometry="icosahedron" scale={0.6} speed={0.8} distort={0.5} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
