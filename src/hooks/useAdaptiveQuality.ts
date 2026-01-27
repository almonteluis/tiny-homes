import { useMemo } from 'react';
import { useMediaQuery } from './useMediaQuery';

/**
 * Quality settings for adaptive performance
 */
export type QualityLevel = 'low' | 'medium' | 'high';

/**
 * Adaptive quality configuration
 */
export interface AdaptiveQuality {
  /** Quality level based on device capabilities */
  level: QualityLevel;
  /** Whether to use simplified geometry */
  lowEndGeometry: boolean;
  /** Device pixel ratio for canvas */
  dpr: 1 | 2;
  /** Shadow map resolution */
  shadowMapSize: number;
  /** Whether to enable antialiasing */
  antialias: boolean;
}

/**
 * Detects if device is likely low-end based on heuristics
 */
function isLowEndDevice(): boolean {
  if (typeof window === 'undefined') return false;

  // Check for mobile + touch
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );

  // Check for small screen (likely mobile)
  const smallScreen = window.innerWidth < 768;

  // Check for low memory if available (Chrome only)
  const lowMemory = 'deviceMemory' in navigator && (navigator as any).deviceMemory <= 4;

  // Check for low core count if available (Chrome only)
  const lowCores = 'hardwareConcurrency' in navigator && (navigator as any).hardwareConcurrency <= 4;

  return isMobile && (smallScreen || lowMemory || lowCores);
}

/**
 * Hook for adaptive quality settings based on device capabilities
 *
 * Detects low-end mobile devices and returns optimized quality settings
 * to improve performance on constrained hardware.
 *
 * @example
 * ```tsx
 * const quality = useAdaptiveQuality();
 *
 * <Canvas dpr={quality.dpr}>
 *   <BusShell lowEnd={quality.lowEndGeometry} />
 *   <directionalLight shadow-mapSize={[quality.shadowMapSize, quality.shadowMapSize]} />
 * </Canvas>
 * ```
 */
export function useAdaptiveQuality(): AdaptiveQuality {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTouch = useMediaQuery('(hover: none)');

  const quality = useMemo<AdaptiveQuality>(() => {
    const lowEnd = isLowEndDevice() || (isMobile && isTouch);

    return {
      level: lowEnd ? 'low' : isMobile ? 'medium' : 'high',
      lowEndGeometry: lowEnd,
      dpr: lowEnd ? 1 : 2,
      shadowMapSize: lowEnd ? 1024 : 2048,
      antialias: !lowEnd,
    };
  }, [isMobile, isTouch]);

  return quality;
}
