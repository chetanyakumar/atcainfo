"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import type { Group, Points as PointsType } from "three";

/* ── Palette — high-contrast holographic cyan / blue ─────── */
const BRIGHT_CYAN = "#22d3ee";
const CYAN = "#06b6d4";
const SKY = "#38bdf8";
const BLUE = "#3b82f6";
const DEEP_BLUE = "#1e40af";

const ADD = THREE.AdditiveBlending;

/* ── Helpers ──────────────────────────────────────────────── */
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function fibonacciSphere(n: number, radius: number): [number, number, number][] {
  const pts: [number, number, number][] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    pts.push([r * Math.cos(theta) * radius, y * radius, r * Math.sin(theta) * radius]);
  }
  return pts;
}

function ringPoints(radius: number, segments = 64): [number, number, number][] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    pts.push([radius * Math.cos(theta), 0, radius * Math.sin(theta)]);
  }
  return pts;
}

/* ================================================================
   GlobeShell — subtle inner body for depth
   ================================================================ */
function GlobeShell({ radius = 1.02 }: { radius?: number }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshBasicMaterial color="#020617" transparent opacity={0.92} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshBasicMaterial
          color={CYAN}
          transparent
          opacity={0.06}
          blending={ADD}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ================================================================
   GlobeWireframe — bright latitude + longitude grid
   ================================================================ */
function GlobeWireframe({ radius = 1.08 }: { radius?: number }) {
  const latLines = useMemo(() => {
    const lines: [number, number, number][][] = [];
    const latCount = 7;
    for (let i = 1; i < latCount; i++) {
      const phi = (Math.PI / latCount) * i;
      const ring: [number, number, number][] = [];
      const segments = 64;
      for (let j = 0; j <= segments; j++) {
        const theta = (j / segments) * Math.PI * 2;
        ring.push([
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta),
        ]);
      }
      lines.push(ring);
    }
    return lines;
  }, [radius]);

  const lonLines = useMemo(() => {
    const lines: [number, number, number][][] = [];
    const lonCount = 10;
    const segments = 64;
    for (let i = 0; i < lonCount; i++) {
      const theta = (i / lonCount) * Math.PI * 2;
      const arc: [number, number, number][] = [];
      for (let j = 0; j <= segments; j++) {
        const phi = (j / segments) * Math.PI;
        arc.push([
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta),
        ]);
      }
      lines.push(arc);
    }
    return lines;
  }, [radius]);

  const equator = useMemo(() => ringPoints(radius, 72), [radius]);

  return (
    <group>
      {latLines.map((pts, i) => (
        <Line
          key={`lat-${i}`}
          points={pts}
          color={i % 2 === 0 ? BRIGHT_CYAN : SKY}
          transparent
          opacity={0.42}
          lineWidth={1.2}
          toneMapped={false}
        />
      ))}
      {lonLines.map((pts, i) => (
        <Line
          key={`lon-${i}`}
          points={pts}
          color={i % 2 === 0 ? CYAN : BLUE}
          transparent
          opacity={0.38}
          lineWidth={1}
          toneMapped={false}
        />
      ))}
      <Line
        points={equator}
        color={BRIGHT_CYAN}
        transparent
        opacity={0.65}
        lineWidth={1.5}
        toneMapped={false}
      />
    </group>
  );
}

/* ================================================================
   NetworkNodes — glowing nodes + pulsing connection lines
   ================================================================ */
function NetworkNodes({ radius = 1.1 }: { radius?: number }) {
  const nodes = useMemo(() => fibonacciSphere(26, radius), [radius]);

  const edges = useMemo(() => {
    const result: [number, number][] = [];
    const counts = new Array(nodes.length).fill(0);
    const threshold = radius * 0.62;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i][0] - nodes[j][0];
        const dy = nodes[i][1] - nodes[j][1];
        const dz = nodes[i][2] - nodes[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < threshold && counts[i] < 3 && counts[j] < 3) {
          result.push([i, j]);
          counts[i]++;
          counts[j]++;
        }
      }
    }
    return result;
  }, [nodes, radius]);

  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const glowRefs = useRef<(THREE.Mesh | null)[]>([]);
  const lineRefs = useRef<(THREE.Object3D | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    nodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.75 + Math.sin(t * 0.9 + i * 0.65) * 0.2;
    });
    glowRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.18 + Math.sin(t * 0.7 + i * 0.5) * 0.1;
      const scale = 1 + Math.sin(t * 0.8 + i) * 0.08;
      mesh.scale.setScalar(scale);
    });
    lineRefs.current.forEach((line, i) => {
      if (!line) return;
      const mesh = line as THREE.Mesh;
      const mat = mesh.material as THREE.Material & { opacity?: number };
      if (mat?.opacity !== undefined) {
        mat.opacity = 0.28 + Math.sin(t * 1.1 + i * 0.4) * 0.14;
      }
    });
  });

  return (
    <group>
      {edges.map(([a, b], i) => (
        <Line
          key={`ne-${i}`}
          ref={(el) => {
            lineRefs.current[i] = el;
          }}
          points={[nodes[a], nodes[b]]}
          color={i % 3 === 0 ? BRIGHT_CYAN : SKY}
          transparent
          opacity={0.35}
          lineWidth={1}
          toneMapped={false}
        />
      ))}
      {nodes.map((pos, i) => (
        <group key={`nn-${i}`} position={pos}>
          <mesh
            ref={(el) => {
              glowRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.11, 12, 12]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? CYAN : BLUE}
              transparent
              opacity={0.22}
              blending={ADD}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
          <mesh
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.038, 10, 10]} />
            <meshBasicMaterial
              color={i % 3 === 0 ? BRIGHT_CYAN : SKY}
              transparent
              opacity={0.9}
              blending={ADD}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ================================================================
   OrbitRings — subtle tilted rings around the globe
   ================================================================ */
function OrbitRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) ring1.current.rotation.z = t * 0.12;
    if (ring2.current) ring2.current.rotation.z = -t * 0.08;
    if (ring3.current) ring3.current.rotation.z = t * 0.06;
  });

  const ringMat = (color: string, opacity: number) => (
    <meshBasicMaterial
      color={color}
      transparent
      opacity={opacity}
      blending={ADD}
      depthWrite={false}
      toneMapped={false}
    />
  );

  return (
    <group>
      <mesh ref={ring1} rotation={[Math.PI / 2.4, 0.35, 0]}>
        <torusGeometry args={[1.48, 0.006, 16, 120]} />
        {ringMat(BRIGHT_CYAN, 0.45)}
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 2.8, -0.55, 0.4]}>
        <torusGeometry args={[1.62, 0.005, 16, 120]} />
        {ringMat(SKY, 0.32)}
      </mesh>
      <mesh ref={ring3} rotation={[Math.PI / 3.2, 0.25, -0.3]}>
        <torusGeometry args={[1.76, 0.004, 16, 120]} />
        {ringMat(BLUE, 0.22)}
      </mesh>
    </group>
  );
}

/* ================================================================
   FloatingParticles — bright particle cloud for depth
   ================================================================ */
function FloatingParticles() {
  const ref = useRef<PointsType>(null);
  const count = 140;

  const positions = useMemo(() => {
    const coords = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.55 + Math.random() * 1.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      coords[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      coords[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      coords[i * 3 + 2] = r * Math.cos(phi);
    }
    return coords;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.018;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.04;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        size={0.035}
        color={BRIGHT_CYAN}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        toneMapped={false}
        blending={ADD}
      />
    </Points>
  );
}

/* ================================================================
   AuraGlow — layered cyan aura behind the globe
   ================================================================ */
function AuraGlow() {
  return (
    <group position={[0, 0, -0.35]}>
      <mesh>
        <sphereGeometry args={[1.38, 32, 32]} />
        <meshBasicMaterial
          color={BRIGHT_CYAN}
          transparent
          opacity={0.14}
          blending={ADD}
          depthWrite={false}
          side={THREE.BackSide}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.62, 32, 32]} />
        <meshBasicMaterial
          color={CYAN}
          transparent
          opacity={0.09}
          blending={ADD}
          depthWrite={false}
          side={THREE.BackSide}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.92, 32, 32]} />
        <meshBasicMaterial
          color={DEEP_BLUE}
          transparent
          opacity={0.06}
          blending={ADD}
          depthWrite={false}
          side={THREE.BackSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ================================================================
   MouseParallax + SlowRotate
   ================================================================ */
function MouseParallax({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    target.current.x = state.pointer.y * 0.025;
    target.current.y = state.pointer.x * 0.025;
    if (groupRef.current) {
      groupRef.current.rotation.x = lerp(groupRef.current.rotation.x, target.current.x, 0.02);
      groupRef.current.rotation.y = lerp(groupRef.current.rotation.y, target.current.y, 0.02);
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

function SlowRotate({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y += 0.0022;
    groupRef.current.position.y = Math.sin(t * 0.28) * 0.05;
  });

  return <group ref={groupRef}>{children}</group>;
}

/* ================================================================
   Scene assembly
   ================================================================ */
function GlobeScene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 5]} intensity={1.2} color={BRIGHT_CYAN} />
      <pointLight position={[-3, -2, 4]} intensity={0.65} color={BLUE} />
      <pointLight position={[0, 0, -2]} intensity={0.4} color={SKY} />

      <AuraGlow />

      <MouseParallax>
        <OrbitRings />
        <FloatingParticles />
        <SlowRotate>
          <GlobeShell />
          <GlobeWireframe />
          <NetworkNodes />
        </SlowRotate>
      </MouseParallax>
    </>
  );
}

/**
 * Hero 3D — premium holographic globe with network nodes.
 * Lazy-loaded via dynamic import (no SSR).
 */
export function HeroAmbientScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.05, 2.85], fov: 36 }}
      dpr={[1, 1.75]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "transparent" }}
    >
      <GlobeScene />
    </Canvas>
  );
}
