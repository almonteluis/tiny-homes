import { useRef, useMemo, useCallback } from 'react';
import { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useDesignStore } from '../../stores/designStore';
import { useToolStore } from '../../stores/toolStore';
import { useHistoryStore } from '../../stores/historyStore';
import { useSelectionStore } from '../../stores/selectionStore';
import { colors, wallColor, floorColor, blockedColor } from '../../constants/colors';

export function Grid() {
  const {
    gridWidth,
    gridHeight,
    cells,
    hoveredCell,
    setCell,
    clearCell,
    fillRoom,
    setHoveredCell,
  } = useDesignStore();

  const { currentTool, roomColorIndex } = useToolStore();
  const { pushState } = useHistoryStore();
  const { clearSelection } = useSelectionStore();

  const isPainting = useRef(false);
  const lastPaintedCell = useRef<string | null>(null);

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
          <lineBasicMaterial color={isMajor ? colors.gridMajor : colors.gridMinor} linewidth={1} />
        </line>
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
          <lineBasicMaterial color={isMajor ? colors.gridMajor : colors.gridMinor} linewidth={1} />
        </line>
      );
    }

    return lines;
  }, [gridWidth, gridHeight]);

  const getCellFromPoint = useCallback((point: THREE.Vector3): [number, number] | null => {
    const x = Math.floor(point.x);
    const z = Math.floor(point.z);
    if (x >= 0 && x < gridWidth && z >= 0 && z < gridHeight) {
      return [x, z];
    }
    return null;
  }, [gridWidth, gridHeight]);

  const handleCellAction = useCallback((x: number, y: number) => {
    const key = `${x},${y}`;
    if (key === lastPaintedCell.current) return;
    lastPaintedCell.current = key;

    switch (currentTool) {
      case 'wall':
        setCell(x, y, 'wall');
        break;
      case 'erase':
        clearCell(x, y);
        break;
      case 'fill':
        fillRoom(x, y, roomColorIndex);
        break;
      case 'door':
        setCell(x, y, 'door');
        break;
      case 'window':
        setCell(x, y, 'window');
        break;
    }
  }, [currentTool, roomColorIndex, setCell, clearCell, fillRoom]);

  const handlePointerDown = useCallback((e: ThreeEvent<PointerEvent>) => {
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
  }, [getCellFromPoint, handleCellAction, pushState, clearSelection]);

  const handlePointerMove = useCallback((e: ThreeEvent<PointerEvent>) => {
    const cell = getCellFromPoint(e.point);
    if (cell) {
      setHoveredCell(`${cell[0]},${cell[1]}`);
      if (isPainting.current && (currentTool === 'wall' || currentTool === 'erase')) {
        handleCellAction(cell[0], cell[1]);
      }
    } else {
      setHoveredCell(null);
    }
  }, [getCellFromPoint, currentTool, handleCellAction, setHoveredCell]);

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
      const [x, y] = key.split(',').map(Number);
      let color = floorColor;
      let height = 0.05;

      switch (cellData.type) {
        case 'wall':
          color = wallColor;
          height = 2;
          break;
        case 'floor':
          color = cellData.color || floorColor;
          height = 0.05;
          break;
        case 'door':
          color = '#8B4513';
          height = 1.8;
          break;
        case 'window':
          color = '#87CEEB';
          height = 1;
          break;
        case 'blocked':
          color = blockedColor;
          height = 0.3; // Slightly raised to show it's blocked
          break;
      }

      meshes.push(
        <mesh
          key={key}
          position={[x + 0.5, height / 2, y + 0.5]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.98, height, 0.98]} />
          <meshStandardMaterial color={color} />
        </mesh>
      );
    });
    return meshes;
  }, [cells]);

  // Hover indicator
  const hoverMesh = useMemo(() => {
    if (!hoveredCell) return null;
    const [x, y] = hoveredCell.split(',').map(Number);

    let hoverColor: string = colors.primary;
    if (currentTool === 'erase') hoverColor = colors.danger;
    if (currentTool === 'fill') hoverColor = colors.rooms[roomColorIndex];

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

      {/* Hover indicator */}
      {hoverMesh}
    </group>
  );
}
