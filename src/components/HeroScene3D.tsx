"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { WebGLBoundary } from "./WebGLBoundary";

function FloatingOrbitalCluster() {
  const groupRef = useRef<THREE.Group>(null);
  const ribbonARef = useRef<THREE.Mesh>(null);
  const ribbonBRef = useRef<THREE.Mesh>(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = Math.min(window.scrollY / 900, 1.4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nodes = useMemo(
    () => [
      { pos: [-4.6, 1.6, -1.5] as [number, number, number], color: "#0ea5e9", scale: 0.44 },
      { pos: [4.6, 1.85, -1.8] as [number, number, number], color: "#f59e0b", scale: 0.38 },
      { pos: [-4.0, -1.75, -0.7] as [number, number, number], color: "#14b8a6", scale: 0.3 },
      { pos: [4.2, -1.45, -1.0] as [number, number, number], color: "#6366f1", scale: 0.36 },
      { pos: [-2.3, 2.55, -2.5] as [number, number, number], color: "#ec4899", scale: 0.24 },
      { pos: [2.5, -2.25, -2.2] as [number, number, number], color: "#38bdf8", scale: 0.26 },
      { pos: [-5.6, -0.4, -3.2] as [number, number, number], color: "#8b5cf6", scale: 0.22 },
      { pos: [5.5, 0.2, -3.0] as [number, number, number], color: "#10b981", scale: 0.22 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const s = scrollRef.current;

    // Silky cinematic camera glide driven by scroll depth + gentle hover breathing
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      7.2 - s * 2.1,
      delta * 2.8
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      -s * 0.9 + Math.sin(t * 0.4) * 0.12,
      delta * 2.8
    );
    state.camera.lookAt(0, 0, -1.6);

    if (groupRef.current) {
      const targetX = state.pointer.x * 0.42;
      const targetY = state.pointer.y * 0.28;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX + s * 0.45 + Math.sin(t * 0.2) * 0.14,
        delta * 2.2
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY + s * 0.18 + Math.cos(t * 0.16) * 0.08,
        delta * 2.2
      );
    }

    if (ribbonARef.current) {
      ribbonARef.current.rotation.z += delta * 0.16;
    }
    if (ribbonBRef.current) {
      ribbonBRef.current.rotation.z -= delta * 0.12;
      ribbonBRef.current.rotation.y = Math.sin(t * 0.22) * 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Left translucent hero crystal torus */}
      <Float speed={1.7} rotationIntensity={0.75} floatIntensity={0.95}>
        <mesh position={[-5.1, 0.25, -2.0]} rotation={[0.6, 0.4, 0.2]}>
          <torusGeometry args={[1.08, 0.25, 24, 64]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            roughness={0.14}
            metalness={0.35}
            clearcoat={1}
            transparent
            opacity={0.82}
          />
        </mesh>
      </Float>

      {/* Right glass faceted icosahedron */}
      <Float speed={1.9} rotationIntensity={0.85} floatIntensity={1.15}>
        <mesh position={[5.15, 0.35, -2.2]} rotation={[0.2, 0.6, 0.3]}>
          <icosahedronGeometry args={[1.04, 0]} />
          <MeshTransmissionMaterial
            transmission={0.84}
            thickness={1.2}
            roughness={0.12}
            ior={1.36}
            color="#a5b4fc"
            chromaticAberration={0.05}
            backside
            samples={4}
            resolution={128}
          />
        </mesh>
      </Float>

      {/* Sweeping grand architectural glass orbital ribbons */}
      <mesh ref={ribbonARef} position={[0, -0.25, -4.4]} rotation={[Math.PI / 2.25, 0.15, 0]}>
        <torusGeometry args={[4.6, 0.04, 16, 128]} />
        <meshStandardMaterial
          color="#38bdf8"
          roughness={0.2}
          metalness={0.6}
          transparent
          opacity={0.34}
        />
      </mesh>
      <mesh ref={ribbonBRef} position={[0, 0.15, -4.6]} rotation={[Math.PI / 1.9, -0.28, 0.3]}>
        <torusGeometry args={[5.5, 0.025, 16, 128]} />
        <meshStandardMaterial
          color="#818cf8"
          roughness={0.2}
          metalness={0.6}
          transparent
          opacity={0.25}
        />
      </mesh>

      {/* Color-coded suite accent satellites */}
      {nodes.map((node, idx) => (
        <Float
          key={idx}
          speed={1.6 + (idx % 4) * 0.22}
          rotationIntensity={0.95}
          floatIntensity={0.9}
        >
          <mesh position={node.pos} scale={node.scale}>
            {idx % 3 === 0 ? (
              <octahedronGeometry args={[1, 0]} />
            ) : idx % 3 === 1 ? (
              <dodecahedronGeometry args={[1, 0]} />
            ) : (
              <torusKnotGeometry args={[0.55, 0.16, 48, 8]} />
            )}
            <meshPhysicalMaterial
              color={node.color}
              roughness={0.18}
              metalness={0.38}
              clearcoat={0.9}
              transparent
              opacity={0.9}
            />
          </mesh>
        </Float>
      ))}

      <ParticlesField />
    </group>
  );
}

function ParticlesField() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(110 * 3);
    for (let i = 0; i < 110; i++) {
      const seed = (i + 1) * 9301;
      const rx = ((seed * 49297) % 233280) / 233280;
      const ry = (((seed + 17) * 49297) % 233280) / 233280;
      const rz = (((seed + 41) * 49297) % 233280) / 233280;
      arr[i * 3] = (rx - 0.5) * 15;
      arr[i * 3 + 1] = (ry - 0.5) * 8;
      arr[i * 3 + 2] = -1.0 - rz * 5.5;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.03;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#64748b"
        transparent
        opacity={0.42}
        sizeAttenuation
      />
    </points>
  );
}

export function HeroScene3D() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-95"
      aria-hidden="true"
    >
      <WebGLBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 7.2], fov: 46 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={1.2} />
          <directionalLight position={[6, 8, 6]} intensity={1.6} color="#ffffff" />
          <pointLight position={[-6, -2, 3]} intensity={1.3} color="#38bdf8" />
          <pointLight position={[6, 1, 2]} intensity={1.0} color="#c084fc" />
          <FloatingOrbitalCluster />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
