import { useMemo } from "react";
import { Instance, Instances } from "@react-three/drei";

interface LegoStudsProps {
  width: number; // Width in Lego units (studs)
  depth: number; // Depth in Lego units (studs)
  color: string;
  transparent?: boolean;
  opacity?: number;
}

const STUD_RADIUS = 0.35;
const STUD_HEIGHT = 0.2;
const STUD_SPACING = 1.0;

export function LegoStuds({ width, depth, color, transparent = false, opacity = 1 }: LegoStudsProps) {
  const studPositions = useMemo(() => {
    const positions = [];
    // Centering logic:
    // If width is 1, pos is 0.
    // If width is 2, pos is -0.5, 0.5 (spacing 1)

    for (let x = 0; x < width; x++) {
      for (let z = 0; z < depth; z++) {
        positions.push({
          x: (x - (width - 1) / 2) * STUD_SPACING,
          y: 0,
          z: (z - (depth - 1) / 2) * STUD_SPACING,
        });
      }
    }
    return positions;
  }, [width, depth]);

  return (
    <Instances range={studPositions.length}>
      <cylinderGeometry args={[STUD_RADIUS, STUD_RADIUS, STUD_HEIGHT, 16]} />
      <meshStandardMaterial
        color={color}
        roughness={0.2}
        metalness={0.1}
        transparent={transparent}
        opacity={opacity}
      />
      {studPositions.map((pos, i) => (
        <Instance key={i} position={[pos.x, pos.y + STUD_HEIGHT / 2, pos.z]} />
      ))}
    </Instances>
  );
}
