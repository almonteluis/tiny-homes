/**
 * Haptic Feedback Hook
 *
 * Centralized haptic feedback for touch devices.
 * Provides pre-defined patterns for different UI actions.
 * Respects prefers-reduced-motion media query.
 *
 * Patterns:
 * - click: Light tap for button clicks
 * - place: Medium vibration for placement actions
 * - achievement: Celebratory pattern
 * - levelUp: Ascending pattern for level ups
 * - warning: Warning pattern for errors
 */

import { useEffect, useCallback, useRef } from 'react';

// Check if haptic feedback is available
const isHapticAvailable = (): boolean => {
  return typeof navigator !== 'undefined' && 'vibrate' in navigator;
};

// Check if user prefers reduced motion
const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export type HapticPattern = 'click' | 'place' | 'select' | 'achievement' | 'levelUp' | 'warning' | 'success' | 'error';

interface HapticPatterns {
  [key: string]: number | number[];
}

// Haptic pattern definitions in milliseconds
const PATTERNS: HapticPatterns = {
  // Single light tap
  click: 5,

  // Medium tap for placement
  place: 10,

  // Double tap for selection
  select: [5, 30, 5],

  // Success pattern - two quick taps
  success: [10, 50, 15],

  // Achievement - celebratory pattern
  achievement: [20, 50, 30, 50, 40],

  // Level up - ascending pattern
  levelUp: [10, 40, 20, 40, 30, 40, 50],

  // Warning - longer vibration
  warning: [30, 100, 30],

  // Error - distinctive pattern
  error: [50, 50, 50, 50],
};

/**
 * Trigger haptic feedback
 *
 * @param pattern - The haptic pattern to trigger
 * @param intensity - Optional intensity multiplier (0.5-2, default 1)
 */
export function triggerHaptic(pattern: HapticPattern, intensity: number = 1): void {
  if (!isHapticAvailable() || prefersReducedMotion()) return;

  const vibrationPattern = PATTERNS[pattern];
  if (!vibrationPattern) return;

  try {
    // Scale the pattern by intensity
    let scaledPattern: number | number[];

    if (typeof vibrationPattern === 'number') {
      scaledPattern = Math.round(vibrationPattern * intensity);
    } else {
      scaledPattern = vibrationPattern.map((v) => Math.round(v * intensity));
    }

    navigator.vibrate(scaledPattern);
  } catch {
    // Silently fail if vibration is not supported
  }
}

/**
 * Hook for haptic feedback
 *
 * @example
 * const { hapticClick, hapticPlace, hapticAchievement } = useHapticFeedback();
 *
 * <button onClick={hapticClick}>Click me</button>
 */
export interface UseHapticFeedbackReturn {
  trigger: (pattern: HapticPattern, intensity?: number) => void;
  click: () => void;
  place: () => void;
  select: () => void;
  success: () => void;
  achievement: () => void;
  levelUp: () => void;
  warning: () => void;
  error: () => void;
  isAvailable: boolean;
  prefersReduced: boolean;
}

export function useHapticFeedback(): UseHapticFeedbackReturn {
  const isAvailableRef = useRef(isHapticAvailable());
  const prefersReducedRef = useRef(prefersReducedMotion());

  // Update reduced motion preference on change
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = () => {
      prefersReducedRef.current = mediaQuery.matches;
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const trigger = useCallback((pattern: HapticPattern, intensity?: number) => {
    triggerHaptic(pattern, intensity);
  }, []);

  const click = useCallback(() => trigger('click'), [trigger]);
  const place = useCallback(() => trigger('place'), [trigger]);
  const select = useCallback(() => trigger('select'), [trigger]);
  const success = useCallback(() => trigger('success'), [trigger]);
  const achievement = useCallback(() => trigger('achievement'), [trigger]);
  const levelUp = useCallback(() => trigger('levelUp'), [trigger]);
  const warning = useCallback(() => trigger('warning'), [trigger]);
  const error = useCallback(() => trigger('error'), [trigger]);

  return {
    trigger,
    click,
    place,
    select,
    success,
    achievement,
    levelUp,
    warning,
    error,
    isAvailable: isAvailableRef.current,
    prefersReduced: prefersReducedRef.current,
  };
}

/**
 * Simpler hook that just provides a trigger function
 */
export function useHaptic(): (pattern: HapticPattern, intensity?: number) => void {
  const { trigger } = useHapticFeedback();
  return trigger;
}

/**
 * Hook to trigger haptic feedback on value change
 *
 * @example
 * useHapticOnChange(isSuccess, 'success');
 */
export function useHapticOnChange(
  value: boolean,
  pattern: HapticPattern,
  deps: React.DependencyList = []
): void {
  const { trigger } = useHapticFeedback();
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (value !== prevValueRef.current && value) {
      trigger(pattern);
    }
    prevValueRef.current = value;
  }, [value, trigger, pattern, ...deps]);
}

/**
 * Hook to trigger different haptics based on boolean conditions
 *
 * @example
 * useHapticConditional(isSuccess, 'success', 'error');
 */
export function useHapticConditional(
  condition: boolean,
  truePattern: HapticPattern,
  falsePattern?: HapticPattern
): void {
  const { trigger } = useHapticFeedback();
  const prevConditionRef = useRef(condition);

  useEffect(() => {
    if (condition !== prevConditionRef.current) {
      if (condition) {
        trigger(truePattern);
      } else if (falsePattern) {
        trigger(falsePattern);
      }
      prevConditionRef.current = condition;
    }
  }, [condition, truePattern, falsePattern, trigger]);
}
