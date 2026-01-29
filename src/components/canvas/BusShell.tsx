import type { Side } from 'three';
import { DoubleSide } from 'three';
import { Edges } from '@react-three/drei';
import { useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Props for the BusShell component
 */
export interface BusShellProps {
  /** Width of the grid in feet (default 35 for school bus) */
  gridWidth?: number;
  /** Height/depth of the grid in feet (default 8 for school bus) */
  gridHeight?: number;
  /** Height of the bus walls in feet (default 6) */
  wallHeight?: number;
  /** Color of the translucent shell (default warm sand) */
  color?: string;
  /** Opacity of the shell at minimum zoom (default 0.18) */
  opacity?: number;
  /** Show edge lines for drafting aesthetic (default true) */
  showEdges?: boolean;
  /** Enable dynamic opacity based on camera zoom (default true) */
  dynamicOpacity?: boolean;
  /** Minimum opacity when zoomed in (default 0.18) */
  minOpacity?: number;
  /** Maximum opacity when zoomed out (default 0.75) */
  maxOpacity?: number;
  /** Use simplified geometry for low-end mobile devices (default false) */
  lowEndMode?: boolean;
}

/**
 * Material configuration for the bus shell
 */
export type BusShellMaterialConfig = {
  color: string;
  transparent: boolean;
  opacity: number;
  side: Side;
  depthWrite: boolean;
  metalness: number;
  roughness: number;
};

// Default shell dimensions based on PRD
const DEFAULT_GRID_WIDTH = 35;
const DEFAULT_GRID_HEIGHT = 8;
const DEFAULT_WALL_HEIGHT = 6;
const DEFAULT_COLOR = '#D4A96A'; // Warm sand - matches design system
const DEFAULT_OPACITY = 0.18; // Opacity at minimum zoom (close up)

// Driver bulkhead position (front 4ft of bus)
const DRIVER_BULKHEAD_X = 4;

// Wheel arch positions (from PRD blockedAreas)
const WHEEL_ARCH_RADIUS = 1.5;
const FRONT_WHEEL_CENTER_X = 7.5; // Center of 6-9 range
const REAR_WHEEL_CENTER_X = 29.5; // Center of 28-31 range

// Door opening dimensions (bus entry door on right side)
const DOOR_X_START = 2;
const DOOR_X_END = 4;
const DOOR_WIDTH = DOOR_X_END - DOOR_X_START;
const DOOR_HEIGHT = 4.5; // Standard bus door height
const DOOR_Y = 0.5; // Door starts 0.5ft from ground

// Windshield dimensions (front of bus)
const WINDSHIELD_WIDTH = 6;
const WINDSHIELD_HEIGHT = 3;
const WINDSHIELD_Y = 2.5; // Windshield center height

// Window dimensions
const WINDOW_WIDTH = 2.5;
const WINDOW_HEIGHT = 2.5;
const WINDOW_Y = 2.5; // Window center height
const WINDOW_SPACING = 3; // Spacing between windows

// Edge line color (drafting aesthetic - subtle darker line)
const EDGE_COLOR = '#8B7355'; // Darker warm tone for edges

// Camera zoom bounds for dynamic opacity (must match Scene.tsx OrbitControls)
const ZOOM_MIN_DISTANCE = 10;
const ZOOM_MAX_DISTANCE = 60;

/**
 * Calculate dynamic opacity based on camera distance
 * @param distance - Distance from camera to target
 * @param minDistance - Minimum zoom distance
 * @param maxDistance - Maximum zoom distance
 * @param minOpacity - Opacity at minimum zoom (zoomed in)
 * @param maxOpacity - Opacity at maximum zoom (zoomed out)
 */
function calculateDynamicOpacity(
  distance: number,
  minDistance: number,
  maxDistance: number,
  minOpacity: number,
  maxOpacity: number
): number {
  // Normalize distance to 0-1 range
  const normalized = (distance - minDistance) / (maxDistance - minDistance);
  // Clamp to valid range and interpolate opacity
  const clamped = Math.max(0, Math.min(1, normalized));
  return minOpacity + clamped * (maxOpacity - minOpacity);
}

/**
 * Generate window positions for side walls
 * Windows start after driver area (X=4) and go to rear
 * Skips wheel well areas
 */
function generateWindowPositions(): Array<{ x: number }> {
  const positions: Array<{ x: number }> = [];

  // Windows from X=5 to X=34, every 3ft
  for (let x = 5; x <= 34; x += WINDOW_SPACING) {
    // Skip front wheel well area (X=6-9)
    if (x >= 6 && x <= 9) continue;
    // Skip rear wheel well area (X=28-31)
    if (x >= 28 && x <= 31) continue;

    positions.push({ x });
  }

  return positions;
}

// Pre-computed window positions (memoized at module level)
const WINDOW_POSITIONS = generateWindowPositions();

/**
 * WindowOutline component
 * Renders a rectangular outline for a bus window
 * Optimized with React.memo for performance
 */
interface WindowOutlineProps {
  x: number;
  z: number;
  material: BusShellMaterialConfig;
}

const WindowOutline = function WindowOutline({ x, z, material }: WindowOutlineProps) {
  const halfWidth = WINDOW_WIDTH / 2;
  const halfHeight = WINDOW_HEIGHT / 2;

  return (
    <group position={[x, WINDOW_Y, z]} raycast={() => null}>
      {/* Top edge */}
      <mesh position={[0, halfHeight, 0]}>
        <boxGeometry args={[WINDOW_WIDTH, 0.05, 0.1]} />
        <meshPhysicalMaterial {...material} />
      </mesh>
      {/* Bottom edge */}
      <mesh position={[0, -halfHeight, 0]}>
        <boxGeometry args={[WINDOW_WIDTH, 0.05, 0.1]} />
        <meshPhysicalMaterial {...material} />
      </mesh>
      {/* Left edge */}
      <mesh position={[-halfWidth, 0, 0]}>
        <boxGeometry args={[0.05, WINDOW_HEIGHT, 0.1]} />
        <meshPhysicalMaterial {...material} />
      </mesh>
      {/* Right edge */}
      <mesh position={[halfWidth, 0, 0]}>
        <boxGeometry args={[0.05, WINDOW_HEIGHT, 0.1]} />
        <meshPhysicalMaterial {...material} />
      </mesh>
    </group>
  );
};

/**
 * BusShell component
 *
 * Renders a translucent 3D bus shell around the design grid for School Bus house type.
 * The shell provides spatial context without interfering with grid interactions.
 *
 * Features:
 * - Side walls (left and right) with drafting edge lines
 * - Window outlines along both side walls
 * - Rear wall
 * - Front wall/nose (rounded/tapered)
 * - Windshield outline (unfilled)
 * - Driver bulkhead (interior wall at X=4)
 * - Door opening (right side, near front)
 * - Wheel arches (4 semicircle cutouts)
 * - Dynamic opacity based on camera zoom (more visible when zoomed out)
 * - All meshes have raycasting disabled for click-through
 * - Optimized for mobile performance
 *
 * Performance optimizations:
 * - Pre-computed window positions
 * - Memoized material configurations
 * - Low-poly geometry (boxGeometry, planeGeometry, torusGeometry with low segments)
 * - Depth write disabled for proper translucent rendering
 * - renderOrder ensures shell appears behind opaque objects
 *
 * @example
 * ```tsx
 * <BusShell />
 * <BusShell
 *   gridWidth={35}
 *   gridHeight={8}
 *   wallHeight={6}
 *   color="#D4A96A"
 *   dynamicOpacity={true}
 *   minOpacity={0.18}
 *   maxOpacity={0.75}
 * />
 * ```
 */
export function BusShell(props: BusShellProps = {}) {
  const {
    gridWidth = DEFAULT_GRID_WIDTH,
    gridHeight = DEFAULT_GRID_HEIGHT,
    wallHeight = DEFAULT_WALL_HEIGHT,
    color = DEFAULT_COLOR,
    opacity = DEFAULT_OPACITY,
    showEdges = true,
    dynamicOpacity = true,
    minOpacity = DEFAULT_OPACITY,
    maxOpacity = 0.5,
    lowEndMode = false,
  } = props;

  const camera = useThree((state) => state.camera);

  // State for dynamic opacity
  const [currentOpacity, setCurrentOpacity] = useState(opacity);

  // Calculate target center point
  const targetCenter = useMemo(
    () => new THREE.Vector3(gridWidth / 2, 0, gridHeight / 2),
    [gridWidth, gridHeight]
  );

  // Update opacity based on camera distance
  useFrame(() => {
    if (!dynamicOpacity || !camera) return;

    const distance = camera.position.distanceTo(targetCenter);
    const newOpacity = calculateDynamicOpacity(
      distance,
      ZOOM_MIN_DISTANCE,
      ZOOM_MAX_DISTANCE,
      minOpacity,
      maxOpacity
    );

    // Only update if changed significantly (reduces re-renders)
    if (Math.abs(newOpacity - currentOpacity) > 0.01) {
      setCurrentOpacity(newOpacity);
    }
  });

  // Memoize material configurations to avoid recreating on each render
  const materialConfig = useMemo<BusShellMaterialConfig>(() => ({
    color,
    transparent: true,
    opacity: currentOpacity,
    side: DoubleSide,
    depthWrite: false,
    metalness: 0,
    roughness: 0.4,
  }), [color, currentOpacity]);

  // Darker material for wheel arches (more opaque to stand out)
  const wheelArchMaterial = useMemo<BusShellMaterialConfig>(() => ({
    ...materialConfig,
    opacity: Math.min(currentOpacity * 1.8, 0.6), // Cap at 0.6 for better visibility
  }), [materialConfig, currentOpacity]);

  // More opaque material for outlines (door, windshield, windows)
  const outlineMaterial = useMemo<BusShellMaterialConfig>(() => ({
    ...materialConfig,
    opacity: Math.min(currentOpacity * 2.2, 0.7),
    emissive: color,
    emissiveIntensity: 0.15,
  }), [materialConfig, currentOpacity, color]);

  // Adjust geometry detail based on device capability
  // Low-end mode: fewer segments for better performance
  const torusSegments = lowEndMode ? 4 : 6;  // Radial segments
  const torusTubularSegments = lowEndMode ? 8 : 12;  // Tubular segments
  const showEdgesOptimized = showEdges && !lowEndMode;  // Disable edges on low-end

  // Adjust geometry detail based on device capability
  // Low-end mode: fewer segments for better performance
  const torusSegments = lowEndMode ? 4 : 6;  // Radial segments
  const torusTubularSegments = lowEndMode ? 8 : 12;  // Tubular segments
  const showEdgesOptimized = showEdges && !lowEndMode;  // Disable edges on low-end

  // Calculate positions
  const centerX = gridWidth / 2;
  const centerZ = gridHeight / 2;
  const halfHeight = wallHeight / 2;

  // Wheel arch height from ground (typical bus wheel well height)
  const wheelArchY = WHEEL_ARCH_RADIUS;

  // Door position (right side wall, near front)
  const doorCenterX = (DOOR_X_START + DOOR_X_END) / 2;
  const doorCenterY = DOOR_Y + DOOR_HEIGHT / 2;

  return (
    <group renderOrder={-1}>
      {/* Left side wall (Z = 0) */}
      <mesh
        position={[centerX, halfHeight, 0]}
        raycast={() => null}
      >
        <boxGeometry args={[gridWidth, wallHeight, 0.1]} />
        <meshPhysicalMaterial {...materialConfig} />
        {showEdgesOptimized && (
          <Edges
            color={EDGE_COLOR}
            threshold={15}
            linewidth={0.5}
            opacity={currentOpacity * 1.5}
            transparent
          />
        )}
      </mesh>

      {/* Right side wall (Z = gridHeight) */}
      <mesh
        position={[centerX, halfHeight, gridHeight]}
        raycast={() => null}
      >
        <boxGeometry args={[gridWidth, wallHeight, 0.1]} />
        <meshPhysicalMaterial {...materialConfig} />
        {showEdgesOptimized && (
          <Edges
            color={EDGE_COLOR}
            threshold={15}
            linewidth={0.5}
            opacity={currentOpacity * 1.5}
            transparent
          />
        )}
      </mesh>

      {/* Window outlines on left side wall (Z = 0) */}
      {WINDOW_POSITIONS.map((pos) => (
        <WindowOutline
          key={`left-window-${pos.x}`}
          x={pos.x}
          z={0}
          material={outlineMaterial}
        />
      ))}

      {/* Window outlines on right side wall (Z = gridHeight) */}
      {WINDOW_POSITIONS.map((pos) => (
        <WindowOutline
          key={`right-window-${pos.x}`}
          x={pos.x}
          z={gridHeight}
          material={outlineMaterial}
        />
      ))}

      {/* Door opening outline (right side, near front, X=2-4) */}
      <group position={[doorCenterX, doorCenterY, gridHeight]} raycast={() => null}>
        {/* Door outline - 4 edges of the rectangle */}
        {/* Top edge */}
        <mesh position={[0, DOOR_HEIGHT / 2, 0]}>
          <boxGeometry args={[DOOR_WIDTH, 0.08, 0.15]} />
          <meshPhysicalMaterial {...outlineMaterial} />
        </mesh>
        {/* Bottom edge */}
        <mesh position={[0, -DOOR_HEIGHT / 2, 0]}>
          <boxGeometry args={[DOOR_WIDTH, 0.08, 0.15]} />
          <meshPhysicalMaterial {...outlineMaterial} />
        </mesh>
        {/* Left edge */}
        <mesh position={[-DOOR_WIDTH / 2, 0, 0]}>
          <boxGeometry args={[0.08, DOOR_HEIGHT, 0.15]} />
          <meshPhysicalMaterial {...outlineMaterial} />
        </mesh>
        {/* Right edge */}
        <mesh position={[DOOR_WIDTH / 2, 0, 0]}>
          <boxGeometry args={[0.08, DOOR_HEIGHT, 0.15]} />
          <meshPhysicalMaterial {...outlineMaterial} />
        </mesh>
      </group>

      {/* Rear wall (X = gridWidth) */}
      <mesh
        position={[gridWidth, halfHeight, centerZ]}
        raycast={() => null}
      >
        <boxGeometry args={[0.1, wallHeight, gridHeight]} />
        <meshPhysicalMaterial {...materialConfig} />
        {showEdgesOptimized && (
          <Edges
            color={EDGE_COLOR}
            threshold={15}
            linewidth={0.5}
            opacity={currentOpacity * 1.5}
            transparent
          />
        )}
      </mesh>

      {/* Front nose with tapered shape */}
      <group position={[0, halfHeight, centerZ]} raycast={() => null}>
        {/* Center front panel (flat) */}
        <mesh position={[0.5, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[gridHeight * 0.6, wallHeight]} />
          <meshPhysicalMaterial {...materialConfig} />
        </mesh>

        {/* Left tapered corner */}
        <mesh position={[0.3, 0, -gridHeight * 0.3]} rotation={[0, Math.PI * 0.7, 0]}>
          <planeGeometry args={[gridHeight * 0.35, wallHeight]} />
          <meshPhysicalMaterial {...materialConfig} />
        </mesh>

        {/* Right tapered corner */}
        <mesh position={[0.3, 0, gridHeight * 0.3]} rotation={[0, Math.PI * 0.7, 0]}>
          <planeGeometry args={[gridHeight * 0.35, wallHeight]} />
          <meshPhysicalMaterial {...materialConfig} />
        </mesh>

        {/* Left side taper */}
        <mesh position={[0.8, 0, -gridHeight * 0.42]} rotation={[0, Math.PI * 0.85, 0]}>
          <planeGeometry args={[gridHeight * 0.2, wallHeight]} />
          <meshPhysicalMaterial {...materialConfig} />
        </mesh>

        {/* Right side taper */}
        <mesh position={[0.8, 0, gridHeight * 0.42]} rotation={[0, Math.PI * 0.85, 0]}>
          <planeGeometry args={[gridHeight * 0.2, wallHeight]} />
          <meshPhysicalMaterial {...materialConfig} />
        </mesh>

        {/* Windshield outline (unfilled rectangle at front center) */}
        <group position={[0.5, WINDSHIELD_Y - halfHeight, 0]} rotation={[0, Math.PI / 2, 0]}>
          {/* Windshield outline edges */}
          {/* Top edge */}
          <mesh position={[0, WINDSHIELD_HEIGHT / 2, 0]}>
            <boxGeometry args={[WINDSHIELD_WIDTH, 0.06, 0.12]} />
            <meshPhysicalMaterial {...outlineMaterial} />
          </mesh>
          {/* Bottom edge */}
          <mesh position={[0, -WINDSHIELD_HEIGHT / 2, 0]}>
            <boxGeometry args={[WINDSHIELD_WIDTH, 0.06, 0.12]} />
            <meshPhysicalMaterial {...outlineMaterial} />
          </mesh>
          {/* Left edge */}
          <mesh position={[-WINDSHIELD_WIDTH / 2, 0, 0]}>
            <boxGeometry args={[0.06, WINDSHIELD_HEIGHT, 0.12]} />
            <meshPhysicalMaterial {...outlineMaterial} />
          </mesh>
          {/* Right edge */}
          <mesh position={[WINDSHIELD_WIDTH / 2, 0, 0]}>
            <boxGeometry args={[0.06, WINDSHIELD_HEIGHT, 0.12]} />
            <meshPhysicalMaterial {...outlineMaterial} />
          </mesh>
        </group>
      </group>

      {/* Driver bulkhead (interior wall at X = 4) */}
      <mesh
        position={[DRIVER_BULKHEAD_X, halfHeight, centerZ]}
        raycast={() => null}
      >
        <boxGeometry args={[0.1, wallHeight, gridHeight]} />
        <meshPhysicalMaterial {...materialConfig} />
        {showEdgesOptimized && (
          <Edges
            color={EDGE_COLOR}
            threshold={15}
            linewidth={0.5}
            opacity={currentOpacity * 1.5}
            transparent
          />
        )}
      </mesh>

      {/* Wheel Arches - optimized with lower segment count */}
      {/* Front left wheel (X=6-9, Z=0) */}
      <mesh
        position={[FRONT_WHEEL_CENTER_X, wheelArchY, 0]}
        raycast={() => null}
      >
        <torusGeometry args={[WHEEL_ARCH_RADIUS, 0.1, torusSegments, torusTubularSegments, Math.PI]} />
        <meshPhysicalMaterial {...wheelArchMaterial} />
      </mesh>

      {/* Front right wheel (X=6-9, Z=gridHeight) */}
      <mesh
        position={[FRONT_WHEEL_CENTER_X, wheelArchY, gridHeight]}
        rotation={[0, Math.PI, 0]}
        raycast={() => null}
      >
        <torusGeometry args={[WHEEL_ARCH_RADIUS, 0.1, torusSegments, torusTubularSegments, Math.PI]} />
        <meshPhysicalMaterial {...wheelArchMaterial} />
      </mesh>

      {/* Rear left wheel (X=28-31, Z=0) */}
      <mesh
        position={[REAR_WHEEL_CENTER_X, wheelArchY, 0]}
        raycast={() => null}
      >
        <torusGeometry args={[WHEEL_ARCH_RADIUS, 0.1, torusSegments, torusTubularSegments, Math.PI]} />
        <meshPhysicalMaterial {...wheelArchMaterial} />
      </mesh>

      {/* Rear right wheel (X=28-31, Z=gridHeight) */}
      <mesh
        position={[REAR_WHEEL_CENTER_X, wheelArchY, gridHeight]}
        rotation={[0, Math.PI, 0]}
        raycast={() => null}
      >
        <torusGeometry args={[WHEEL_ARCH_RADIUS, 0.1, torusSegments, torusTubularSegments, Math.PI]} />
        <meshPhysicalMaterial {...wheelArchMaterial} />
      </mesh>
    </group>
  );
}
