import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export type BuildingSystemKey =
  | 'electrical'
  | 'plumbing'
  | 'pumps'
  | 'stp'
  | 'building'
  | 'preventive';

interface SlabDef {
  key: BuildingSystemKey;
  baseY: number;
  height: number;
  size: [number, number];
  accent: string;
}

const SLABS: SlabDef[] = [
  { key: 'stp', baseY: -1.55, height: 0.38, size: [3.2, 3.2], accent: '#2596BE' },
  { key: 'pumps', baseY: -0.95, height: 0.38, size: [2.85, 2.85], accent: '#3B82C4' },
  { key: 'plumbing', baseY: -0.35, height: 0.38, size: [2.65, 2.65], accent: '#1867A8' },
  { key: 'electrical', baseY: 0.25, height: 0.38, size: [2.65, 2.65], accent: '#F0B32A' },
  { key: 'building', baseY: 0.85, height: 0.42, size: [2.65, 2.65], accent: '#CBD5E1' },
  { key: 'preventive', baseY: 1.48, height: 0.22, size: [2.75, 2.75], accent: '#F5C758' },
];

function BuildingSlab({
  slab,
  activeKey,
  onSelect,
}: {
  slab: SlabDef;
  activeKey: BuildingSystemKey;
  onSelect: (k: BuildingSystemKey) => void;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const isActive = activeKey === slab.key;
  const isAll = activeKey === 'preventive';

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetY =
      slab.baseY +
      (isAll ? (SLABS.indexOf(slab) - 2.5) * 0.14 : isActive ? 0.38 : 0) +
      Math.sin(t * 1.4 + SLABS.indexOf(slab) * 0.6) * (isActive ? 0.04 : 0.012);
    const targetX = isActive && !isAll ? 0.35 : 0;
    const targetScale = isActive ? 1.07 : 1;

    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY,
      delta * 6,
    );
    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      targetX,
      delta * 6,
    );
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, delta * 6),
    );
  });

  const color = isActive ? '#F0B32A' : isAll ? '#1E5B94' : '#0B2E59';
  const emissive = isActive ? '#C98E0E' : '#000000';

  return (
    <group
      ref={meshRef}
      position={[0, slab.baseY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(slab.key);
      }}
    >
      <mesh>
        <boxGeometry args={[slab.size[0], slab.height, slab.size[1]]} />
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={isActive ? 0.42 : 0}
          metalness={0.45}
          roughness={0.35}
          transparent
          opacity={isActive ? 0.94 : isAll ? 0.78 : 0.56}
        />
        <Edges
          threshold={15}
          color={isActive ? '#FFFFFF' : isAll ? '#F0B32A' : slab.accent}
        />
      </mesh>

      {/* Architectural core pillar hint */}
      <mesh position={[0, slab.height / 2 + 0.01, 0]}>
        <boxGeometry args={[slab.size[0] * 0.42, 0.02, slab.size[1] * 0.42]} />
        <meshBasicMaterial
          color={isActive ? '#FFFFFF' : slab.accent}
          transparent
          opacity={isActive ? 0.85 : 0.35}
        />
      </mesh>
    </group>
  );
}

function FacilityStack({
  activeKey,
  onSelect,
}: {
  activeKey: BuildingSystemKey;
  onSelect: (k: BuildingSystemKey) => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (rootRef.current) {
      rootRef.current.rotation.y = 0.65 + Math.sin(state.clock.getElapsedTime() * 0.25) * 0.08;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.05, 0]}>
      {/* Vertical utility riser shafts */}
      {[-0.85, 0.85].map((x) => (
        <mesh key={x} position={[x, -0.05, -0.85]}>
          <cylinderGeometry args={[0.045, 0.045, 3.3, 12]} />
          <meshStandardMaterial
            color={activeKey === 'plumbing' || activeKey === 'electrical' ? '#F0B32A' : '#3B82C4'}
            emissive={activeKey === 'plumbing' || activeKey === 'electrical' ? '#C98E0E' : '#000000'}
            emissiveIntensity={0.4}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}

      {SLABS.map((slab) => (
        <BuildingSlab
          key={slab.key}
          slab={slab}
          activeKey={activeKey}
          onSelect={onSelect}
        />
      ))}

      <gridHelper
        args={[8, 12, '#F0B32A', '#1867A8']}
        position={[0, -1.9, 0]}
        material-transparent
        material-opacity={0.22}
      />
    </group>
  );
}

export default function FacilitySystemsScene({
  activeKey,
  onSelect,
}: {
  activeKey: BuildingSystemKey;
  onSelect: (k: BuildingSystemKey) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [4.8, 3.1, 5.2], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 8, 5]} intensity={1.3} color="#FFF4D6" />
      <pointLight position={[-4, 2, -2]} intensity={0.8} color="#3B82C4" />
      <FacilityStack activeKey={activeKey} onSelect={onSelect} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI / 2.1}
        minPolarAngle={Math.PI / 4}
      />
    </Canvas>
  );
}
