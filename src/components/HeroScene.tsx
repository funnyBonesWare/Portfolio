import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import type { Mesh } from "three";
import { MathUtils } from "three";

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

/**
 * Smooth pointer-follow camera. Slow, damped, never jumpy.
 */
function CameraRig({ reduced }: { reduced: boolean }) {
  const { camera, pointer } = useThree();
  useFrame((_, delta) => {
    if (reduced) return;
    const targetX = pointer.x * 0.6;
    const targetY = pointer.y * 0.35;
    camera.position.x = MathUtils.damp(camera.position.x, targetX, 1.2, delta);
    camera.position.y = MathUtils.damp(camera.position.y, targetY, 1.2, delta);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/**
 * Hero blob — high-poly sphere with smooth organic distortion.
 * Heavy emissive + metal/roughness balance gives the iridescent feel.
 */
function HeroBlob({ reduced }: { reduced: boolean }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current || reduced) return;
    ref.current.rotation.y += delta * 0.12;
    ref.current.rotation.x += delta * 0.04;
  });

  return (
    <Float
      speed={reduced ? 0 : 0.8}
      rotationIntensity={reduced ? 0 : 0.2}
      floatIntensity={reduced ? 0 : 0.6}
    >
      <mesh ref={ref} scale={1.55}>
        <sphereGeometry args={[1, 128, 128]} />
        <MeshDistortMaterial
          color="#0d3b2e"
          emissive="#2dd4a8"
          emissiveIntensity={0.55}
          roughness={0.18}
          metalness={0.85}
          distort={reduced ? 0.15 : 0.42}
          speed={reduced ? 0 : 1.1}
        />
      </mesh>
    </Float>
  );
}

/**
 * Soft companion orb — out of focus, adds depth.
 */
function GlowOrb({ reduced }: { reduced: boolean }) {
  const ref = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    if (reduced) return;
    const t = state.clock.elapsedTime;
    ref.current.position.x = Math.sin(t * 0.3) * 2.4;
    ref.current.position.y = Math.cos(t * 0.25) * 1.4;
    ref.current.position.z = -1.5 + Math.sin(t * 0.4) * 0.6;
    ref.current.rotation.y += delta * 0.08;
  });

  return (
    <mesh ref={ref} position={[2, 1, -1.5]} scale={0.55}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        color="#73ffb8"
        emissive="#73ffb8"
        emissiveIntensity={1.5}
        roughness={0.4}
        metalness={0.2}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

export default function HeroScene() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Pause render when offscreen
  const [visible, setVisible] = useState(true);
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
  const frameloop = !visible ? "demand" : "always";

  return (
    <div ref={containerRef} className="absolute inset-0">
      {/* Soft radial backdrop glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 60% 50%, oklch(0.82 0.18 165 / 0.18), transparent 70%)",
        }}
      />
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 5], fov: 38 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop={frameloop}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <CameraRig reduced={reduced} />
          {/* Lighting setup — key + rim + fill */}
          <ambientLight intensity={0.35} />
          <directionalLight
            position={[3, 4, 5]}
            intensity={1.6}
            color="#a8ffd6"
          />
          <directionalLight
            position={[-4, -2, -3]}
            intensity={0.9}
            color="#4f46e5"
          />
          <pointLight position={[0, 0, 2.5]} intensity={0.6} color="#2dd4a8" />

          <HeroBlob reduced={reduced} />
          <GlowOrb reduced={reduced} />

          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
