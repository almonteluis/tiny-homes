import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  Environment,
} from "@react-three/drei";
import { Suspense, useEffect, useRef, useMemo, useState } from "react";
import { Grid } from "./Grid";
import { Furniture3D } from "./Furniture3D";
import { MathChallenge3D } from "./MathChallenge3D";
import { BlueprintLabels } from "./BlueprintLabels";
import { BusShell } from "./BusShell";
import { Particles } from "./Particles";
import { useDesignStore } from "../../stores/designStore";
import { useToolStore } from "../../stores/toolStore";
import { useSelectionStore } from "../../stores/selectionStore";
import { useAdaptiveQuality } from "../../hooks/useAdaptiveQuality";
import { useJuice } from "../../hooks/useJuice";
import { Compass } from "lucide-react";
import { getFurnitureDefinition } from "../../constants/furniture";
import type { FurnitureType } from "../../types";

// Haptic feedback helper
const triggerHaptic = (type: "light" | "medium" | "heavy" = "light") => {
  if ("vibrate" in navigator) {
    const duration = type === "light" ? 5 : type === "medium" ? 10 : 15;
    navigator.vibrate(duration);
  }
};

// Scale marker for technical feel
function ScaleMarker() {
  return (
    <div className="absolute bottom-4 left-4 opacity-40 pointer-events-none text-[#1E3A5F] z-0">
      <svg viewBox="0 0 60 16" className="w-20 h-4">
        <line
          x1="0"
          y1="8"
          x2="60"
          y2="8"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="3"
          x2="0"
          y2="13"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="60"
          y1="3"
          x2="60"
          y2="13"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="20"
          y1="5"
          x2="20"
          y2="11"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <line
          x1="40"
          y1="5"
          x2="40"
          y2="11"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <text
          x="30"
          y="22"
          textAnchor="middle"
          className="text-[6px] font-mono fill-current"
        >
          1:50
        </text>
      </svg>
    </div>
  );
}

// Hook to track mouse position during drag
function useDragPosition() {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleDragEnd = () => {
      setPosition(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('dragend', handleDragEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('dragend', handleDragEnd);
    };
  }, []);

  return position;
}

// 2D Drag ghost preview component
interface DragGhostPreviewProps {
  furnitureType: FurnitureType;
}

function DragGhostPreview({ furnitureType }: DragGhostPreviewProps) {
  const mousePos = useDragPosition();
  const definition = getFurnitureDefinition(furnitureType);

  if (!definition || !mousePos) return null;

  // Scale factor based on furniture size (visual only)
  const scale = 0.8 + (definition.width * definition.height) * 0.05;

  return (
    <div
      className="fixed pointer-events-none z-[100] transition-transform duration-75"
      style={{
        left: mousePos.x - 40,
        top: mousePos.y - 40,
        transform: `scale(${scale})`,
      }}
    >
      <div
        className="w-20 h-20 rounded-xl shadow-2xl border-2 flex items-center justify-center"
        style={{
          backgroundColor: definition.color + '30',
          borderColor: definition.color,
        }}
      >
        <div
          className="w-14 h-14 rounded shadow-lg"
          style={{ backgroundColor: definition.color }}
        />
      </div>
      {/* Size label */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-gray-600 bg-white/90 px-2 py-0.5 rounded-full whitespace-nowrap">
        {definition.width} x {definition.height}
      </div>
    </div>
  );
}

// Particle system that listens to juice events
function JuiceParticles() {
  const { subscribe } = useJuice();
  const [particles, setParticles] = useState<Array<{
    key: number;
    type: "burst" | "confetti" | "trail";
    position: [number, number, number];
    count: number;
    spread: number;
    size: number;
    color?: string;
  }>>([]);

  useEffect(() => {
    const unsubscribe = subscribe((effect, position) => {
      if (!position) return; // Only render particles with positions

      let particleType: "burst" | "confetti" | "trail" = "burst";
      let count = 15;
      let spread = 1.5;
      let size = 0.4; // Brick size particles
      let color: string | undefined;

      switch (effect) {
        case "place_item":
          particleType = "burst";
          count = 15;
          spread = 1.5;
          size = 0.5; // Match brick size
          break;
        case "delete_item":
          particleType = "burst";
          count = 10;
          spread = 1.0;
          size = 0.4;
          color = "#DC2626"; // Red for deletion
          break;
        case "confetti":
        case "achievement":
        case "level_up":
          particleType = "confetti";
          count = 50;
          spread = 3;
          size = 0.35;
          break;
        case "success":
          particleType = "burst";
          count = 25;
          spread = 2;
          size = 0.45;
          color = "#2D5A3D"; // Green
          break;
        case "room_created":
          particleType = "confetti";
          count = 60;
          spread = 4;
          size = 0.5; // Big particles for room creation
          break;
        default:
          return; // No particles for other effects
      }

      const key = Date.now();
      setParticles((prev) => [...prev, { key, type: particleType, position, count, spread, size, color }]);

      // Remove particle after animation
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.key !== key));
      }, 2000);
    });

    return unsubscribe;
  }, [subscribe]);

  return (
    <>
      {particles.map((p) => (
        <Particles
          key={p.key}
          type={p.type}
          position={p.position}
          count={p.count}
          spread={p.spread}
          lifetime={1.5}
          size={p.size}
          color={p.color}
        />
      ))}
    </>
  );
}

function SceneContent() {
  const { gridWidth, gridHeight, furniture, houseType } = useDesignStore();
  const { currentTool, dragState } = useToolStore();
  const { isDragging: isSelectionDragging } = useSelectionStore();
  const controlsRef = useRef<any>(null);
  const quality = useAdaptiveQuality();

  // Shadow map size based on device quality
  const shadowMapSize = useMemo(
    () => [quality.shadowMapSize, quality.shadowMapSize] as [number, number],
    [quality.shadowMapSize],
  );

  const cameraEnabled = currentTool === "select" && !isSelectionDragging && !dragState.isDragging;

  // Touch gesture detection for haptic feedback
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || !cameraEnabled) return;

    let lastPinchDistance = 0;
    let touchStartCount = 0;

    const handleTouchStart = (event: TouchEvent) => {
      touchStartCount = event.touches.length;
      if (event.touches.length === 2) {
        const dx = event.touches[0].clientX - event.touches[1].clientX;
        const dy = event.touches[0].clientY - event.touches[1].clientY;
        lastPinchDistance = Math.sqrt(dx * dx + dy * dy);
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length === 2) {
        const dx = event.touches[0].clientX - event.touches[1].clientX;
        const dy = event.touches[0].clientY - event.touches[1].clientY;
        const currentDistance = Math.sqrt(dx * dx + dy * dy);
        if (Math.abs(currentDistance - lastPinchDistance) > 20) {
          triggerHaptic("light");
          lastPinchDistance = currentDistance;
        }
      }
    };

    const handleTouchEnd = () => {
      if (touchStartCount === 2) {
        triggerHaptic("light");
      }
    };

    const canvas = controls.domElement;
    canvas.addEventListener("touchstart", handleTouchStart, { passive: true });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: true });
    canvas.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
    };
  }, [cameraEnabled]);

  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[gridWidth / 2, 20, gridHeight + 10]}
        fov={50}
      />
      <OrbitControls
        ref={controlsRef}
        enablePan={cameraEnabled}
        enableZoom={cameraEnabled}
        enableRotate={cameraEnabled}
        minDistance={10}
        maxDistance={60}
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2.2}
        target={[gridWidth / 2, 0, gridHeight / 2]}
        zoomSpeed={0.8}
        rotateSpeed={0.6}
        panSpeed={0.6}
      />

      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={0.8}
        castShadow
        shadow-mapSize={shadowMapSize}
      />
      <directionalLight position={[-10, 10, -10]} intensity={0.3} />

      <Suspense fallback={null}>
        {/* Bus shell renders before grid so translucent geometry appears behind opaque objects */}
        {houseType === "school-bus" && (
          <BusShell
            gridWidth={gridWidth}
            gridHeight={gridHeight}
            lowEndMode={quality.lowEndGeometry}
          />
        )}
        <Grid />
        {furniture.map((item) => (
          <Furniture3D key={item.id} item={item} />
        ))}
        <MathChallenge3D />
        <BlueprintLabels />
        <Environment preset="city" />

        {/* Particle effects for juice events */}
        <JuiceParticles />
      </Suspense>

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[gridWidth / 2, -0.01, gridHeight / 2]}
        receiveShadow
      >
        <planeGeometry args={[gridWidth + 4, gridHeight + 4]} />
        <shadowMaterial opacity={0.15} />
      </mesh>
    </>
  );
}

export function Scene() {
  const quality = useAdaptiveQuality();
  const { gridWidth, gridHeight } = useDesignStore();
  const { dragState, setDragState } = useToolStore();
  const { addFurniture } = useDesignStore();
  const { trigger } = useJuice();

  // Memoize canvas settings based on quality
  const canvasSettings = useMemo(
    () => ({
      gl: {
        antialias: quality.antialias,
        alpha: true,
        powerPreference: "high-performance" as const,
      },
      dpr: quality.dpr,
    }),
    [quality],
  );

  // Drop handling state
  const [isDragOver, setIsDragOver] = useState(false);
  const [shakeCanvas, setShakeCanvas] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    console.log('[Scene] Drag over:', { dragState, isDragging: dragState.isDragging });
    if (dragState.isDragging) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // Only clear drag over if we're actually leaving the container
    // not just entering a child element
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX;
    const y = e.clientY;

    // Check if mouse is outside the container bounds
    if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const furnitureType = dragState.draggedFurnitureType;
    console.log('[Scene] Drop event:', { furnitureType, dragState });
    if (!furnitureType) return;

    // Calculate grid position from client coordinates
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert to grid coordinates
    const gridX = Math.floor((x / rect.width) * gridWidth);
    const gridY = Math.floor((y / rect.height) * gridHeight);

    console.log('[Scene] Calculated position:', { clientX: e.clientX, clientY: e.clientY, x, y, gridX, gridY, gridWidth, gridHeight });

    // Add furniture
    const definition = getFurnitureDefinition(furnitureType);
    console.log('[Scene] Furniture definition:', definition);
    if (definition && gridX >= 0 && gridX + definition.width <= gridWidth && gridY >= 0 && gridY + definition.height <= gridHeight) {
      console.log('[Scene] Placing furniture at:', gridX, gridY);
      addFurniture({
        id: `furniture_${Date.now()}`,
        type: furnitureType,
        x: gridX,
        y: gridY,
        width: definition.width,
        height: definition.height,
        rotation: 0,
      });

      // Trigger shake effect
      setShakeCanvas(true);
      setTimeout(() => setShakeCanvas(false), 300);

      // Trigger lego dust particles
      trigger('place_item', [gridX + definition.width / 2, 0.5, gridY + definition.height / 2]);
    } else {
      console.log('[Scene] Cannot place - out of bounds or no definition');
    }

    // Clear drag state
    setDragState({
      isDragging: false,
      draggedFurnitureType: null,
      dragPosition: null,
    });
  };

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        // Lego baseplate green or "playroom" style
        backgroundColor: "#f0f4f8",
        backgroundImage: `
        radial-gradient(#e2e8f0 15%, transparent 16%),
        radial-gradient(#e2e8f0 15%, transparent 16%)
      `,
        backgroundSize: "20px 20px",
        backgroundPosition: "0 0, 10px 10px",
      }}
    >
      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Corner markings - blueprint style */}
      <div className="absolute top-3 left-3 flex gap-0.5 opacity-30 pointer-events-none">
        <div className="w-12 h-px bg-white/60" />
        <div className="w-px h-12 bg-white/60" />
      </div>
      <div className="absolute top-3 right-3 flex gap-0.5 opacity-30 pointer-events-none">
        <div className="w-12 h-px bg-white/60" />
        <div className="w-px h-12 bg-white/60" />
      </div>
      <div className="absolute bottom-3 left-3 flex gap-0.5 opacity-30 pointer-events-none">
        <div className="w-12 h-px bg-white/60" />
        <div className="w-px h-12 bg-white/60" />
      </div>
      <div className="absolute bottom-3 right-3 flex gap-0.5 opacity-30 pointer-events-none">
        <div className="w-12 h-px bg-white/60" />
        <div className="w-px h-12 bg-white/60" />
      </div>

      {/* Compass rose */}
      <div className="absolute top-4 right-4 opacity-15 pointer-events-none hidden sm:block">
        <Compass size={40} strokeWidth={1} className="text-white/40" />
      </div>

      {/* Scale marker */}
      <ScaleMarker />

      {/* Title block marking */}
      <div className="absolute top-3 left-3 pointer-events-none opacity-20">
        <div className="text-[7px] font-mono text-white/60 uppercase tracking-widest">
          Fig 1.0 • Floor Plan
        </div>
      </div>

      {/* 2D Drag ghost preview */}
      {dragState.isDragging && dragState.draggedFurnitureType && (
        <DragGhostPreview
          furnitureType={dragState.draggedFurnitureType}
        />
      )}

      {/* Drag overlay */}
      {isDragOver && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-50">
          <div className="bg-primary/20 border-2 border-primary/50 backdrop-blur-sm rounded-2xl px-6 py-3">
            <p className="text-primary font-semibold text-sm">Drop to place</p>
          </div>
        </div>
      )}

      {/* Canvas with shake effect */}
      <div
        className={`w-full h-full transition-transform duration-100 ease-out ${
          shakeCanvas ? 'scale-[1.015] rotate-1' : ''
        }`}
      >
        <Canvas className="touch-none relative z-10" {...canvasSettings}>
          <SceneContent />
        </Canvas>
      </div>
    </div>
  );
}
