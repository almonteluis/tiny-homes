/**
 * Particles Component
 *
 * React Three Fiber particle effects system for visual feedback.
 * Supports multiple particle types with configurable colors, count, and spread.
 * Auto-cleanup after animation completes.
 *
 * Particle Types:
 * - burst: Explosive outward burst from a point
 * - trail: Following trail effect
 * - confetti: Celebration-style falling particles
 */

import { useEffect, useRef, useMemo, useState, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { colors } from '../../constants/colors';

export type ParticleType = 'burst' | 'trail' | 'confetti';

export interface ParticleSystemProps {
  type?: ParticleType;
  position?: [number, number, number];
  color?: string;
  count?: number;
  spread?: number;
  lifetime?: number; // seconds
  size?: number;
  onComplete?: () => void;
  enabled?: boolean;
}

interface Particle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  size: number;
  color: THREE.Color;
  initialY: number;
}

const BRAND_COLORS = [
  colors.primary, // Deep Moss Green
  '#C67B4E', // Terracotta
  '#4A7C59', // Forest Green
  '#8B5A2B', // Earth brown
];

/**
 * Get a random brand color for particles
 */
function getRandomBrandColor(): THREE.Color {
  return new THREE.Color(BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)]);
}

/**
 * Create initial particles based on type
 */
function createParticles(
  type: ParticleType,
  position: [number, number, number],
  count: number,
  spread: number,
  lifetime: number,
  baseColor: string,
  size: number
): Particle[] {
  const pos = new THREE.Vector3(...position);
  const color = baseColor ? new THREE.Color(baseColor) : getRandomBrandColor();
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    let velocity: THREE.Vector3;
    let particlePos: THREE.Vector3;

    switch (type) {
      case 'burst':
        // Explosive outward burst
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const speed = spread * (0.5 + Math.random() * 0.5);

        velocity = new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * speed,
          Math.abs(Math.cos(phi)) * speed * 0.5 + spread * 0.3, // Upward bias
          Math.sin(phi) * Math.sin(theta) * speed
        );

        particlePos = pos.clone();
        break;

      case 'trail':
        // Trail particles spread out slightly
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * spread * 0.3;

        velocity = new THREE.Vector3(
          Math.cos(angle) * radius * 0.5,
          (Math.random() - 0.5) * spread * 0.2,
          Math.sin(angle) * radius * 0.5
        );

        particlePos = pos.clone();
        particlePos.y += (Math.random() - 0.5) * 0.5;
        break;

      case 'confetti':
        // Falling confetti from above
        const x = pos.x + (Math.random() - 0.5) * spread;
        const z = pos.z + (Math.random() - 0.5) * spread;

        velocity = new THREE.Vector3(
          (Math.random() - 0.5) * spread * 0.3,
          -spread * (0.3 + Math.random() * 0.3), // Falling down
          (Math.random() - 0.5) * spread * 0.3
        );

        particlePos = new THREE.Vector3(x, pos.y + 2 + Math.random() * 2, z);
        break;

      default:
        velocity = new THREE.Vector3();
        particlePos = pos.clone();
    }

    particles.push({
      position: particlePos,
      velocity,
      life: lifetime * (0.7 + Math.random() * 0.3), // Vary lifetime slightly
      maxLife: lifetime,
      size: size * (0.5 + Math.random() * 0.5),
      color: baseColor ? color : getRandomBrandColor(),
      initialY: particlePos.y,
    });
  }

  return particles;
}

/**
 * Particle System Component
 *
 * Renders animated particles using React Three Fiber points.
 *
 * @example
 * <Particles type="burst" position={[0, 1, 0]} count={30} />
 */
export function Particles({
  type = 'burst',
  position = [0, 0, 0],
  color,
  count = 20,
  spread = 2,
  lifetime = 1.5,
  size = 0.08,
  onComplete,
  enabled = true,
}: ParticleSystemProps) {
  const particlesRef = useRef<Particle[]>([]);
  const geometryRef = useRef<THREE.BufferGeometry | null>(null);
  const materialRef = useRef<THREE.PointsMaterial | null>(null);
  const ageRef = useRef(0);
  const hasCompletedRef = useRef(false);

  // Initialize particles
  useEffect(() => {
    if (!enabled) {
      particlesRef.current = [];
      return;
    }

    particlesRef.current = createParticles(
      type,
      position,
      count,
      spread,
      lifetime,
      color || '',
      size
    );

    ageRef.current = 0;
    hasCompletedRef.current = false;

    return () => {
      particlesRef.current = [];
    };
  }, [enabled, type, position, count, spread, lifetime, color, size]);

  // Create geometry and material
  const [geometry, material] = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const mat = new THREE.PointsMaterial({
      size,
      transparent: true,
      opacity: 1,
      vertexColors: true,
      sizeAttenuation: true,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });

    return [geom, mat];
  }, [size]);

  // Update particles each frame
  useFrame((_state, delta) => {
    if (!enabled || particlesRef.current.length === 0) return;

    const particles = particlesRef.current;
    ageRef.current += delta;

    // Check if animation is complete
    if (ageRef.current >= lifetime && !hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onComplete?.();
      return;
    }

    // Update particle positions and colors
    const positions: number[] = [];
    const colorArray: number[] = [];
    const sizes: number[] = [];

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const age = ageRef.current;

      if (age >= p.maxLife) continue;

      // Update position
      p.position.addScaledVector(p.velocity, delta);

      // Gravity for confetti
      if (type === 'confetti') {
        p.velocity.y -= delta * 2; // Gravity
        // Add some sway
        p.velocity.x += Math.sin(age * 3 + i) * delta * 0.5;
      } else if (type === 'burst') {
        // Gravity and air resistance
        p.velocity.y -= delta * 1.5;
        p.velocity.multiplyScalar(0.98);
      }

      // Calculate life progress (0 = born, 1 = dead)
      const lifeProgress = age / p.maxLife;

      // Fade out near end of life
      const opacity = 1 - Math.pow(lifeProgress, 2);

      if (opacity > 0.01) {
        positions.push(p.position.x, p.position.y, p.position.z);
        colorArray.push(p.color.r, p.color.g, p.color.b);
        sizes.push(p.size * opacity);
      }
    }

    // Update geometry
    if (geometryRef.current) {
      geometryRef.current.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(positions, 3)
      );
      geometryRef.current.setAttribute(
        'color',
        new THREE.Float32BufferAttribute(colorArray, 3)
      );
      geometryRef.current.setAttribute(
        'size',
        new THREE.Float32BufferAttribute(sizes, 1)
      );

      geometryRef.current.attributes.position.needsUpdate = true;
      geometryRef.current.attributes.color.needsUpdate = true;
      geometryRef.current.attributes.size.needsUpdate = true;
    }

    // Update material opacity
    if (materialRef.current) {
      materialRef.current.opacity = Math.min(1, ageRef.current * 3); // Fade in
    }
  });

  return (
    <points ref={(_ref) => {
      // Store refs for geometry and material
      if (_ref) {
        const points = _ref as unknown as THREE.Points;
        geometryRef.current = points.geometry;
        materialRef.current = points.material as THREE.PointsMaterial;
      }
    }} geometry={geometry} material={material}>
      <bufferGeometry ref={geometryRef} />
    </points>
  );
}

/**
 * Hook to trigger particles imperatively
 *
 * @example
 * const { triggerBurst, triggerConfetti } = useParticleTrigger();
 *
 * <button onClick={() => triggerBurst([0, 1, 0])}>Burst!</button>
 * {particles}
 */
export interface ParticleTrigger {
  triggerBurst: (position: [number, number, number], options?: Partial<ParticleSystemProps>) => void;
  triggerConfetti: (position: [number, number, number], options?: Partial<ParticleSystemProps>) => void;
  triggerTrail: (position: [number, number, number], options?: Partial<ParticleSystemProps>) => void;
  particles: JSX.Element | null;
}

export function useParticleTrigger(): ParticleTrigger {
  const [particleConfig, setParticleConfig] = useState<{
    key: number;
    type: ParticleType;
    position: [number, number, number];
    options: Partial<ParticleSystemProps>;
  } | null>(null);

  const triggerBurst = useCallback(
    (position: [number, number, number], options?: Partial<ParticleSystemProps>) => {
      setParticleConfig({ key: Date.now(), type: 'burst', position, options: options || {} });
    },
    []
  );

  const triggerConfetti = useCallback(
    (position: [number, number, number], options?: Partial<ParticleSystemProps>) => {
      setParticleConfig({ key: Date.now(), type: 'confetti', position, options: options || {} });
    },
    []
  );

  const triggerTrail = useCallback(
    (position: [number, number, number], options?: Partial<ParticleSystemProps>) => {
      setParticleConfig({ key: Date.now(), type: 'trail', position, options: options || {} });
    },
    []
  );

  const particles = useMemo(() => {
    if (!particleConfig) return null;

    const { key, type, position, options } = particleConfig;

    return (
      <Particles
        key={key}
        type={type}
        position={position}
        {...options}
        onComplete={() => setParticleConfig(null)}
      />
    );
  }, [particleConfig]);

  return { triggerBurst, triggerConfetti, triggerTrail, particles };
}
