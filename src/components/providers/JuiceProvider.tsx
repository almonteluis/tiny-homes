import { createContext, ReactNode, useState, useCallback, useRef } from "react";
import { playSound, type SoundName } from "../../utils/soundManager";
import { triggerHaptic, type HapticPattern } from "../../hooks/useHapticFeedback";

export type JuiceEffect =
  | "click"
  | "hover"
  | "place_item"
  | "delete_item"
  | "success"
  | "error"
  | "confetti"
  | "level_up"
  | "achievement"
  | "budget_warning"
  | "room_created";

export interface JuiceContextType {
  trigger: (effect: JuiceEffect, position?: [number, number, number]) => void;
  subscribe: (
    callback: (
      effect: JuiceEffect,
      position?: [number, number, number],
    ) => void,
  ) => () => void;
}

export const JuiceContext = createContext<JuiceContextType | null>(null);

// Mapping from JuiceEffect to SoundName
const EFFECT_TO_SOUND: Record<JuiceEffect, SoundName> = {
  click: "click",
  hover: "hover",
  place_item: "placeFurniture",
  delete_item: "removeItem",
  success: "challengeComplete",
  error: "challengeFail",
  confetti: "achievementUnlock",
  level_up: "levelUp",
  achievement: "achievementUnlock",
  budget_warning: "budgetWarning",
  room_created: "achievementUnlock",
};

// Mapping from JuiceEffect to HapticPattern
const EFFECT_TO_HAPTIC: Record<JuiceEffect, HapticPattern> = {
  click: "click",
  hover: "click",
  place_item: "place",
  delete_item: "error",
  success: "success",
  error: "error",
  confetti: "achievement",
  level_up: "levelUp",
  achievement: "achievement",
  budget_warning: "warning",
  room_created: "achievement",
};

export function JuiceProvider({ children }: { children: ReactNode }) {
  const [enabled] = useState(true);

  // Simple event bus for visual effects (particles, etc.)
  const listenersRef = useRef<
    Set<(effect: JuiceEffect, pos?: [number, number, number]) => void>
  >(new Set());

  const subscribe = useCallback(
    (
      callback: (effect: JuiceEffect, pos?: [number, number, number]) => void,
    ) => {
      listenersRef.current.add(callback);
      return () => {
        listenersRef.current.delete(callback);
      };
    },
    [],
  );

  const trigger = useCallback(
    (effect: JuiceEffect, position?: [number, number, number]) => {
      if (!enabled) return;

      // Audio Feedback
      playSound(EFFECT_TO_SOUND[effect]);

      // Haptic Feedback
      triggerHaptic(EFFECT_TO_HAPTIC[effect]);

      // Visual Feedback (Notify subscribers like Scene/Particles)
      listenersRef.current.forEach((listener) => listener(effect, position));
    },
    [enabled],
  );

  return (
    <JuiceContext.Provider value={{ trigger, subscribe }}>
      {children}
    </JuiceContext.Provider>
  );
}
