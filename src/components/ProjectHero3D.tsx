"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { WebGLBoundary } from "./WebGLBoundary";

/** 1. AutoAudit AI: 3D Diagnostic Microphone + Floating Invoice Clipboard + Pulse Ring */
function AutoAuditModel() {
  const pulseRef = useRef<THREE.Mesh>(null);
  const scanRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pulseRef.current) {
      const s = 1 + (t % 1.6) * 0.45;
      pulseRef.current.scale.setScalar(s);
      (pulseRef.current.material as THREE.MeshBasicMaterial).opacity = Math.max(
        0,
        0.7 - (t % 1.6) * 0.42
      );
    }
    if (scanRef.current) {
      scanRef.current.position.y = Math.sin(t * 2.2) * 0.72;
    }
  });
  return (
    <group position={[0, -0.1, 0]}>
      {/* Invoice Clipboard */}
      <group position={[0.45, 0, -0.2]} rotation={[0.08, -0.35, 0.05]}>
        <mesh>
          <boxGeometry args={[1.55, 2.05, 0.14]} />
          <meshPhysicalMaterial color="#fef3c7" roughness={0.28} metalness={0.1} clearcoat={0.6} />
        </mesh>
        <mesh position={[0, 1.0, 0.08]}>
          <boxGeometry args={[0.72, 0.24, 0.14]} />
          <meshStandardMaterial color="#b45309" metalness={0.6} roughness={0.25} />
        </mesh>
        {[0.52, 0.2, -0.12, -0.44].map((y) => (
          <mesh key={y} position={[0, y, 0.09]}>
            <boxGeometry args={[1.05, 0.1, 0.04]} />
            <meshStandardMaterial color="#f59e0b" />
          </mesh>
        ))}
        {/* Moving OCR scan line */}
        <mesh ref={scanRef} position={[0, 0, 0.12]}>
          <boxGeometry args={[1.65, 0.07, 0.04]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
      </group>
      {/* Diagnostic Microphone */}
      <group position={[-0.85, 0.15, 0.35]} rotation={[0, 0.3, -0.12]}>
        <mesh position={[0, 0.35, 0]}>
          <capsuleGeometry args={[0.32, 0.52, 12, 24]} />
          <meshPhysicalMaterial color="#fbbf24" roughness={0.2} metalness={0.7} clearcoat={1} />
        </mesh>
        <mesh position={[0, -0.38, 0]}>
          <cylinderGeometry args={[0.08, 0.1, 0.72, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.76, 0]}>
          <cylinderGeometry args={[0.38, 0.42, 0.1, 24]} />
          <meshStandardMaterial color="#ea580c" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh ref={pulseRef} position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.52, 0.035, 12, 48]} />
          <meshBasicMaterial color="#fde047" transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  );
}

/** 2. ReVelo: Sleek Stylized 3D Car with Spinning Wheels */
function ReVeloCarModel() {
  const wheelsRef = useRef<THREE.Group[]>([]);
  useFrame((_, delta) => {
    for (const w of wheelsRef.current) {
      if (w) w.rotation.z -= delta * 3.5;
    }
  });
  const wheelCoords: [number, number, number][] = [
    [-0.95, -0.45, 0.72],
    [0.95, -0.45, 0.72],
    [-0.95, -0.45, -0.72],
    [0.95, -0.45, -0.72],
  ];
  return (
    <group rotation={[0.1, -0.45, 0]} position={[0, 0.1, 0]}>
      {/* Main lower body */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[2.95, 0.56, 1.38]} />
        <meshPhysicalMaterial color="#fb923c" roughness={0.14} metalness={0.55} clearcoat={1} />
      </mesh>
      {/* Cabin */}
      <mesh position={[-0.12, 0.42, 0]}>
        <boxGeometry args={[1.58, 0.52, 1.22]} />
        <meshPhysicalMaterial color="#fff7ed" roughness={0.12} metalness={0.35} clearcoat={1} />
      </mesh>
      {/* Windows strip */}
      <mesh position={[-0.12, 0.42, 0]}>
        <boxGeometry args={[1.61, 0.32, 1.25]} />
        <meshPhysicalMaterial color="#0f172a" roughness={0.08} metalness={0.9} />
      </mesh>
      {/* Headlights */}
      <mesh position={[1.49, -0.05, 0.44]}>
        <boxGeometry args={[0.08, 0.16, 0.32]} />
        <meshBasicMaterial color="#fef08a" />
      </mesh>
      <mesh position={[1.49, -0.05, -0.44]}>
        <boxGeometry args={[0.08, 0.16, 0.32]} />
        <meshBasicMaterial color="#fef08a" />
      </mesh>
      {/* Taillights */}
      <mesh position={[-1.49, -0.02, 0.44]}>
        <boxGeometry args={[0.08, 0.14, 0.34]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      <mesh position={[-1.49, -0.02, -0.44]}>
        <boxGeometry args={[0.08, 0.14, 0.34]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      {/* 4 Spinning Wheels */}
      {wheelCoords.map((pos, idx) => (
        <group
          key={idx}
          position={pos}
          ref={(el) => {
            if (el) wheelsRef.current[idx] = el;
          }}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.36, 0.36, 0.24, 24]} />
            <meshStandardMaterial color="#0f172a" roughness={0.8} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.27, 12]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      ))}
      {/* Ground track ring */}
      <mesh position={[0, -0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.95, 0.03, 12, 64]} />
        <meshBasicMaterial color="#fed7aa" transparent opacity={0.65} />
      </mesh>
    </group>
  );
}

/** 3. PAS – Parts Auditing System: 3D Warehouse Rack + Boxes + Sweeping Laser Bar */
function PasRackModel() {
  const laserRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (laserRef.current) {
      laserRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.2) * 0.9;
    }
  });
  return (
    <group rotation={[0.12, -0.5, 0]} position={[0, -0.05, 0]}>
      {/* 4 Rack corner pillars */}
      {[
        [-0.95, 0, -0.45],
        [0.95, 0, -0.45],
        [-0.95, 0, 0.45],
        [0.95, 0, 0.45],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <boxGeometry args={[0.1, 2.25, 0.1]} />
          <meshStandardMaterial color="#bae6fd" metalness={0.65} roughness={0.25} />
        </mesh>
      ))}
      {/* 3 Shelves */}
      {[-0.85, -0.05, 0.75].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[2.02, 0.08, 1.02]} />
          <meshStandardMaterial color="#0284c7" metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
      {/* Spare parts boxes on shelves */}
      {[
        { pos: [-0.45, -0.55, 0] as [number, number, number], size: [0.68, 0.5, 0.65] as [number, number, number], color: "#fbbf24" },
        { pos: [0.42, -0.58, 0.05] as [number, number, number], size: [0.62, 0.44, 0.58] as [number, number, number], color: "#f8fafc" },
        { pos: [-0.38, 0.25, 0.02] as [number, number, number], size: [0.58, 0.52, 0.6] as [number, number, number], color: "#38bdf8" },
        { pos: [0.45, 0.22, -0.04] as [number, number, number], size: [0.66, 0.46, 0.62] as [number, number, number], color: "#fbbf24" },
        { pos: [0, 1.04, 0] as [number, number, number], size: [0.95, 0.48, 0.62] as [number, number, number], color: "#e0f2fe" },
      ].map((b, i) => (
        <mesh key={i} position={b.pos}>
          <boxGeometry args={b.size} />
          <meshPhysicalMaterial color={b.color} roughness={0.25} metalness={0.2} clearcoat={0.7} />
        </mesh>
      ))}
      {/* Sweeping horizontal barcode/QR scanner beam */}
      <mesh ref={laserRef} position={[0, 0, 0.62]}>
        <boxGeometry args={[2.35, 0.06, 0.06]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
    </group>
  );
}

/** 4. School Management Software: 3D Graduation Cap + Tassel + Stacked Textbooks */
function SchoolCampusModel() {
  const tasselRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (tasselRef.current) {
      tasselRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2.4) * 0.25;
    }
  });
  return (
    <group position={[0, -0.2, 0]} rotation={[0.12, -0.4, 0]}>
      {/* Stacked colorful textbooks */}
      <mesh position={[0, -0.78, 0]} rotation={[0, 0.12, 0]}>
        <boxGeometry args={[2.0, 0.34, 1.4]} />
        <meshPhysicalMaterial color="#0284c7" roughness={0.25} clearcoat={0.7} />
      </mesh>
      <mesh position={[0.08, -0.42, -0.05]} rotation={[0, -0.18, 0]}>
        <boxGeometry args={[1.82, 0.32, 1.28]} />
        <meshPhysicalMaterial color="#fbbf24" roughness={0.25} clearcoat={0.7} />
      </mesh>
      <mesh position={[-0.06, -0.08, 0.04]} rotation={[0, 0.08, 0]}>
        <boxGeometry args={[1.65, 0.28, 1.18]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.2} clearcoat={0.8} />
      </mesh>
      {/* Graduation Cap (Mortarboard) */}
      <group position={[0, 0.72, 0]} rotation={[0.08, 0.35, -0.06]}>
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.58, 0.68, 0.45, 24]} />
          <meshPhysicalMaterial color="#0f172a" roughness={0.3} metalness={0.35} />
        </mesh>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[1.65, 0.12, 1.65]} />
          <meshPhysicalMaterial color="#1e293b" roughness={0.22} metalness={0.45} clearcoat={0.9} />
        </mesh>
        <mesh position={[0, 0.09, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Swinging gold tassel */}
        <mesh ref={tasselRef} position={[0.76, -0.28, 0.45]}>
          <cylinderGeometry args={[0.04, 0.08, 0.62, 12]} />
          <meshStandardMaterial color="#facc15" metalness={0.7} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}

/** 5. Pawn Billing Software: Faceted Gold/Emerald Diamond + Gold Coin Stacks */
function PawnVaultModel() {
  const gemRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (gemRef.current) gemRef.current.rotation.y += delta * 0.9;
  });
  return (
    <group position={[0, -0.1, 0]}>
      {/* Floating Faceted Diamond Gem */}
      <mesh ref={gemRef} position={[0, 0.52, 0]} scale={[1.05, 1.3, 1.05]}>
        <octahedronGeometry args={[0.78, 0]} />
        <meshPhysicalMaterial
          color="#6ee7b7"
          emissive="#10b981"
          emissiveIntensity={0.4}
          roughness={0.05}
          metalness={0.65}
          clearcoat={1}
          transparent
          opacity={0.92}
        />
      </mesh>
      {/* Left Gold Coin Stack */}
      {[0, 0.16, 0.32, 0.48].map((y, i) => (
        <mesh key={`l${i}`} position={[-1.08, -0.78 + y, 0.25]}>
          <cylinderGeometry args={[0.42, 0.42, 0.13, 28]} />
          <meshPhysicalMaterial color="#fbbf24" metalness={0.88} roughness={0.18} clearcoat={0.8} />
        </mesh>
      ))}
      {/* Right Gold Coin Stack */}
      {[0, 0.16, 0.32, 0.48, 0.64, 0.8].map((y, i) => (
        <mesh key={`r${i}`} position={[1.08, -0.78 + y, -0.1]}>
          <cylinderGeometry args={[0.42, 0.42, 0.13, 28]} />
          <meshPhysicalMaterial color="#facc15" metalness={0.88} roughness={0.18} clearcoat={0.8} />
        </mesh>
      ))}
      {/* Vault Ring */}
      <mesh position={[0, -0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.45, 0.045, 16, 64]} />
        <meshStandardMaterial color="#fde68a" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

/** 6. QualityLens: 3D Cinema Camera + Glass Lens + Animated Audio Bars */
function QualityLensModel() {
  const barsRef = useRef<THREE.Mesh[]>([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    barsRef.current.forEach((b, i) => {
      if (b) b.scale.y = 0.45 + Math.abs(Math.sin(t * 2.8 + i * 0.7)) * 1.15;
    });
  });
  return (
    <group rotation={[0.12, -0.45, 0]} position={[0, 0.1, 0]}>
      {/* Camera Body */}
      <mesh>
        <boxGeometry args={[1.85, 1.18, 1.05]} />
        <meshPhysicalMaterial color="#4c1d95" roughness={0.2} metalness={0.55} clearcoat={1} />
      </mesh>
      {/* Top Handle */}
      <mesh position={[0, 0.78, 0]}>
        <boxGeometry args={[1.1, 0.16, 0.34]} />
        <meshStandardMaterial color="#ddd6fe" metalness={0.4} roughness={0.25} />
      </mesh>
      {/* Lens Barrel */}
      <mesh position={[0, 0, 0.85]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.48, 0.56, 0.78, 32]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Glass Aperture */}
      <mesh position={[0, 0, 1.24]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.08, 32]} />
        <meshPhysicalMaterial color="#c4b5fd" emissive="#8b5cf6" emissiveIntensity={0.6} roughness={0.05} metalness={0.9} />
      </mesh>
      {/* Live Audio Equalizer Bars beneath */}
      {[-0.85, -0.42, 0, 0.42, 0.85].map((x, i) => (
        <mesh
          key={x}
          position={[x, -1.02, 0]}
          ref={(el) => {
            if (el) barsRef.current[i] = el;
          }}
        >
          <boxGeometry args={[0.24, 0.42, 0.24]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#fbbf24" : "#a78bfa"} />
        </mesh>
      ))}
    </group>
  );
}

/** 7. 3rd Eye: 3D All-Seeing Optical Core + Dual Iris Rings */
function ThirdEyeModel() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ringRef.current) ringRef.current.rotation.z = state.clock.elapsedTime * 0.7;
  });
  return (
    <group>
      {/* Eyeball */}
      <mesh>
        <sphereGeometry args={[0.88, 36, 36]} />
        <meshPhysicalMaterial color="#f8fafc" roughness={0.08} clearcoat={1} />
      </mesh>
      {/* Iris */}
      <mesh position={[0, 0, 0.72]}>
        <torusGeometry args={[0.42, 0.14, 16, 48]} />
        <meshPhysicalMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
      </mesh>
      {/* Pupil */}
      <mesh position={[0, 0, 0.79]}>
        <sphereGeometry args={[0.26, 24, 24]} />
        <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.8} />
      </mesh>
      {/* Eyelid Arcs */}
      <mesh scale={[1.38, 0.78, 0.55]}>
        <torusGeometry args={[1.0, 0.12, 16, 64]} />
        <meshPhysicalMaterial color="#6366f1" metalness={0.6} roughness={0.2} clearcoat={1} />
      </mesh>
      {/* Rotating Radar Crosshair */}
      <mesh ref={ringRef} rotation={[0, 0, 0.4]}>
        <torusGeometry args={[1.65, 0.035, 12, 64]} />
        <meshBasicMaterial color="#a5b4fc" transparent opacity={0.75} />
      </mesh>
    </group>
  );
}

/** 8. Multi-Brand E-Commerce: 3D Storefront Booth + Striped Awning */
function StorefrontModel() {
  return (
    <group rotation={[0.1, -0.45, 0]} position={[0, -0.15, 0]}>
      {/* Building Base */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[2.1, 1.45, 1.35]} />
        <meshPhysicalMaterial color="#fce7f3" roughness={0.25} clearcoat={0.6} />
      </mesh>
      {/* Shop Window */}
      <mesh position={[-0.38, -0.18, 0.69]}>
        <boxGeometry args={[0.88, 0.68, 0.06]} />
        <meshPhysicalMaterial color="#38bdf8" roughness={0.08} metalness={0.8} />
      </mesh>
      {/* Door */}
      <mesh position={[0.56, -0.42, 0.69]}>
        <boxGeometry args={[0.52, 0.96, 0.06]} />
        <meshStandardMaterial color="#be185d" roughness={0.3} />
      </mesh>
      {/* Striped Awning */}
      {[-0.9, -0.54, -0.18, 0.18, 0.54, 0.9].map((x, i) => (
        <mesh key={x} position={[x, 0.68, 0.52]} rotation={[0.55, 0, 0]}>
          <boxGeometry args={[0.35, 0.18, 0.88]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#ec4899" : "#ffffff"} roughness={0.25} />
        </mesh>
      ))}
      {/* Orbiting Delivery Parcel */}
      <Float speed={2.5} floatIntensity={0.45}>
        <mesh position={[1.45, 0.5, 0.35]}>
          <boxGeometry args={[0.45, 0.45, 0.45]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

/** 9. GROVE Multi-Category E-Commerce: 6-Vertical Floating Cube Mosaic */
function GroveClusterModel() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.45;
  });
  const cubes: { pos: [number, number, number]; color: string }[] = [
    { pos: [-0.85, 0.55, 0.2], color: "#16a34a" },
    { pos: [0, 0.55, 0.2], color: "#f59e0b" },
    { pos: [0.85, 0.55, 0.2], color: "#0ea5e9" },
    { pos: [-0.85, -0.45, -0.2], color: "#ec4899" },
    { pos: [0, -0.45, -0.2], color: "#8b5cf6" },
    { pos: [0.85, -0.45, -0.2], color: "#10b981" },
  ];
  return (
    <group ref={groupRef}>
      {cubes.map((c, i) => (
        <Float key={i} speed={1.8 + i * 0.2} floatIntensity={0.3}>
          <mesh position={c.pos}>
            <boxGeometry args={[0.68, 0.68, 0.68]} />
            <meshPhysicalMaterial color={c.color} roughness={0.18} metalness={0.3} clearcoat={1} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/** 10. Focus HRMS (AI Camera): 3D Face Silhouette + Biometric Scan Plane */
function HrmsAiModel() {
  const scanRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (scanRef.current) {
      scanRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.1) * 0.85;
    }
  });
  return (
    <group>
      {/* Head / Shoulders Bust */}
      <mesh position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.48, 28, 28]} />
        <meshPhysicalMaterial color="#d8b4fe" roughness={0.2} metalness={0.35} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.58, 0]}>
        <capsuleGeometry args={[0.46, 0.32, 12, 24]} />
        <meshPhysicalMaterial color="#9333ea" roughness={0.22} metalness={0.4} clearcoat={1} />
      </mesh>
      {/* Wireframe Scan Cube */}
      <mesh>
        <boxGeometry args={[2.0, 2.0, 1.3]} />
        <meshBasicMaterial color="#e879f9" wireframe transparent opacity={0.55} />
      </mesh>
      {/* Moving biometric scan plane */}
      <mesh ref={scanRef}>
        <boxGeometry args={[2.1, 0.05, 1.4]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
    </group>
  );
}

/** 11. Focus HRM (Core): 3D Stepped Kanban Board & Task Cards */
function HrmKanbanModel() {
  return (
    <group rotation={[0.1, -0.35, 0]}>
      {/* Backing Board */}
      <mesh position={[0, 0, -0.22]}>
        <boxGeometry args={[2.6, 1.8, 0.14]} />
        <meshPhysicalMaterial color="#1e1b4b" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* 3 Columns of stacked Kanban cards */}
      {[
        { x: -0.78, color: "#a78bfa", ys: [0.42, -0.05, -0.52] },
        { x: 0, color: "#fbbf24", ys: [0.42, -0.05] },
        { x: 0.78, color: "#34d399", ys: [0.42, -0.05, -0.52] },
      ].map((col) =>
        col.ys.map((y, i) => (
          <mesh key={`${col.x}-${i}`} position={[col.x, y, 0.02 + i * 0.05]}>
            <boxGeometry args={[0.64, 0.34, 0.16]} />
            <meshPhysicalMaterial color={col.color} roughness={0.2} clearcoat={0.9} />
          </mesh>
        ))
      )}
    </group>
  );
}

/** 12. OPS Honda (EQMS): Interlocking Industrial Gears + Orbiting Language Nodes */
function OpsFactoryModel() {
  const gearARef = useRef<THREE.Group>(null);
  const gearBRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (gearARef.current) gearARef.current.rotation.z += delta * 0.7;
    if (gearBRef.current) gearBRef.current.rotation.z -= delta * 0.9;
  });
  return (
    <group rotation={[0.2, -0.3, 0]}>
      {/* Big Gear */}
      <group ref={gearARef} position={[-0.55, 0.1, 0]}>
        <mesh>
          <torusGeometry args={[0.72, 0.22, 12, 24]} />
          <meshPhysicalMaterial color="#f87171" metalness={0.7} roughness={0.2} clearcoat={0.8} />
        </mesh>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.96, Math.sin(a) * 0.96, 0]} rotation={[0, 0, a]}>
              <boxGeometry args={[0.28, 0.22, 0.32]} />
              <meshStandardMaterial color="#fecaca" metalness={0.7} roughness={0.25} />
            </mesh>
          );
        })}
      </group>
      {/* Small Gear */}
      <group ref={gearBRef} position={[0.92, -0.45, 0.1]}>
        <mesh>
          <torusGeometry args={[0.46, 0.15, 12, 20]} />
          <meshPhysicalMaterial color="#ffffff" metalness={0.75} roughness={0.2} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.63, Math.sin(a) * 0.63, 0]} rotation={[0, 0, a]}>
              <boxGeometry args={[0.22, 0.18, 0.26]} />
              <meshStandardMaterial color="#f87171" metalness={0.7} roughness={0.25} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/** 13. IB Survey Platform: 3D Ascending Analytics Bar Chart + Trend Orb */
function IbSurveyModel() {
  const bars = [
    { x: -1.05, h: 0.72, color: "#93c5fd" },
    { x: -0.35, h: 1.25, color: "#60a5fa" },
    { x: 0.35, h: 1.68, color: "#38bdf8" },
    { x: 1.05, h: 2.15, color: "#fde047" },
  ];
  return (
    <group rotation={[0.1, -0.35, 0]} position={[0, -0.85, 0]}>
      {/* Base Platform */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[3.0, 0.14, 1.3]} />
        <meshStandardMaterial color="#1e3a8a" metalness={0.5} roughness={0.3} />
      </mesh>
      {bars.map((b) => (
        <mesh key={b.x} position={[b.x, b.h / 2, 0]}>
          <boxGeometry args={[0.48, b.h, 0.48]} />
          <meshPhysicalMaterial color={b.color} roughness={0.18} metalness={0.35} clearcoat={1} />
        </mesh>
      ))}
    </group>
  );
}

/** 14. Quality Inspection Portal: 3D CCTV Camera + Detection Cone + Bounding Box */
function VisionQcModel() {
  return (
    <group rotation={[0.1, -0.35, 0]}>
      {/* CCTV Body */}
      <group position={[-0.55, 0.45, 0]} rotation={[0, 0.25, -0.2]}>
        <mesh>
          <boxGeometry args={[1.3, 0.58, 0.62]} />
          <meshPhysicalMaterial color="#e2e8f0" roughness={0.2} metalness={0.6} clearcoat={0.9} />
        </mesh>
        <mesh position={[0.72, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.24, 0.28, 0.28, 24]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.18} />
        </mesh>
        {/* Translucent Vision Cone */}
        <mesh position={[1.65, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.85, 1.75, 24, 1, true]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.16} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* Inspected Brush Box Part + Green ACCEPT Wireframe */}
      <group position={[0.92, -0.45, 0.1]}>
        <mesh>
          <boxGeometry args={[0.68, 0.68, 0.68]} />
          <meshPhysicalMaterial color="#38bdf8" roughness={0.25} metalness={0.4} clearcoat={0.9} />
        </mesh>
        <mesh scale={1.38}>
          <boxGeometry args={[0.68, 0.68, 0.68]} />
          <meshBasicMaterial color="#22c55e" wireframe />
        </mesh>
      </group>
    </group>
  );
}

function ModelByProjectId({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "autoaudit-ai":
      return <AutoAuditModel />;
    case "revelo":
      return <ReVeloCarModel />;
    case "pas-parts-audit":
      return <PasRackModel />;
    case "school-management":
      return <SchoolCampusModel />;
    case "pawn-billing":
      return <PawnVaultModel />;
    case "qualitylens":
      return <QualityLensModel />;
    case "3rdeye":
      return <ThirdEyeModel />;
    case "multi-brand-ecommerce":
      return <StorefrontModel />;
    case "grove-ecommerce":
      return <GroveClusterModel />;
    case "focus-hrms-ai":
      return <HrmsAiModel />;
    case "focus-hrm-core":
      return <HrmKanbanModel />;
    case "ops-honda-eqms":
      return <OpsFactoryModel />;
    case "ib-survey":
      return <IbSurveyModel />;
    case "quality-inspection-portal":
      return <VisionQcModel />;
    default:
      return <PasRackModel />;
  }
}

function StarDust() {
  const positions = useMemo(() => {
    const arr = new Float32Array(70 * 3);
    for (let i = 0; i < 70; i++) {
      const s = (i + 7) * 5381;
      arr[i * 3] = ((((s * 16807) % 2147483647) / 2147483647) - 0.5) * 9;
      arr[i * 3 + 1] = (((((s + 19) * 48271) % 2147483647) / 2147483647) - 0.5) * 5;
      arr[i * 3 + 2] = -1.5 - ((((s + 37) * 69621) % 2147483647) / 2147483647) * 3;
    }
    return arr;
  }, []);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} color="#ffffff" transparent opacity={0.45} />
    </points>
  );
}

/**
 * Unobstructed, interactive, drag-to-spin 3D Showcase unique to EVERY project.
 */
export function ProjectHero3D({
  projectId,
  accent,
}: {
  projectId: string;
  accent: string;
}) {
  return (
    <div className="relative w-full h-[250px] sm:h-[290px] rounded-3xl bg-slate-950/32 backdrop-blur-md border border-white/20 overflow-hidden shadow-2xl">
      {/* Subtle drag hint pill */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-slate-950/55 border border-white/15 text-[10px] font-mono-tech font-semibold uppercase tracking-widest text-white/85 flex items-center gap-1.5 backdrop-blur-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Interactive 3D · Drag to Spin
      </div>

      <WebGLBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0.35, 5.2], fov: 44 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={1.25} />
          <directionalLight position={[6, 8, 6]} intensity={2.0} color="#ffffff" />
          <pointLight position={[-5, -3, 4]} intensity={1.4} color={accent} />
          <pointLight position={[4, 3, -3]} intensity={1.0} color="#ffffff" />
          <StarDust />
          <Float speed={1.9} rotationIntensity={0.25} floatIntensity={0.45}>
            <ModelByProjectId projectId={projectId} />
          </Float>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            autoRotate
            autoRotateSpeed={1.25}
          />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
