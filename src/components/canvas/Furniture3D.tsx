import { useRef, useState, Suspense } from "react";
import { ThreeEvent, useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { FurnitureItem } from "../../types";
import { getFurnitureDefinition } from "../../constants/furniture";
import { useSelectionStore } from "../../stores/selectionStore";
import { useToolStore } from "../../stores/toolStore";
import { useDesignStore } from "../../stores/designStore";
import { colors } from "../../constants/colors";
// import { Particles } from "./Particles";
import { LegoBrick } from "./LegoBrick";

interface Furniture3DProps {
  item: FurnitureItem;
}

function LODModel({
  item,
  definition,
}: {
  item: FurnitureItem;
  definition: ReturnType<typeof getFurnitureDefinition>;
}) {
  if (!definition) return null;

  const groupRef = useRef<THREE.Group>(null);
  const [lodLevel, setLodLevel] = useState(0);
  const { camera } = useThree();

  // Update LOD level based on distance
  useFrame(() => {
    if (!groupRef.current) return;

    const distance = camera.position.distanceTo(groupRef.current.position);
    let newLevel = 0;

    // LOD thresholds: high (0-15), medium (15-30), low (30+)
    if (distance > 30) {
      newLevel = 2;
    } else if (distance > 15) {
      newLevel = 1;
    }

    if (newLevel !== lodLevel) {
      setLodLevel(newLevel);
    }
  });

  return (
    <group ref={groupRef}>
      {/* For Lego Mode we force PrimitiveModel (Lego Brick style) to ignore OBJs */}
      <PrimitiveModel item={item} definition={definition} />
    </group>
  );
}

// Fallback primitive for items without OBJ models
function PrimitiveModel({
  item,
  definition,
}: {
  item: FurnitureItem;
  definition: ReturnType<typeof getFurnitureDefinition>;
}) {
  if (!definition) return null;

  const width =
    item.rotation % 180 === 0 ? definition.width : definition.height;
  const depth =
    item.rotation % 180 === 0 ? definition.height : definition.width;
  const height = definition.modelHeight;

  return (
    <group>
      {/* Main body using LegoBrick */}
      <LegoBrick
        width={width}
        height={height}
        depth={depth}
        color={definition.color}
        position={[0, 0, 0]}
      />

      {item.type === "bed-single" || item.type === "bed-double" ? (
        // Pillow represented as white bricks
        <LegoBrick
          width={width * 0.7}
          height={0.2}
          depth={0.6}
          color="#FFFFFF"
          position={[0, height, -depth / 2 + 0.4]}
          hasStuds={false}
        />
      ) : null}

      {item.type === "stove" ? (
        // Burners
        <group position={[0, height, 0]}>
          <mesh position={[-0.3, 0.05, -0.3]}>
            <cylinderGeometry args={[0.2, 0.2, 0.05, 16]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
          <mesh position={[0.3, 0.05, -0.3]}>
            <cylinderGeometry args={[0.2, 0.2, 0.05, 16]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
        </group>
      ) : null}

      {item.type === "fridge" ? (
        // Handle
        <mesh position={[width / 2 - 0.05, height * 0.6, 0]}>
          <boxGeometry args={[0.05, 0.4, 0.08]} />
          <meshStandardMaterial color="#888888" />
        </mesh>
      ) : null}
    </group>
  );
}

// Loading fallback with enhanced visual feedback
function LoadingFallback({
  item,
  definition,
}: {
  item: FurnitureItem;
  definition: ReturnType<typeof getFurnitureDefinition>;
}) {
  if (!definition) return null;

  const width =
    item.rotation % 180 === 0 ? definition.width : definition.height;
  const depth =
    item.rotation % 180 === 0 ? definition.height : definition.width;
  const height = definition.modelHeight;

  // Create a more visible loading indicator with wireframe effect
  return (
    <group>
      {/* Semi-transparent base */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width * 0.8, height, depth * 0.8]} />
        <meshStandardMaterial
          color={definition.color}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Wireframe outline for visibility */}
      <lineSegments position={[0, height / 2, 0]}>
        <edgesGeometry
          args={[
            new THREE.BoxGeometry(width * 0.85, height + 0.05, depth * 0.85),
          ]}
        />
        <lineBasicMaterial color={definition.color} transparent opacity={0.6} />
      </lineSegments>

      {/* Loading indicator ring on top */}
      <mesh position={[0, height + 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.15, 0.2, 32]} />
        <meshBasicMaterial color={definition.color} transparent opacity={0.8} />
      </mesh>

      {/* Inner loading dot */}
      <mesh position={[0, height + 0.25, 0]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color={definition.color} />
      </mesh>
    </group>
  );
}

// Selection outline
function SelectionOutline({
  width,
  depth,
  height,
}: {
  width: number;
  depth: number;
  height: number;
}) {
  return (
    <lineSegments position={[0, height / 2, 0]}>
      <edgesGeometry
        args={[new THREE.BoxGeometry(width + 0.1, height + 0.1, depth + 0.1)]}
      />
      <lineBasicMaterial color={colors.primary} linewidth={2} />
    </lineSegments>
  );
}

export function Furniture3D({ item }: Furniture3DProps) {
  const definition = getFurnitureDefinition(item.type);
  const {
    selectedFurnitureId,
    selectFurniture,
    startDragging,
    stopDragging,
    isDragging,
  } = useSelectionStore();
  const { currentTool } = useToolStore();
  const { updateFurniture, removeFurniture, gridWidth, gridHeight } =
    useDesignStore();

  const groupRef = useRef<THREE.Group>(null);
  const isSelected = selectedFurnitureId === item.id;

  // Particle effects state
  // const [showPlacementParticles, setShowPlacementParticles] = useState(false);
  // const [particlePosition, setParticlePosition] = useState<
  //   [number, number, number]
  // >([0, 0, 0]);
  const wasDraggingRef = useRef(false);

  if (!definition) return null;

  const width =
    item.rotation % 180 === 0 ? definition.width : definition.height;
  const depth =
    item.rotation % 180 === 0 ? definition.height : definition.width;
  const height = definition.modelHeight;

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();

    if (currentTool === "select" || currentTool === "furniture") {
      selectFurniture(item.id);

      // Calculate offset from item center to click point
      const itemCenterX = item.x + width / 2;
      const itemCenterZ = item.y + depth / 2;
      const offsetX = e.point.x - itemCenterX;
      const offsetZ = e.point.z - itemCenterZ;

      startDragging(offsetX, offsetZ);
      wasDraggingRef.current = false;
    } else if (currentTool === "erase") {
      // Show particles on removal
      // setParticlePosition([item.x + width / 2, 0.5, item.y + depth / 2]);
      // setShowPlacementParticles(true);
      // setTimeout(() => setShowPlacementParticles(false), 100);
      removeFurniture(item.id);
    }
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!isDragging || !isSelected) return;

    e.stopPropagation();

    // Mark that dragging has occurred (moved from initial position)
    wasDraggingRef.current = true;

    const { dragOffset } = useSelectionStore.getState();

    // Calculate new position, snapped to grid
    let newX = Math.round(e.point.x - dragOffset.x - width / 2);
    let newY = Math.round(e.point.z - dragOffset.z - depth / 2);

    // Clamp to grid bounds
    newX = Math.max(0, Math.min(gridWidth - width, newX));
    newY = Math.max(0, Math.min(gridHeight - depth, newY));

    if (newX !== item.x || newY !== item.y) {
      updateFurniture(item.id, { x: newX, y: newY });
    }
  };

  const handlePointerUp = () => {
    // Trigger particles when dropping after a drag
    if (wasDraggingRef.current) {
      setParticlePosition([item.x + width / 2, 0.5, item.y + depth / 2]);
      setShowPlacementParticles(true);
      setTimeout(() => setShowPlacementParticles(false), 100);
    }
    stopDragging();
  };

  // Double-click to rotate
  const handleDoubleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (currentTool === "select" || currentTool === "furniture") {
      const newRotation = (item.rotation + 90) % 360;
      updateFurniture(item.id, { rotation: newRotation });
    }
  };

  return (
    <group
      ref={groupRef}
      position={[item.x + width / 2, 0, item.y + depth / 2]}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onDoubleClick={handleDoubleClick}
    >
      {/* Placement/drop particles */}
      {showPlacementParticles && (
        <Particles
          type="burst"
          position={particlePosition}
          count={15}
          spread={1.5}
          lifetime={0.8}
          size={0.06}
          color={definition.color}
          enabled={showPlacementParticles}
        />
      )}

      {/* Selection outline */}
      {isSelected && (
        <SelectionOutline width={width} depth={depth} height={height} />
      )}

      {/* Model with LOD support */}
      <Suspense
        fallback={<LoadingFallback item={item} definition={definition} />}
      >
        <LODModel item={item} definition={definition} />
      </Suspense>

      {/* Invisible hitbox for easier selection */}
      <mesh visible={false}>
        <boxGeometry args={[width, Math.max(height, 1), depth]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  );
}
