import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { StairElement } from '../../types';

interface Stairs3DProps {
  stairs: StairElement;
}

export function Stairs3D({ stairs }: Stairs3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Animate stairs when they first appear
  useFrame((state) => {
    if (groupRef.current) {
      const elapsed = state.clock.elapsedTime;
      // Subtle breathing animation
      const scale = 1 + Math.sin(elapsed * 2) * 0.02;
      groupRef.current.scale.setScalar(scale);
    }
  });

  const { x, y, width, depth, fromFloor, toFloor } = stairs;

  // Stairs go from one floor to the next, each floor is 3 units apart vertically
  const floorHeight = 3;
  const fromY = fromFloor * floorHeight;
  const toY = toFloor * floorHeight;
  const totalHeight = toY - fromY;

  // Number of steps based on height
  const numSteps = Math.max(4, Math.floor(totalHeight * 2));
  const stepHeight = totalHeight / numSteps;
  const stepDepth = depth / numSteps;

  // Stair color - matches the terracotta accent
  const stairColor = '#C67B4E';
  const stairDarkColor = '#A85D3A';

  return (
    <group ref={groupRef} position={[x + width / 2, fromY, y + depth / 2]}>
      {/* Stair stringer - side rail */}
      <mesh position={[-width / 2 - 0.1, totalHeight / 2, 0]}>
        <boxGeometry args={[0.1, totalHeight + 0.5, depth]} />
        <meshStandardMaterial color={stairDarkColor} roughness={0.8} />
      </mesh>
      <mesh position={[width / 2 + 0.1, totalHeight / 2, 0]}>
        <boxGeometry args={[0.1, totalHeight + 0.5, depth]} />
        <meshStandardMaterial color={stairDarkColor} roughness={0.8} />
      </mesh>

      {/* Steps */}
      {Array.from({ length: numSteps }).map((_, i) => {
        const stepY = i * stepHeight + stepHeight / 2;
        const stepZ = -depth / 2 + (i * stepDepth) + stepDepth / 2;

        return (
          <group key={i} position={[0, stepY, stepZ]}>
            {/* Step tread */}
            <mesh position={[0, -stepHeight / 2, 0]}>
              <boxGeometry args={[width, stepHeight * 0.5, stepDepth]} />
              <meshStandardMaterial color={stairColor} roughness={0.7} />
            </mesh>

            {/* Step riser */}
            <mesh position={[0, stepHeight / 2, stepDepth / 2]}>
              <boxGeometry args={[width, stepHeight * 0.5, 0.05]} />
              <meshStandardMaterial color={stairDarkColor} roughness={0.8} />
            </mesh>

            {/* Nosing (front edge of tread) */}
            <mesh position={[0, -stepHeight / 2, stepDepth / 2]}>
              <boxGeometry args={[width, stepHeight * 0.6, 0.08]} />
              <meshStandardMaterial color={stairColor} roughness={0.5} emissive={stairColor} emissiveIntensity={0.1} />
            </mesh>
          </group>
        );
      })}

      {/* Top landing */}
      <mesh position={[0, totalHeight, 0]}>
        <boxGeometry args={[width, 0.2, depth * 0.8]} />
        <meshStandardMaterial color={stairColor} roughness={0.7} />
      </mesh>

      {/* Directional indicator - arrow pointing up */}
      <mesh position={[0, totalHeight + 0.5, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.3, 0.5, 4]} />
        <meshStandardMaterial color="#2D5A3D" emissive="#2D5A3D" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}
