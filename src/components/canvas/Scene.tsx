import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Suspense } from 'react';
import { Grid } from './Grid';
import { Furniture3D } from './Furniture3D';
import { MathChallenge3D } from './MathChallenge3D';
import { BlueprintLabels } from './BlueprintLabels';
import { useDesignStore } from '../../stores/designStore';
import { useToolStore } from '../../stores/toolStore';

function SceneContent() {
  const { gridWidth, gridHeight, furniture } = useDesignStore();
  const { currentTool } = useToolStore();

  // Camera only moves when in "select" mode
  const cameraEnabled = currentTool === 'select';

  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[gridWidth / 2, 20, gridHeight + 10]}
        fov={50}
      />
      <OrbitControls
        enablePan={cameraEnabled}
        enableZoom={cameraEnabled}
        enableRotate={cameraEnabled}
        minDistance={10}
        maxDistance={60}
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2.2}
        target={[gridWidth / 2, 0, gridHeight / 2]}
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
