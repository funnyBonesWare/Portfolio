import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Stars } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { Group, Mesh, Points } from "three";
import * as THREE from "three";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

function Knot({ reduced }: { reduced: boolean }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current || reduced) return;
    ref.current.rotation.x += delta * 0.15;
    ref.current.rotation.y += delta * 0.2;
  });

  return (
    <Float
      speed={reduced ? 0 : 1.2}
      rotationIntensity={reduced ? 0 : 0.6}
      floatIntensity={reduced ? 0 : 1.4}
    >
      <mesh ref={ref} scale={1.35}>
        <torusKnotGeometry args={[1, 0.32, 180, 28]} />
        <MeshDistortMaterial
          color="#2dd4a8"
          emissive="#0a4d3a"
          emissiveIntensity={0.4}
          roughness={0.25}
          metalness={0.7}
          distort={reduced ? 0 : 0.35}
          speed={reduced ? 0 : 1.4}
        />
      </mesh>
    </Float>
  );
}

function WireSphere({ reduced }: { reduced: boolean }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current || reduced) return;
    ref.current.rotation.y -= delta * 0.08;
    ref.current.rotation.x += delta * 0.04;
  });
  return (
    <mesh ref={ref} scale={2.8}>
      <icosahedronGeometry args={[1, 2]} />
      <meshBasicMaterial color="#1b4332" wireframe transparent opacity={0.35} />
    </mesh>
  );
}

function FloatingCubes({ reduced }: { reduced: boolean }) {
  const group = useRef<Group>(null);
  const cubes = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => ({
        position: [
          Math.cos((i / 8) * Math.PI * 2) * 2.6,
          Math.sin((i / 8) * Math.PI * 2) * 1.4,
          Math.sin(i) * 1.2,
        ] as [number, number, number],
        scale: 0.12 + (i % 3) * 0.05,
        speed: 0.3 + (i % 4) * 0.15,
      })),
    [],
  );

  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y += delta * 0.05;
  });

  return (
    <group ref={group}>
      {cubes.map((c, i) => (
        <Float key={i} speed={reduced ? 0 : c.speed} floatIntensity={reduced ? 0 : 0.8}>
          <mesh position={c.position} scale={c.scale}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#73ffb8"
              emissive="#2dd4a8"
              emissiveIntensity={0.5}
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Particles({ count, reduced }: { count: number; reduced: boolean }) {
  const ref = useRef<Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current || reduced) return;
    ref.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#73ffb8"
        size={0.025}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [visible, setVisible] = useState(true);

  // Pause render when offscreen
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const dpr: [number, number] = isMobile ? [1, 1.5] : [1, 2];
  const particleCount = isMobile ? 120 : 350;
  const frameloop = !visible || reduced ? "demand" : "always";

  return (
    <div ref={containerRef} className="absolute inset-0">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        frameloop={frameloop}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1.1} color="#73ffb8" />
          <directionalLight position={[-5, -3, -2]} intensity={0.6} color="#4f46e5" />
          <pointLight position={[0, 0, 3]} intensity={0.8} color="#2dd4a8" />
          <WireSphere reduced={reduced} />
          <Knot reduced={reduced} />
          {!isMobile && <FloatingCubes reduced={reduced} />}
          <Particles count={particleCount} reduced={reduced} />
          {!isMobile && (
            <Stars
              radius={20}
              depth={30}
              count={reduced ? 200 : 800}
              factor={2}
              fade
              speed={reduced ? 0 : 0.5}
            />
          )}
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
}
