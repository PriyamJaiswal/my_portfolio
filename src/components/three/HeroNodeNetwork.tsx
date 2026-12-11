"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme, type ThemeMode } from "@/components/ui/ThemeProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const NODE_COUNT = 34;
const PARTICLE_COUNT = 180;
const LINK_DISTANCE = 2.35;

/**
 * Deterministic PRNG so node topology stays consistent across renders.
 */
function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface NetworkSceneProps {
  theme: ThemeMode;
  reducedMotion: boolean;
}

function NetworkCluster({ theme, reducedMotion }: NetworkSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const palette = useMemo(() => {
    if (theme === "light") {
      return {
        primary: "#b84a27",
        secondary: "#b88235",
        lineOpacity: 0.24,
        nodeOpacity: 0.8,
      };
    }
    if (theme === "dim") {
      return {
        primary: "#e07a54",
        secondary: "#f0c37e",
        lineOpacity: 0.24,
        nodeOpacity: 0.88,
      };
    }
    return {
      primary: "#d96b43",
      secondary: "#eab66c",
      lineOpacity: 0.26,
      nodeOpacity: 0.92,
    };
  }, [theme]);

  // Build distributed microservices node positions and edge connections once
  const { nodePositions, linePositions, particlePositions } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.2 + seededValue(i + 1) * 1.65;
      nodes.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi) * 0.82,
          radius * Math.sin(phi) * Math.sin(theta)
        )
      );
    }

    const nodeCoords = new Float32Array(NODE_COUNT * 3);
    nodes.forEach((n, idx) => {
      nodeCoords[idx * 3] = n.x;
      nodeCoords[idx * 3 + 1] = n.y;
      nodeCoords[idx * 3 + 2] = n.z;
    });

    const segments: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < LINK_DISTANCE) {
          segments.push(nodes[i].x, nodes[i].y, nodes[i].z);
          segments.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    const particles = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles[i * 3] = (seededValue(i * 3 + 11) - 0.5) * 13;
      particles[i * 3 + 1] = (seededValue(i * 3 + 23) - 0.5) * 8;
      particles[i * 3 + 2] = (seededValue(i * 3 + 37) - 0.5) * 8;
    }

    return {
      nodePositions: nodeCoords,
      linePositions: new Float32Array(segments),
      particlePositions: particles,
    };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      const targetX = state.pointer.y * 0.16;
      const targetZ = -state.pointer.x * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.04
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        targetZ,
        0.04
      );
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.02;
    }
  });

  return (
    <>
      <group ref={groupRef} position={[2.2, 0.15, 0]}>
        {/* Inter-service connection mesh */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[linePositions, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={palette.primary}
            transparent
            opacity={palette.lineOpacity}
          />
        </lineSegments>

        {/* Service nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[nodePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color={palette.primary}
            size={0.11}
            sizeAttenuation
            transparent
            opacity={palette.nodeOpacity}
          />
        </points>

        {/* Inner wireframe core hinting at distributed cluster topology */}
        <mesh rotation={[0.4, 0.6, 0]}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshBasicMaterial
            color={palette.secondary}
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>
      </group>

      {/* Ambient background telemetry particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={palette.secondary}
          size={0.04}
          sizeAttenuation
          transparent
          opacity={0.45}
        />
      </points>
    </>
  );
}

/**
 * Interactive 3D node-network backdrop built with React Three Fiber.
 */
export default function HeroNodeNetwork() {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Soft radial aura behind 3D cluster */}
      <div
        className="absolute -right-24 top-1/4 h-[34rem] w-[34rem] rounded-full blur-[120px]"
        style={{ background: "var(--accent-glow)" }}
      />
      <div
        className="absolute -left-24 bottom-10 h-[28rem] w-[28rem] rounded-full blur-[130px]"
        style={{ background: "var(--accent-glow-secondary)" }}
      />

      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7.2], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reducedMotion ? "demand" : "always"}
        className="h-full w-full opacity-90"
      >
        <NetworkCluster theme={theme} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
