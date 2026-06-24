import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function Knot() {
  const ref = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.15;
    ref.current.rotation.y += delta * 0.2;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh ref={ref} scale={1.35}>
        <torusKnotGeometry args={[1, 0.32, 220, 32]} />
        <MeshDistortMaterial
          color="#2dd4a8"
          emissive="#0a4d3a"
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.65}
          distort={0.35}
          speed={1.4}
        />
      </mesh>
    </Float>
  );
}

function WireSphere() {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y -= delta * 0.08;
    ref.current.rotation.x += delta * 0.04;
  });
  return (
    <mesh ref={ref} scale={2.6}>
      <icosahedronGeometry args={[1, 2]} />
      <meshBasicMaterial color="#1b4332" wireframe transparent opacity={0.35} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1.1} color="#73ffb8" />
          <directionalLight position={[-5, -3, -2]} intensity={0.6} color="#4f46e5" />
          <WireSphere />
          <Knot />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
}
