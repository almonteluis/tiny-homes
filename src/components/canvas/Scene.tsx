import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Suspense, useEffect, useRef } from 'react';
import { Grid } from './Grid';
import { Furniture3D } from './Furniture3D';
import { MathChallenge3D } from './MathChallenge3D';
import { BlueprintLabels } from './BlueprintLabels';
import { useDesignStore } from '../../stores/designStore';
import { useToolStore } from '../../stores/toolStore';
import { useSelectionStore } from '../../stores/selectionStore';

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' | 'heavy' = 'light') => {
  if ('vibrate' in navigator) {
    const duration = type === 'light' ? 5 : type === 'medium' ? 10 : 15;
    navigator.vibrate(duration);
  }
};

function SceneContent() {
  const { gridWidth, gridHeight, furniture } = useDesignStore();
  const { currentTool } = useToolStore();
  const { isDragging } = useSelectionStore();
  const controlsRef = useRef<any>(null);

  // Camera only moves when in "select" mode AND not dragging an item
  const cameraEnabled = currentTool === 'select' && !isDragging;

  // Touch gesture detection for haptic feedback
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || !cameraEnabled) return;

    let lastPinchDistance = 0;
    let touchStartCount = 0;

    const handleTouchStart = (event: TouchEvent) => {
      touchStartCount = event.touches.length;

      // Detect pinch gesture start
      if (event.touches.length === 2) {
        const dx = event.touches[0].clientX - event.touches[1].clientX;
        const dy = event.touches[0].clientY - event.touches[1].clientY;
        lastPinchDistance = Math.sqrt(dx * dx + dy * dy);
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      // Detect pinch-to-zoom for haptic feedback
      if (event.touches.length === 2) {
        const dx = event.touches[0].clientX - event.touches[1].clientX;
        const dy = event.touches[0].clientY - event.touches[1].clientY;
        const currentDistance = Math.sqrt(dx * dx + dy * dy);

        // Trigger haptic on significant zoom change
        if (Math.abs(currentDistance - lastPinchDistance) > 20) {
          triggerHaptic('light');
          lastPinchDistance = currentDistance;
        }
      }
    };

    const handleTouchEnd = () => {
      // Haptic feedback when completing gestures
      if (touchStartCount === 2) {
        triggerHaptic('light');
      }
    };

    const canvas = controls.domElement;
    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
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
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={[-10, 10, -10]} intensity={0.3} />

      <Suspense fallback={null}>
        <Grid />
        {furniture.map((item) => (
          <Furniture3D key={item.id} item={item} />
        ))}
        <MathChallenge3D />
        <BlueprintLabels />
      </Suspense>

      {/* Ground plane for shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[gridWidth / 2, -0.01, gridHeight / 2]} receiveShadow>
        <planeGeometry args={[gridWidth + 4, gridHeight + 4]} />
        <shadowMaterial opacity={0.15} />
      </mesh>
    </>
  );
}

export function Scene() {
  return (
    <Canvas
      className="touch-none"
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <SceneContent />
    </Canvas>
  );
}
