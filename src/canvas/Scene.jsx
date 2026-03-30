import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function FloatingBox() {
  return (
    <Float speed={4} rotationIntensity={15} floatIntensity={26}>
      <mesh>
        <boxGeometry args={[2, 6, 4]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [6, 6, 6] }}>
      <ambientLight intensity={0.05} />
      <directionalLight position={[2, 6, 2]} />

      <FloatingBox />

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}
