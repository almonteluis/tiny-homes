import { LegoStuds } from "./LegoStuds";

interface LegoBrickProps {
  /** Width in grid units (1 unit = 1 stud spacing) */
  width?: number;
  /** Height in grid units */
  height?: number;
  /** Depth in grid units */
  depth?: number;
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  /** Whether to show studs on top */
  hasStuds?: boolean;
  transparent?: boolean;
  opacity?: number;
}

export function LegoBrick({
  width = 1,
  height = 1,
  depth = 1,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  hasStuds = true,
  transparent = false,
  opacity = 1,
}: LegoBrickProps) {
  const studCountX = Math.max(1, Math.round(width));
  const studCountZ = Math.max(1, Math.round(depth));

  return (
    <group
      position={position}
      rotation={rotation ? [rotation[0], rotation[1], rotation[2]] : [0, 0, 0]}
    >
      {/* Main Brick Body */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.1}
          transparent={transparent}
          opacity={opacity}
        />
      </mesh>

      {/* Studs */}
      {hasStuds && (
        <group position={[0, height, 0]}>
          {/* We need to pass integer counts for studs */}
          <LegoStuds width={studCountX} depth={studCountZ} color={color} transparent={transparent} opacity={opacity} />
        </group>
      )}
    </group>
  );
}
