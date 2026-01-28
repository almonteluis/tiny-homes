/**
 * useSoundEffects Hook
 *
 * React hook for playing sound effects with automatic lifecycle management.
 * Respects user's mute preference and handles audio context state.
 */

import { useCallback, useEffect, useRef } from 'react';
import { soundManager, playSound, type SoundName } from '../utils/soundManager';

export interface UseSoundEffectsReturn {
  playSound: (soundName: SoundName) => void;
  isMuted: boolean;
  toggleMute: () => boolean;
}

/**
 * Hook for playing sound effects
 *
 * Automatically handles:
 * - Audio context initialization on user interaction
 * - Mute state from localStorage
 * - Cleanup on unmount
 *
 * @example
 * const { playSound, isMuted, toggleMute } = useSoundEffects();
 *
 * <button onClick={() => playSound('click')}>Click me</button>
 */
export function useSoundEffects(): UseSoundEffectsReturn {
  const isInitializedRef = useRef(false);

  // Initialize audio context on first user interaction
  const initializeAudio = useCallback(() => {
    if (!isInitializedRef.current) {
      // Silent call to initialize the audio context
      soundManager.play('hover');
      isInitializedRef.current = true;
    }
  }, []);

  // Play sound with automatic initialization
  const playSoundEffect = useCallback(
    (soundName: SoundName) => {
      initializeAudio();
      playSound(soundName);
    },
    [initializeAudio]
  );

  // Toggle mute
  const toggleMute = useCallback(() => {
    return soundManager.toggleMute();
  }, []);

  // Get current mute state
  const isMuted = soundManager.isSoundMuted();

  return {
    playSound: playSoundEffect,
    isMuted,
    toggleMute,
  };
}

/**
 * Simpler hook that just returns the play function
 * Use this when you don't need mute controls
 *
 * @example
 * const playSound = usePlaySound();
 * <button onClick={() => playSound('click')}>Click me</button>
 */
export function usePlaySound(): (soundName: SoundName) => void {
  const { playSound } = useSoundEffects();
  return playSound;
}

/**
 * Hook to play a specific sound on trigger
 *
 * @example
 * useSoundOnSuccess(isSuccessful, 'challengeComplete');
 */
export function useSoundOnSuccess(
  trigger: boolean,
  soundName: SoundName,
  options?: { resetOnUnmount?: boolean }
): void {
  const { playSound } = useSoundEffects();
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (trigger && !hasPlayedRef.current) {
      playSound(soundName);
      hasPlayedRef.current = true;
    }

    if (options?.resetOnUnmount) {
      return () => {
        hasPlayedRef.current = false;
      };
    }
  }, [trigger, soundName, playSound, options?.resetOnUnmount]);

  // Reset hasPlayed when trigger becomes false
  useEffect(() => {
    if (!trigger) {
      hasPlayedRef.current = false;
    }
  }, [trigger]);
}

/**
 * Hook to play different sounds based on boolean conditions
 * Useful for success/failure scenarios
 *
 * @example
 * useSoundConditional(isSuccess, 'challengeComplete', 'challengeFail');
 */
export function useSoundConditional(
  condition: boolean,
  trueSound: SoundName,
  falseSound?: SoundName
): void {
  const { playSound } = useSoundEffects();
  const prevConditionRef = useRef<boolean>(condition);

  useEffect(() => {
    // Only play sound when condition changes
    if (condition !== prevConditionRef.current) {
      if (condition) {
        playSound(trueSound);
      } else if (falseSound) {
        playSound(falseSound);
      }
      prevConditionRef.current = condition;
    }
  }, [condition, trueSound, falseSound, playSound]);
}

/**
 * Hook for UI hover sounds with debouncing
 * Prevents playing too many hover sounds
 *
 * @example
 * const bindHoverSound = useHoverSound();
 * <button {...bindHoverSound()}>Hover me</button>
 */
export function useHoverSound(delay: number = 100): () => {
  onMouseEnter: () => void;
} {
  const { playSound } = useSoundEffects();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onMouseEnter = useCallback(() => {
    if (timeoutRef.current) return;

    playSound('hover');
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
    }, delay);
  }, [playSound, delay]);

  return useCallback(() => ({ onMouseEnter }), [onMouseEnter]);
}
