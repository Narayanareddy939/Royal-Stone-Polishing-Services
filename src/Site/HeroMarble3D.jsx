import { Suspense, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

function Orb() {
  const ref = useRef();
  const tex = useLoader(THREE.TextureLoader, "/images/tex-carrara-sm.webp");
  tex.colorSpace = THREE.SRGBColorSpace;
  useFrame((state, dt) => {
    const m = ref.current;
    if (!m) return;
    m.rotation.y += dt * 0.12;
    m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, -state.pointer.y * 0.35, 0.04);
    m.rotation.z = THREE.MathUtils.lerp(m.rotation.z, state.pointer.x * 0.15, 0.04);
    m.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.2, 64, 64]} />
      <meshPhysicalMaterial map={tex} roughness={0.22} clearcoat={1} clearcoatRoughness={0.05} sheen={0.2} />
    </mesh>
  );
}

function Ring() {
  const ref = useRef();
  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.z += dt * 0.08;
    ref.current.rotation.x = 1.25 + state.pointer.y * 0.1;
  });
  return (
    <mesh ref={ref} rotation={[1.25, 0.2, 0]}>
      <torusGeometry args={[1.75, 0.012, 12, 128]} />
      <meshStandardMaterial color="#B99A62" metalness={1} roughness={0.25} />
    </mesh>
  );
}

function Light() {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, state.pointer.x * 4, 0.06);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, state.pointer.y * 3, 0.06);
  });
  return <pointLight ref={ref} position={[2, 2, 3]} intensity={18} color="#FFF4DE" />;
}

export default function HeroMarble3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.4], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      eventSource={document.getElementById("root")}
      eventPrefix="client"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[-3, 3, 4]} intensity={1.6} />
      <pointLight position={[-3, -2, 1]} intensity={10} color="#B99A62" />
      <Light />
      <Suspense fallback={null}>
        <Orb />
      </Suspense>
      <Ring />
    </Canvas>
  );
}
