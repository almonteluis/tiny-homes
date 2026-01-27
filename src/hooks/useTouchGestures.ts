import { useEffect, useRef } from 'react';

interface TouchGestureHandlers {
  onPinch?: (scale: number) => void;
  onPan?: (deltaX: number, deltaY: number) => void;
  onDoubleTap?: () => void;
}

/**
 * Hook to handle touch gestures for mobile canvas controls
 */
export function useTouchGestures(
  elementRef: React.RefObject<HTMLElement>,
  handlers: TouchGestureHandlers
) {
  const initialDistance = useRef<number>(0);
  const lastTapTime = useRef<number>(0);
  const lastTouches = useRef<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const getDistance = (touches: TouchList): number => {
      if (touches.length < 2) return 0;
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.sqrt(dx * dx + dy * dy);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        initialDistance.current = getDistance(e.touches);
      }

      // Store touch positions for pan detection
      lastTouches.current = Array.from(e.touches).map(touch => ({
        x: touch.clientX,
        y: touch.clientY,
      }));

      // Double tap detection
      const now = Date.now();
      if (now - lastTapTime.current < 300 && handlers.onDoubleTap) {
        handlers.onDoubleTap();
      }
      lastTapTime.current = now;
    };

    const handleTouchMove = (e: TouchEvent) => {
      // Pinch-to-zoom
      if (e.touches.length === 2 && handlers.onPinch) {
        const currentDistance = getDistance(e.touches);
        if (initialDistance.current > 0) {
          const scale = currentDistance / initialDistance.current;
          handlers.onPinch(scale);
        }
        initialDistance.current = currentDistance;
      }

      // Pan gesture (single finger)
      if (e.touches.length === 1 && handlers.onPan && lastTouches.current.length === 1) {
        const deltaX = e.touches[0].clientX - lastTouches.current[0].x;
        const deltaY = e.touches[0].clientY - lastTouches.current[0].y;
        handlers.onPan(deltaX, deltaY);
      }

      // Update last touches
      lastTouches.current = Array.from(e.touches).map(touch => ({
        x: touch.clientX,
        y: touch.clientY,
      }));
    };

    const handleTouchEnd = () => {
      initialDistance.current = 0;
      lastTouches.current = [];
    };

    element.addEventListener('touchstart', handleTouchStart, { passive: true });
    element.addEventListener('touchmove', handleTouchMove, { passive: true });
    element.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchmove', handleTouchMove);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  }, [elementRef, handlers]);
}
