import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, MeshDistortMaterial, Torus, Sphere } from '@react-three/drei';

function AnimatedBlob() {
  const ref = useRef<any>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.getElapsedTime() * 0.15;
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={ref} position={[-4, 1, 0]}>
        <icosahedronGeometry args={[1.4, 4]} />
        <MeshDistortMaterial color="#a855f7" emissive="#ec4899" emissiveIntensity={0.4} distort={0.5} speed={2} />
      </mesh>
    </Float>
  );
}

function FloatingTorus() {
  const ref = useRef<any>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.getElapsedTime() * 0.3;
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={3}>
      <Torus ref={ref} args={[1.2, 0.3, 16, 60]} position={[4, -1, -2]}>
        <meshStandardMaterial color="#ec4899" emissive="#a855f7" emissiveIntensity={0.5} wireframe />
      </Torus>
    </Float>
  );
}

function GlowSphere() {
  const ref = useRef<any>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    }
  });
  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={ref} args={[0.8, 32, 32]} position={[3, 2.5, -1]}>
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.6} />
      </Sphere>
    </Float>
  );
}

function SmallSphere({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <Float speed={4} rotationIntensity={2} floatIntensity={3}>
      <Sphere args={[0.25, 16, 16]} position={position}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
      </Sphere>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#ec4899" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#a855f7" />
        <pointLight position={[0, 5, 5]} intensity={0.8} color="#f59e0b" />
        <Stars radius={80} depth={50} count={3000} factor={4} saturation={0.5} fade speed={1} />
        <AnimatedBlob />
        <FloatingTorus />
        <GlowSphere />
        <SmallSphere position={[-2, -2, 1]} color="#6366f1" />
        <SmallSphere position={[2, -2.5, 0]} color="#ec4899" />
        <SmallSphere position={[-3, 2, -1]} color="#f59e0b" />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-[#07010f]/80 via-[#0a0118]/60 to-[#07010f]/90" />
    </div>
  );
}
