"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Html, Line, OrbitControls } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  ArrowRight,
  Compass,
  ExternalLink,
  Pause,
  Play,
  Rotate3D,
  Sparkles,
} from "lucide-react";
import { SOFTWARE_SUITE } from "@/data/focusData";
import { AppIcon } from "./BrandAssets";
import { WebGLBoundary } from "./WebGLBoundary";

const FLAGSHIP_APPS = SOFTWARE_SUITE.filter((p) => p.featuredIn3D);

/** Smoothly glides camera & target toward the selected 3D node when switching tabs */
function CinematicCameraRig({
  targetPos,
  focusMode,
  controlsRef,
}: {
  targetPos: [number, number, number];
  focusMode: boolean;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const isGlidingRef = useRef(false);
  const desiredCam = useRef(new THREE.Vector3(0, 2.0, 10.6));
  const desiredLook = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    if (!focusMode) {
      desiredCam.current.set(0, 2.2, 10.8);
      desiredLook.current.set(0, 0, 0);
    } else {
      const nodeVec = new THREE.Vector3(...targetPos);
      const dir = nodeVec.clone().normalize();
      desiredCam.current
        .copy(nodeVec)
        .addScaledVector(dir, 4.4)
        .add(new THREE.Vector3(0, 1.35, 0));
      desiredLook.current.copy(nodeVec).multiplyScalar(0.55);
    }
    isGlidingRef.current = true;
    const stop = setTimeout(() => {
      isGlidingRef.current = false;
    }, 1500);
    return () => clearTimeout(stop);
  }, [targetPos, focusMode]);

  useFrame((_, delta) => {
    if (!isGlidingRef.current) return;
    const k = Math.min(delta * 3.2, 1);
    camera.position.lerp(desiredCam.current, k);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredLook.current, k);
      controlsRef.current.update();
    }
  });

  return null;
}

/** Animated glowing data pulse traveling smoothly along an energy fiber link */
function EnergyPulse({
  end,
  color,
  speed = 0.85,
  offset = 0,
}: {
  end: [number, number, number];
  color: string;
  speed?: number;
  offset?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const endVec = useMemo(() => new THREE.Vector3(...end), [end]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.elapsedTime * speed + offset) % 1;
    ref.current.position.copy(endVec).multiplyScalar(t);
    const pulseScale = 0.75 + Math.sin(t * Math.PI) * 0.75;
    ref.current.scale.setScalar(pulseScale);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.09, 12, 12]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function CoreScene({
  activeId,
  onSelect,
  controlsRef,
  focusMode,
}: {
  activeId: string;
  onSelect: (id: string) => void;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  focusMode: boolean;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const activeNode =
    FLAGSHIP_APPS.find((p) => p.id === activeId) ?? FLAGSHIP_APPS[0];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.5;
      coreRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.28;
      ring1Ref.current.rotation.x = Math.PI / 2.25;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.22;
      ring2Ref.current.rotation.z = Math.sin(t * 0.3) * 0.22;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.14;
      ring3Ref.current.rotation.y += delta * 0.18;
    }
  });

  const starPoints = useMemo(() => {
    const arr = new Float32Array(280 * 3);
    for (let i = 0; i < 280; i++) {
      const s = (i + 3) * 7919;
      const a = ((s * 16807) % 2147483647) / 2147483647;
      const b = (((s + 29) * 48271) % 2147483647) / 2147483647;
      const c = (((s + 53) * 69621) % 2147483647) / 2147483647;
      const r = 6.5 + c * 6.5;
      const theta = a * Math.PI * 2;
      const phi = Math.acos(2 * b - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.65;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  return (
    <group>
      <CinematicCameraRig
        targetPos={activeNode.orbitPosition ?? [3.5, 0, 0]}
        focusMode={focusMode}
        controlsRef={controlsRef}
      />

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPoints, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.048} color="#7dd3fc" transparent opacity={0.55} />
      </points>

      {/* Central Focus Hub 360 Core */}
      <Float speed={1.6} floatIntensity={0.35} rotationIntensity={0.22}>
        <group>
          <mesh ref={coreRef}>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshPhysicalMaterial
              color="#0ea5e9"
              emissive="#0284c7"
              emissiveIntensity={0.6}
              roughness={0.12}
              metalness={0.5}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>
          <mesh scale={1.34}>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.3} />
          </mesh>
          <Html position={[0, -1.68, 0]} center distanceFactor={11} zIndexRange={[10, 0]}>
            <div className="px-3 py-1 rounded-full bg-slate-900/90 border border-sky-400/40 text-sky-200 text-[10px] font-mono-tech font-semibold tracking-widest uppercase whitespace-nowrap shadow-lg backdrop-blur-md">
              FOCUS 14-APP CORE
            </div>
          </Html>
        </group>
      </Float>

      {/* Gyroscopic Orbital Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.7, 0.025, 16, 128]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.75} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0.45, 0.4, 0]}>
        <torusGeometry args={[3.9, 0.02, 16, 128]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#4f46e5"
          emissiveIntensity={0.55}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh ref={ring3Ref} rotation={[1.15, -0.35, 0.4]}>
        <torusGeometry args={[4.6, 0.015, 16, 128]} />
        <meshStandardMaterial
          color="#2dd4bf"
          emissive="#0d9488"
          emissiveIntensity={0.48}
          transparent
          opacity={0.52}
        />
      </mesh>

      {/* 8 Flagship Real Software Nodes + Live Flowing Energy Pulses */}
      {FLAGSHIP_APPS.map((app, i) => {
        const pos = app.orbitPosition ?? [3.5, 0, 0];
        const isActive = activeId === app.id;
        return (
          <group key={app.id}>
            <Line
              points={[[0, 0, 0], pos]}
              color={isActive ? app.orbitColor ?? "#38bdf8" : "#334155"}
              lineWidth={isActive ? 2.6 : 1.0}
              transparent
              opacity={isActive ? 0.95 : 0.4}
            />

            {/* Animated pulse packet flowing along active fiber beam */}
            {isActive && (
              <>
                <EnergyPulse end={pos} color={app.orbitColor ?? "#38bdf8"} speed={0.75} offset={0} />
                <EnergyPulse end={pos} color="#ffffff" speed={0.75} offset={0.5} />
              </>
            )}

            <Float speed={1.6 + (i % 4) * 0.2} floatIntensity={0.3} rotationIntensity={0.4}>
              <group position={pos}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(app.id);
                  }}
                  scale={isActive ? 1.32 : 0.86}
                >
                  <dodecahedronGeometry args={[0.45, 0]} />
                  <meshPhysicalMaterial
                    color={app.orbitColor ?? app.color}
                    emissive={app.color}
                    emissiveIntensity={isActive ? 1.2 : 0.42}
                    roughness={0.14}
                    metalness={0.45}
                    clearcoat={1}
                  />
                </mesh>
                {isActive && (
                  <mesh scale={1.6}>
                    <torusGeometry args={[0.52, 0.025, 12, 48]} />
                    <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
                  </mesh>
                )}
                <Html position={[0, 0.8, 0]} center distanceFactor={11} zIndexRange={[20, 0]}>
                  <button
                    type="button"
                    onClick={() => onSelect(app.id)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition-all cursor-pointer border backdrop-blur-md shadow-xl ${
                      isActive
                        ? "bg-white text-slate-950 border-white scale-110"
                        : "bg-slate-900/80 text-slate-100 border-slate-600/60 hover:bg-slate-800"
                    }`}
                  >
                    {app.shortName}
                  </button>
                </Html>
              </group>
            </Float>
          </group>
        );
      })}
    </group>
  );
}

export function EcosystemStage3D() {
  const [activeId, setActiveId] = useState<string>(FLAGSHIP_APPS[0].id);
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [autoTour, setAutoTour] = useState<boolean>(false);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const activeProduct =
    FLAGSHIP_APPS.find((p) => p.id === activeId) ?? FLAGSHIP_APPS[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
    setFocusMode(true);
  };

  useEffect(() => {
    if (!autoTour) return;
    const timer = setInterval(() => {
      setActiveId((curr) => {
        const idx = FLAGSHIP_APPS.findIndex((p) => p.id === curr);
        return FLAGSHIP_APPS[(idx + 1) % FLAGSHIP_APPS.length].id;
      });
      setFocusMode(true);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoTour]);

  return (
    <section id="stage-3d" className="relative py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold tracking-wide border border-sky-200/70 mb-4">
            <Rotate3D className="w-3.5 h-3.5" />
            INTERACTIVE 3D CAMERA FLY-TO
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
            One connected{" "}
            <span className="font-hand text-4xl sm:text-6xl font-bold text-sky-600">
              3D ecosystem
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Click any orbiting node for a smooth camera glide, drag freely in 3D, or enable{" "}
            <span className="font-semibold text-slate-800">Auto-Tour</span> for a cinematic
            keynote fly-through.
          </p>
        </div>

        {/* Cinematic Dark Stage Container */}
        <div className="cinematic-stage dark-architectural-grid relative rounded-[5%] border border-slate-800/90 shadow-[0_30px_90px_-24px_rgba(7,14,29,0.58)] overflow-hidden">
          {/* Top HUD Control Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 pt-5 sm:pt-6">
            <div className="flex items-center gap-2.5 text-xs font-mono-tech text-slate-300">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              SMOOTH WEBGL · DRAG TO ORBIT
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoTour((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer border ${
                  autoTour
                    ? "bg-sky-500 text-slate-950 border-sky-400 shadow-lg"
                    : "bg-slate-900/80 text-slate-200 border-slate-700 hover:bg-slate-800"
                }`}
              >
                {autoTour ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {autoTour ? "Stop Tour" : "Auto-Tour"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoTour(false);
                  setFocusMode(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
              >
                <Compass className="w-3 h-3" />
                Overview
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* 3D Canvas Viewport */}
            <div className="lg:col-span-8 h-[360px] sm:h-[470px] lg:h-[550px] relative">
              <WebGLBoundary
                fallback={
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-sky-200">
                    <div className="w-24 h-24 rounded-3xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center mb-4">
                      <Rotate3D className="w-10 h-10 text-sky-300" />
                    </div>
                    <div className="font-bold text-lg text-white">Focus Hub 360 Core</div>
                    <p className="text-xs text-slate-400 max-w-xs mt-1">
                      Select any software suite below to inspect its capabilities.
                    </p>
                  </div>
                }
              >
                <Canvas
                  camera={{ position: [0, 2.2, 10.8], fov: 44 }}
                  dpr={[1, 1.5]}
                  gl={{ antialias: true, powerPreference: "high-performance" }}
                >
                  <color attach="background" args={["#070e1d"]} />
                  <fog attach="fog" args={["#070e1d", 11, 25]} />
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[8, 10, 8]} intensity={1.9} color="#e0f2fe" />
                  <pointLight position={[-6, -4, 4]} intensity={1.7} color="#38bdf8" />
                  <pointLight position={[6, 3, -4]} intensity={1.6} color="#818cf8" />
                  <CoreScene
                    activeId={activeId}
                    onSelect={handleSelect}
                    controlsRef={controlsRef}
                    focusMode={focusMode}
                  />
                  <OrbitControls
                    ref={controlsRef}
                    enableZoom={false}
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.055}
                    rotateSpeed={0.65}
                    autoRotate={!focusMode && !autoTour}
                    autoRotateSpeed={0.45}
                    maxPolarAngle={Math.PI * 0.75}
                    minPolarAngle={Math.PI * 0.25}
                  />
                </Canvas>
              </WebGLBoundary>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#070e1d]/90 to-transparent lg:hidden" />
            </div>

            {/* Active Software Telemetry Panel with silky cross-fade */}
            <div className="lg:col-span-4 relative z-10 p-5 sm:p-7 flex flex-col justify-between bg-slate-950/75 backdrop-blur-xl border-t lg:border-t-0 lg:border-l border-slate-800/80 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-white p-2 shadow-lg shrink-0 flex items-center justify-center">
                        <AppIcon iconKey={activeProduct.iconKey} className="w-10 h-10" />
                      </div>
                      <div>
                        <span
                          className="inline-block text-[10px] font-mono-tech font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full mb-1"
                          style={{
                            backgroundColor: `${activeProduct.color}28`,
                            color: activeProduct.accent,
                          }}
                        >
                          {activeProduct.saasStatus}
                        </span>
                        <h3 className="text-xl font-bold text-white leading-tight">
                          {activeProduct.name}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed mb-5">
                      {activeProduct.description}
                    </p>

                    <div className="grid grid-cols-3 gap-2 mb-5">
                      {activeProduct.highlights.map((h) => (
                        <div
                          key={h.label}
                          className="rounded-xl bg-white/5 border border-white/10 p-2.5"
                        >
                          <div className="text-[10px] text-slate-400 font-medium">
                            {h.label}
                          </div>
                          <div className="text-xs text-white font-semibold mt-0.5 leading-snug">
                            {h.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mb-6">
                      <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-sky-400" />
                        Key Capabilities
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProduct.modules.slice(0, 4).map((mod) => (
                          <span
                            key={mod}
                            className="text-xs text-slate-200 bg-slate-800/80 border border-slate-700/80 rounded-lg px-2.5 py-1"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <Link
                      href={`/projects/${activeProduct.id}`}
                      className="w-full py-3 px-5 rounded-xl bg-white hover:bg-sky-50 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg"
                    >
                      Open Full Project Page
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    {activeProduct.liveUrls[0] && (
                      <a
                        href={activeProduct.liveUrls[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                      >
                        {activeProduct.liveUrls[0].label}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Interactive Selector Strip */}
          <div className="relative z-10 px-4 sm:px-7 py-4 border-t border-slate-800/80 bg-slate-950/75 overflow-x-auto">
            <div className="flex items-center justify-start lg:justify-center gap-2 min-w-max">
              {FLAGSHIP_APPS.map((app) => {
                const active = activeId === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => handleSelect(app.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                      active
                        ? "bg-white text-slate-950 shadow-md scale-105"
                        : "bg-slate-800/70 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60"
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: app.accent }}
                    />
                    {app.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
