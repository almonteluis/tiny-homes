import { useRef, useMemo, useCallback, useEffect, useState } from "react";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDesignStore } from "../../stores/designStore";
import { useToolStore } from "../../stores/toolStore";
import { useHistoryStore } from "../../stores/historyStore";
import { useSelectionStore } from "../../stores/selectionStore";
import { useRoomTypeSelectorStore } from "../../stores/roomTypeSelectorStore";
import { useJuice } from "../../hooks/useJuice";
import {
  colors,
  wallColor,
  floorColor,
  blockedColor,
} from "../../constants/colors";
import { LegoBrick } from "./LegoBrick";
import { Stairs3D } from "./Stairs3D";
import { getFurnitureDefinition } from "../../constants/furniture";

// Detect cells that are enclosed by walls (not reachable from grid edges)
function findEnclosedCells(
  cells: Map<string, { type: string }>,
  gridWidth: number,
  gridHeight: number,
): Set<string> {
  const reachableFromEdge = new Set<string>();
  const queue: [number, number][] = [];

  // Start flood fill from all edge cells that aren't walls
  for (let x = 0; x < gridWidth; x++) {
    for (let y = 0; y < gridHeight; y++) {
      const isEdge =
        x === 0 || x === gridWidth - 1 || y === 0 || y === gridHeight - 1;
      if (isEdge) {
        const key = `${x},${y}`;
        const cell = cells.get(key);
        if (cell?.type !== "wall" && cell?.type !== "blocked") {
          queue.push([x, y]);
          reachableFromEdge.add(key);
        }
      }
    }
  }

  // Flood fill from edges
  while (queue.length > 0) {
    const [x, y] = queue.shift()!;
    const neighbors = [
      [x + 1, y],
      [x - 1, y],
      [x, y + 1],
      [x, y - 1],
    ];

    for (const [nx, ny] of neighbors) {
      if (nx < 0 || nx >= gridWidth || ny < 0 || ny >= gridHeight) continue;
      const nKey = `${nx},${ny}`;
      if (reachableFromEdge.has(nKey)) continue;
      const nCell = cells.get(nKey);
      if (nCell?.type !== "wall" && nCell?.type !== "blocked") {
        reachableFromEdge.add(nKey);
        queue.push([nx, ny]);
      }
    }
  }

  // Find all empty cells not reachable from edges (enclosed)
  const enclosed = new Set<string>();
  for (let x = 0; x < gridWidth; x++) {
    for (let y = 0; y < gridHeight; y++) {
      const key = `${x},${y}`;
      const cell = cells.get(key);
      if (
        cell?.type !== "wall" &&
        cell?.type !== "blocked" &&
        !reachableFromEdge.has(key)
      ) {
        enclosed.add(key);
      }
    }
  }

  return enclosed;
}

export function Grid() {
  const {
    gridWidth,
    gridHeight,
    cells,
    hoveredCell,
    keyboardFocusedCell,
    clipboardItem,
    isPasteMode,
    isGhostPositionValid,
    isPendingFurnitureValid,
    setCell,
    clearCell,
    fillRoom,
    setHoveredCell,
    setKeyboardFocusedCell,
    rooms,
    stairs,
  } = useDesignStore();

  const { currentTool, roomColorIndex, pendingFurnitureType } = useToolStore();
  const { pushState } = useHistoryStore();
  const { clearSelection } = useSelectionStore();
  const { openSelector: openRoomTypeSelector } = useRoomTypeSelectorStore();
  const { trigger } = useJuice();

  const isPainting = useRef(false);
  const lastPaintedCell = useRef<string | null>(null);
  const processingEnclosedRef = useRef(false);

  // Track enclosed cells to detect when a new room is formed
  const prevEnclosedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const enclosedCells = findEnclosedCells(cells, gridWidth, gridHeight);
    const prevEnclosed = prevEnclosedRef.current;

    // Check if we have a new enclosed area (that wasn't enclosed before)
    const newEnclosedCells = Array.from(enclosedCells).filter(
      (key) => !prevEnclosed.has(key)
    );

    // If we have new enclosed cells and they form a contiguous region, trigger room creation
    if (newEnclosedCells.length > 0 && !processingEnclosedRef.current) {
      // Calculate center of the enclosed area
      const coords = newEnclosedCells.map((key) => key.split(',').map(Number));
      const centerX =
        coords.reduce((sum, [x]) => sum + x, 0) / coords.length;
      const centerY =
        coords.reduce((sum, [, y]) => sum + y, 0) / coords.length;

      // Check if these cells already belong to a room
      const belongsToExistingRoom = newEnclosedCells.some((key) => {
        const cell = cells.get(key);
        return cell?.roomId;
      });

      // Only trigger if this is a new enclosed area (not already a room)
      if (!belongsToExistingRoom) {
        processingEnclosedRef.current = true;

        // Use first cell's coordinates to trigger fillRoom (which will create the room)
        const firstCell = coords[0];
        fillRoom(firstCell[0], firstCell[1], roomColorIndex);

        // Get the newly created room
        setTimeout(() => {
          const state = useDesignStore.getState();
          const newRoom = state.rooms[state.rooms.length - 1];
          if (newRoom) {
            // Trigger big particle burst and open selector
            trigger('room_created', [centerX, 0.5, centerY]);
            openRoomTypeSelector(newRoom.id, [centerX, centerY]);
          }
          processingEnclosedRef.current = false;
        }, 100);
      }
    }

    prevEnclosedRef.current = enclosedCells;
  }, [cells, gridWidth, gridHeight, openRoomTypeSelector, trigger, fillRoom, roomColorIndex, rooms.length]);

  const gridLines = useMemo(() => {
    const lines: JSX.Element[] = [];

    // Minor grid lines
    for (let x = 0; x <= gridWidth; x++) {
      const isMajor = x % 4 === 0;
      lines.push(
        <line key={`v-${x}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([x, 0.01, 0, x, 0.01, gridHeight])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={isMajor ? colors.gridMajor : colors.gridMinor}
            linewidth={1}
          />
        </line>,
      );
    }

    for (let z = 0; z <= gridHeight; z++) {
      const isMajor = z % 4 === 0;
      lines.push(
        <line key={`h-${z}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([0, 0.01, z, gridWidth, 0.01, z])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={isMajor ? colors.gridMajor : colors.gridMinor}
            linewidth={1}
          />
        </line>,
      );
    }

    return lines;
  }, [gridWidth, gridHeight]);

  const getCellFromPoint = useCallback(
    (point: THREE.Vector3): [number, number] | null => {
      const x = Math.floor(point.x);
      const z = Math.floor(point.z);
      if (x >= 0 && x < gridWidth && z >= 0 && z < gridHeight) {
        return [x, z];
      }
      return null;
    },
    [gridWidth, gridHeight],
  );

  const handleCellAction = useCallback(
    (x: number, y: number) => {
      const key = `${x},${y}`;
      if (key === lastPaintedCell.current) return;
      lastPaintedCell.current = key;

      switch (currentTool) {
        case "wall":
          setCell(x, y, "wall");
          trigger("place_item", [x, 0, y]);
          break;
        case "erase":
          clearCell(x, y);
          trigger("delete_item", [x, 0, y]);
          break;
        case "fill":
          fillRoom(x, y, roomColorIndex);
          trigger("success", [x, 0, y]); // Use success/confetti for filling a room?
          break;
        case "door":
          setCell(x, y, "door");
          trigger("place_item", [x, 0, y]);
          break;
        case "window":
          setCell(x, y, "window");
          trigger("place_item", [x, 0, y]);
          break;
      }
    },
    [currentTool, roomColorIndex, setCell, clearCell, fillRoom, trigger],
  );

  const handlePointerDown = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();

      // Clear furniture selection when clicking on grid
      clearSelection();

      isPainting.current = true;
      lastPaintedCell.current = null;
      pushState();

      const cell = getCellFromPoint(e.point);
      if (cell) {
        handleCellAction(cell[0], cell[1]);
      }
    },
    [getCellFromPoint, handleCellAction, pushState, clearSelection],
  );

  const handlePointerMove = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      const cell = getCellFromPoint(e.point);
      if (cell) {
        setHoveredCell(`${cell[0]},${cell[1]}`);
        // Clear keyboard focus when user moves mouse
        if (keyboardFocusedCell !== null) {
          setKeyboardFocusedCell(null);
        }
        if (
          isPainting.current &&
          (currentTool === "wall" || currentTool === "erase")
        ) {
          handleCellAction(cell[0], cell[1]);
        }
      } else {
        setHoveredCell(null);
      }
    },
    [getCellFromPoint, currentTool, handleCellAction, setHoveredCell, keyboardFocusedCell, setKeyboardFocusedCell],
  );

  const handlePointerUp = useCallback(() => {
    isPainting.current = false;
    lastPaintedCell.current = null;
  }, []);

  const handlePointerLeave = useCallback(() => {
    setHoveredCell(null);
    isPainting.current = false;
  }, [setHoveredCell]);

  // Render cells
  const cellMeshes = useMemo(() => {
    const meshes: JSX.Element[] = [];
    cells.forEach((cellData, key) => {
      const [x, y] = key.split(",").map(Number);
      let color = floorColor;
      let height = 0.2; // Floor plate height
      let hasStuds = true;

      switch (cellData.type) {
        case "wall":
          color = wallColor;
          height = 3; // Wall height in "bricks" roughly
          hasStuds = true;
          break;
        case "floor":
          color = cellData.color || floorColor;
          height = 0.2;
          hasStuds = true;
          break;
        case "door":
          // Doors will be handled by furniture usually, but if drawn on grid:
          return;
        case "window":
          // Windows handled by furniture/wall modifiers
          return;
        case "blocked":
          color = blockedColor;
          height = 0.2;
          hasStuds = false;
          break;
      }

      meshes.push(
        <LegoBrick
          key={key}
          position={[x + 0.5, 0, y + 0.5]}
          width={1}
          height={height}
          depth={1}
          color={color}
          hasStuds={hasStuds}
        />,
      );
    });
    return meshes;
  }, [cells]);

  // Hover indicator
  const hoverMesh = useMemo(() => {
    if (!hoveredCell) return null;
    const [x, y] = hoveredCell.split(",").map(Number);

    if (currentTool === "wall") {
      return (
        <LegoBrick
          position={[x + 0.5, 0, y + 0.5]}
          width={1}
          height={3} // Same height as actual wall
          depth={1}
          color={wallColor}
          hasStuds={true}
          transparent={true}
          opacity={0.5}
        />
      );
    }

    let hoverColor: string = colors.primary;
    if (currentTool === "erase") hoverColor = colors.danger;
    if (currentTool === "fill") hoverColor = colors.rooms[roomColorIndex];

    return (
      <mesh position={[x + 0.5, 0.02, y + 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          color={hoverColor}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
    );
  }, [hoveredCell, currentTool, roomColorIndex]);

  // Keyboard focus indicator component (with animation via useFrame)
  const KeyboardFocusIndicator = useMemo(() => {
    return function KeyboardFocusIndicator() {
      const [pulseScale, setPulseScale] = useState(1);

      useFrame((state) => {
        const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.05;
        setPulseScale(scale);
      });

      if (!keyboardFocusedCell) return null;
      const { x, y } = keyboardFocusedCell;

      // Focus indicator color - brighter than hover
      let focusColor: string = colors.primary;
      if (currentTool === "erase") focusColor = colors.danger;
      if (currentTool === "fill") focusColor = colors.rooms[roomColorIndex];

      return (
        <group>
          {/* Corner brackets to indicate keyboard control */}
          <mesh position={[x, 0.05, y]} scale={pulseScale}>
            <boxGeometry args={[0.3, 0.1, 0.1]} />
            <meshBasicMaterial color={focusColor} transparent opacity={0.9} />
          </mesh>
          <mesh position={[x, 0.05, y]} scale={pulseScale}>
            <boxGeometry args={[0.1, 0.1, 0.3]} />
            <meshBasicMaterial color={focusColor} transparent opacity={0.9} />
          </mesh>
          <mesh position={[x + 1, 0.05, y]} scale={pulseScale}>
            <boxGeometry args={[0.3, 0.1, 0.1]} />
            <meshBasicMaterial color={focusColor} transparent opacity={0.9} />
          </mesh>
          <mesh position={[x + 1, 0.05, y]} scale={pulseScale}>
            <boxGeometry args={[0.1, 0.1, 0.3]} />
            <meshBasicMaterial color={focusColor} transparent opacity={0.9} />
          </mesh>
          <mesh position={[x, 0.05, y + 1]} scale={pulseScale}>
            <boxGeometry args={[0.3, 0.1, 0.1]} />
            <meshBasicMaterial color={focusColor} transparent opacity={0.9} />
          </mesh>
          <mesh position={[x, 0.05, y + 1]} scale={pulseScale}>
            <boxGeometry args={[0.1, 0.1, 0.3]} />
            <meshBasicMaterial color={focusColor} transparent opacity={0.9} />
          </mesh>
          <mesh position={[x + 1, 0.05, y + 1]} scale={pulseScale}>
            <boxGeometry args={[0.3, 0.1, 0.1]} />
            <meshBasicMaterial color={focusColor} transparent opacity={0.9} />
          </mesh>
          <mesh position={[x + 1, 0.05, y + 1]} scale={pulseScale}>
            <boxGeometry args={[0.1, 0.1, 0.3]} />
            <meshBasicMaterial color={focusColor} transparent opacity={0.9} />
          </mesh>
          {/* Subtle center highlight */}
          <mesh position={[x + 0.5, 0.04, y + 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.8, 0.8]} />
            <meshBasicMaterial
              color={focusColor}
              transparent
              opacity={0.2}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      );
    };
  }, [keyboardFocusedCell, currentTool, roomColorIndex]);

  // Paste mode ghost preview
  const PasteModeGhost = useMemo(() => {
    return function PasteModeGhost() {
      const [pulseScale, setPulseScale] = useState(1);

      useFrame((state) => {
        const scale = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.03;
        setPulseScale(scale);
      });

      if (!isPasteMode || !clipboardItem || !keyboardFocusedCell) return null;

      const definition = getFurnitureDefinition(clipboardItem.type);
      if (!definition) return null;

      const itemWidth = clipboardItem.rotation % 180 === 0
        ? definition.width
        : definition.height;
      const itemDepth = clipboardItem.rotation % 180 === 0
        ? definition.height
        : definition.width;
      const itemHeight = definition.modelHeight;
      const { x, y } = keyboardFocusedCell;

      // Use red color when position is invalid, otherwise primary color
      const ghostColor = isGhostPositionValid ? colors.primary : colors.danger;

      return (
        <group position={[x + itemWidth / 2, 0, y + itemDepth / 2]} scale={pulseScale}>
          {/* Ghost furniture preview */}
          <LegoBrick
            width={itemWidth}
            height={itemHeight}
            depth={itemDepth}
            color={isGhostPositionValid ? definition.color : colors.danger}
            position={[0, 0, 0]}
            transparent={true}
            opacity={isGhostPositionValid ? 0.4 : 0.3}
          />

          {/* Selection outline */}
          <lineSegments position={[0, itemHeight / 2, 0]}>
            <edgesGeometry
              args={[new THREE.BoxGeometry(itemWidth + 0.1, itemHeight + 0.1, itemDepth + 0.1)]}
            />
            <lineBasicMaterial color={ghostColor} linewidth={2} opacity={0.9} transparent />
          </lineSegments>

          {/* Corner accents for paste mode */}
          <mesh position={[itemWidth / 2, 0.05, itemDepth / 2]}>
            <boxGeometry args={[0.2, 0.1, 0.2]} />
            <meshBasicMaterial color={ghostColor} opacity={0.9} transparent />
          </mesh>
          <mesh position={[-itemWidth / 2, 0.05, itemDepth / 2]}>
            <boxGeometry args={[0.2, 0.1, 0.2]} />
            <meshBasicMaterial color={ghostColor} opacity={0.9} transparent />
          </mesh>
          <mesh position={[itemWidth / 2, 0.05, -itemDepth / 2]}>
            <boxGeometry args={[0.2, 0.1, 0.2]} />
            <meshBasicMaterial color={ghostColor} opacity={0.9} transparent />
          </mesh>
          <mesh position={[-itemWidth / 2, 0.05, -itemDepth / 2]}>
            <boxGeometry args={[0.2, 0.1, 0.2]} />
            <meshBasicMaterial color={ghostColor} opacity={0.9} transparent />
          </mesh>
        </group>
      );
    };
  }, [isPasteMode, clipboardItem, keyboardFocusedCell, isGhostPositionValid]);

  // Pending furniture placement ghost preview
  const PendingFurnitureGhost = useMemo(() => {
    return function PendingFurnitureGhost() {
      const [pulseScale, setPulseScale] = useState(1);

      useFrame((state) => {
        const scale = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.03;
        setPulseScale(scale);
      });

      if (!pendingFurnitureType || !keyboardFocusedCell) return null;

      const definition = getFurnitureDefinition(pendingFurnitureType);
      if (!definition) return null;

      const itemWidth = definition.width;
      const itemDepth = definition.height;
      const itemHeight = definition.modelHeight;
      const { x, y } = keyboardFocusedCell;

      // Use red color when position is invalid, otherwise primary color
      const ghostColor = isPendingFurnitureValid ? colors.primary : colors.danger;

      return (
        <group position={[x + itemWidth / 2, 0, y + itemDepth / 2]} scale={pulseScale}>
          {/* Ghost furniture preview */}
          <LegoBrick
            width={itemWidth}
            height={itemHeight}
            depth={itemDepth}
            color={isPendingFurnitureValid ? definition.color : colors.danger}
            position={[0, 0, 0]}
            transparent={true}
            opacity={isPendingFurnitureValid ? 0.4 : 0.3}
          />

          {/* Selection outline */}
          <lineSegments position={[0, itemHeight / 2, 0]}>
            <edgesGeometry
              args={[new THREE.BoxGeometry(itemWidth + 0.1, itemHeight + 0.1, itemDepth + 0.1)]}
            />
            <lineBasicMaterial color={ghostColor} linewidth={2} opacity={0.9} transparent />
          </lineSegments>

          {/* Corner accents for pending furniture mode */}
          <mesh position={[itemWidth / 2, 0.05, itemDepth / 2]}>
            <boxGeometry args={[0.2, 0.1, 0.2]} />
            <meshBasicMaterial color={ghostColor} opacity={0.9} transparent />
          </mesh>
          <mesh position={[-itemWidth / 2, 0.05, itemDepth / 2]}>
            <boxGeometry args={[0.2, 0.1, 0.2]} />
            <meshBasicMaterial color={ghostColor} opacity={0.9} transparent />
          </mesh>
          <mesh position={[itemWidth / 2, 0.05, -itemDepth / 2]}>
            <boxGeometry args={[0.2, 0.1, 0.2]} />
            <meshBasicMaterial color={ghostColor} opacity={0.9} transparent />
          </mesh>
          <mesh position={[-itemWidth / 2, 0.05, -itemDepth / 2]}>
            <boxGeometry args={[0.2, 0.1, 0.2]} />
            <meshBasicMaterial color={ghostColor} opacity={0.9} transparent />
          </mesh>
        </group>
      );
    };
  }, [pendingFurnitureType, keyboardFocusedCell, isPendingFurnitureValid]);

  // Detect and highlight enclosed areas (ready for fill)
  const enclosedCellsMeshes = useMemo(() => {
    const enclosedCells = findEnclosedCells(cells, gridWidth, gridHeight);
    if (enclosedCells.size === 0) return null;

    // Check if these cells are already filled (have floor type with color)
    const unfilled = Array.from(enclosedCells).filter((key) => {
      const cell = cells.get(key);
      return !cell || cell.type !== "floor";
    });

    if (unfilled.length === 0) return null;

    return unfilled.map((key) => {
      const [x, y] = key.split(",").map(Number);
      return (
        <mesh
          key={`enclosed-${key}`}
          position={[x + 0.5, 0.03, y + 0.5]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.96, 0.96]} />
          <meshBasicMaterial
            color={colors.success}
            transparent
            opacity={0.25}
            side={THREE.DoubleSide}
          />
        </mesh>
      );
    });
  }, [cells, gridWidth, gridHeight]);

  return (
    <group>
      {/* Base floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[gridWidth / 2, 0, gridHeight / 2]}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        receiveShadow
      >
        <planeGeometry args={[gridWidth, gridHeight]} />
        <meshStandardMaterial color={colors.background} />
      </mesh>

      {/* Grid lines */}
      {gridLines}

      {/* Cells */}
      {cellMeshes}

      {/* Enclosed area highlight (ready for fill) */}
      {enclosedCellsMeshes}

      {/* Hover indicator */}
      {hoverMesh}

      {/* Keyboard focus indicator */}
      <KeyboardFocusIndicator />

      {/* Paste mode ghost preview */}
      <PasteModeGhost />

      {/* Pending furniture placement ghost preview */}
      <PendingFurnitureGhost />

      {/* Stairs */}
      {stairs?.map((stair) => (
        <Stairs3D key={stair.id} stairs={stair} />
      ))}
    </group>
  );
}
