import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Edges, Line } from '@react-three/drei';
import * as THREE from 'three';

function ArchitecturalTowers() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Subtle gold protection perimeter path points
  const perimeterPts = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const r = 3.2;
    const count = 96;
    for (let i = 0; i <= count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, -1.18, Math.sin(a) * r));
    }
    return pts;
  }, []);

  // Low-count refined ambient gold particles (60fps safe)
  const particlePositions = useMemo(() => {
    const n = 90;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.8 + Math.random() * 4.4;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = -1.2 + Math.random() * 4.8;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.14) * 0.14 + 0.38;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.08;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.028;
    }
  });

  const towers: { pos: [number, number, number]; size: [number, number, number]; opacity: number }[] = [
    { pos: [0, 0.35, 0], size: [1.35, 3.1, 1.35], opacity: 0.34 },
    { pos: [-1.45, -0.15, -0.75], size: [1.05, 2.1, 1.05], opacity: 0.25 },
    { pos: [1.3, -0.35, -0.6], size: [0.95, 1.7, 0.95], opacity: 0.24 },
    { pos: [0.75, -0.6, 1.25], size: [0.85, 1.2, 0.85], opacity: 0.22 },
    { pos: [-0.85, -0.7, 1.05], size: [0.7, 1.0, 0.7], opacity: 0.2 },
  ];

  return (
    <group ref={groupRef} position={[1.15, -0.15, 0]}>
      {/* Commercial architectural towers */}
      {towers.map((tower, idx) => (
        <mesh key={idx} position={tower.pos}>
          <boxGeometry args={tower.size} />
          <meshStandardMaterial
            color="#0B2E59"
            metalness={0.6}
            roughness={0.3}
            transparent
            opacity={tower.opacity}
          />
          <Edges
            threshold={15}
            color={idx === 0 ? '#F0B32A' : '#3A82C4'}
          />
        </mesh>
      ))}

      {/* Inner gold floor accent lines on primary tower */}
      {[-0.65, -0.15, 0.35, 0.85, 1.35].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[1.38, 0.015, 1.38]} />
          <meshBasicMaterial color="#F0B32A" transparent opacity={0.45} />
        </mesh>
      ))}

      {/* Rotating gold protection rings */}
      <mesh ref={ring1Ref} position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.35, 2.385, 96]} />
        <meshBasicMaterial color="#F0B32A" side={THREE.DoubleSide} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0.45, 0]} rotation={[Math.PI / 2.25, 0.12, 0]}>
        <ringGeometry args={[2.8, 2.825, 96]} />
        <meshBasicMaterial color="#4B92D4" side={THREE.DoubleSide} transparent opacity={0.32} />
      </mesh>

      {/* Outer perimeter spline */}
      <Line
        points={perimeterPts}
        color="#F0B32A"
        lineWidth={1.2}
        transparent
        opacity={0.45}
      />

      {/* Architectural grid floor */}
      <gridHelper
        args={[16, 20, '#F0B32A', '#1867A8']}
        position={[0, -1.2, 0]}
        material-transparent
        material-opacity={0.2}
      />

      {/* Restrained gold particle field */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#F5C758"
          size={0.045}
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    target.set(pointer.x * 0.55, 1.35 + pointer.y * 0.28, 7.6);
    camera.position.lerp(target, 0.04);
    camera.lookAt(0.45, 0.05, 0);
  });

  return null;
}

export default function HeroProtectionGridScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.35, 7.6], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <fog attach="fog" args={['#021636', 6, 17]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 8, 5]} intensity={1.1} color="#F5C758" />
      <pointLight position={[-4, 3, 2]} intensity={0.9} color="#3B82C4" />
      <ArchitecturalTowers />
      <CameraRig />
    </Canvas>
  );
}
