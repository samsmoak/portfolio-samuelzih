"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import { Suspense } from "react";

export default function ContactOrb() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 4.2], fov: 45 }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.7} color="#C4B5FD" />
      <pointLight position={[-5, -3, -3]} intensity={0.5} color="#7C3AED" />
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.6}>
          <mesh scale={1.4}>
            <icosahedronGeometry args={[1, 4]} />
            <MeshDistortMaterial
              color="#7C3AED"
              emissive="#7C3AED"
              emissiveIntensity={0.45}
              distort={0.5}
              speed={1.4}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </Float>
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
