import { useState, useCallback, useEffect, useRef } from 'react';
import { useXPStore } from '../stores/xpStore';
import { useStreakStore } from '../stores/streakStore';
import { useUnlockStore } from '../stores/unlockStore';
import { UNLOCKABLES, getFurnitureUnlockedAtLevel } from '../constants/unlockables';

interface UnlockToast {
  id: string;
  item: {
    id: string;
    name: string;
    description: string;
    icon: string;
  };
}

interface UseUnlockCheckReturn {
  unlockToasts: UnlockToast[];
  dismissToast: (id: string) => void;
  checkUnlocks: () => void;
  triggerLevelUpUnlocks: (newLevel: number) => void;
  triggerStreakUnlock: (streak: number) => void;
  triggerDesignCountUnlock: () => void;
}

/**
 * Hook for checking and triggering unlocks based on player progress
 * Integrates with XP, streak, and design count systems
 */
export function useUnlockCheck(): UseUnlockCheckReturn {
  const currentLevel = useXPStore((s) => s.currentLevel);
  const previousLevelRef = useRef(currentLevel);
  const currentStreak = useStreakStore((s) => s.currentStreak);
  const totalDesigns = useUnlockStore((s) => s.totalDesigns);
  const unlockedItems = useUnlockStore((s) => s.unlockedItems);
  const unlockItem = useUnlockStore((s) => s.unlockItem);

  // Store for active toasts
  const toastsRef = useRef<UnlockToast[]>([]);
  const [, setToastState] = useState<UnlockToast[]>([]);
  const toastListenersRef = useRef<Set<(toasts: UnlockToast[]) => void>>(new Set());

  const triggerToastUpdate = useCallback(() => {
    toastListenersRef.current.forEach((listener) => listener(toastsRef.current));
    setToastState([...toastsRef.current]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    toastsRef.current = toastsRef.current.filter((t) => t.id !== id);
    triggerToastUpdate();
  }, [triggerToastUpdate]);

  /**
   * Add a toast notification
   */
  const addToast = useCallback((item: UnlockToast['item']) => {
    const toast: UnlockToast = {
      id: `unlock-${Date.now()}-${Math.random()}`,
      item,
    };
    toastsRef.current = [...toastsRef.current, toast];
    triggerToastUpdate();

    // Auto-remove after 5 seconds
    setTimeout(() => {
      dismissToast(toast.id);
    }, 5000);
  }, [dismissToast, triggerToastUpdate]);

  /**
   * Check if an unlockable should be unlocked based on current progress
   */
  const checkSingleUnlock = useCallback((unlockable: typeof UNLOCKABLES[0]): boolean => {
    // Already unlocked
    if (unlockedItems.includes(unlockable.id)) return false;

    let shouldUnlock = false;

    switch (unlockable.requirement.type) {
      case 'level':
        shouldUnlock = currentLevel >= unlockable.requirement.value;
        break;
      case 'streak':
        shouldUnlock = currentStreak >= unlockable.requirement.value;
        break;
      case 'total-designs':
        shouldUnlock = totalDesigns >= unlockable.requirement.value;
        break;
      case 'achievement':
        // Achievement unlocks are handled separately
        break;
    }

    if (shouldUnlock) {
      unlockItem(unlockable.id);
      addToast({
        id: unlockable.id,
        name: unlockable.name,
        description: unlockable.description,
        icon: unlockable.icon,
      });

      // Unlock associated furniture items
      if (unlockable.furnitureIds) {
        unlockable.furnitureIds.forEach((furnitureId) => {
          unlockItem(`furniture-${furnitureId}`);
        });
      }

      return true;
    }

    return false;
  }, [currentLevel, currentStreak, totalDesigns, unlockedItems, unlockItem, addToast]);

  /**
   * Check all unlockables and award any that should be unlocked
   */
  const checkUnlocks = useCallback(() => {
    UNLOCKABLES.forEach((unlockable) => {
      checkSingleUnlock(unlockable);
    });
  }, [checkSingleUnlock]);

  /**
   * Handle level-up unlocks specifically
   */
  const triggerLevelUpUnlocks = useCallback((newLevel: number) => {
    // Get unlockables for this specific level
    const levelUnlockables = UNLOCKABLES.filter(
      (u) => u.requirement.type === 'level' && u.requirement.value === newLevel
    );

    levelUnlockables.forEach((unlockable) => {
      if (!unlockedItems.includes(unlockable.id)) {
        unlockItem(unlockable.id);
        addToast({
          id: unlockable.id,
          name: unlockable.name,
          description: unlockable.description,
          icon: unlockable.icon,
        });

        // Unlock associated furniture items
        if (unlockable.furnitureIds) {
          unlockable.furnitureIds.forEach((furnitureId) => {
            unlockItem(`furniture-${furnitureId}`);
          });
        }
      }
    });

    // Also unlock all furniture items that should be available at this level
    const furnitureIds = getFurnitureUnlockedAtLevel(newLevel);
    furnitureIds.forEach((furnitureId) => {
      unlockItem(`furniture-${furnitureId}`);
    });
  }, [unlockedItems, unlockItem, addToast]);

  /**
   * Handle streak-based unlocks
   */
  const triggerStreakUnlock = useCallback((streak: number) => {
    const streakUnlockables = UNLOCKABLES.filter(
      (u) => u.requirement.type === 'streak' && u.requirement.value === streak
    );

    streakUnlockables.forEach((unlockable) => {
      if (!unlockedItems.includes(unlockable.id)) {
        unlockItem(unlockable.id);
        addToast({
          id: unlockable.id,
          name: unlockable.name,
          description: unlockable.description,
          icon: unlockable.icon,
        });
      }
    });
  }, [unlockedItems, unlockItem, addToast]);

  /**
   * Handle design count unlocks
   */
  const triggerDesignCountUnlock = useCallback(() => {
    const designUnlockables = UNLOCKABLES.filter(
      (u) => u.requirement.type === 'total-designs'
    );

    designUnlockables.forEach((unlockable) => {
      if (!unlockedItems.includes(unlockable.id) && totalDesigns >= unlockable.requirement.value) {
        unlockItem(unlockable.id);
        addToast({
          id: unlockable.id,
          name: unlockable.name,
          description: unlockable.description,
          icon: unlockable.icon,
        });
      }
    });
  }, [totalDesigns, unlockedItems, unlockItem, addToast]);

  // Subscribe to toast updates
  useEffect(() => {
    const listener = (toasts: UnlockToast[]) => {
      setToastState(toasts);
    };

    toastListenersRef.current.add(listener);
    return () => {
      toastListenersRef.current.delete(listener);
    };
  }, []);

  // Watch for level changes and trigger unlocks
  useEffect(() => {
    if (currentLevel > previousLevelRef.current) {
      triggerLevelUpUnlocks(currentLevel);
    }
    previousLevelRef.current = currentLevel;
  }, [currentLevel, triggerLevelUpUnlocks]);

  // Return current toasts
  const [currentToasts, setCurrentToasts] = useState<UnlockToast[]>([]);

  useEffect(() => {
    const listener = (toasts: UnlockToast[]) => {
      setCurrentToasts(toasts);
    };

    toastListenersRef.current.add(listener);
    return () => {
      toastListenersRef.current.delete(listener);
    };
  }, []);

  return {
    unlockToasts: currentToasts,
    dismissToast,
    checkUnlocks,
    triggerLevelUpUnlocks,
    triggerStreakUnlock,
    triggerDesignCountUnlock,
  };
}

/**
 * Hook to check if a specific furniture item is unlocked
 */
export function useFurnitureUnlock(furnitureId: string): boolean {
  const currentLevel = useXPStore((s) => s.currentLevel);
  const unlockedItems = useUnlockStore((s) => s.unlockedItems);

  // Check if specifically unlocked
  if (unlockedItems.includes(`furniture-${furnitureId}`)) {
    return true;
  }

  // Check if any unlockable contains this furniture and is unlocked
  const unlockableWithFurniture = UNLOCKABLES.find((u) =>
    u.furnitureIds?.includes(furnitureId) && unlockedItems.includes(u.id)
  );

  if (unlockableWithFurniture) {
    return true;
  }

  // Check level-based unlocks from furniture constants
  const { isFurnitureUnlocked } = require('../constants/furniture');
  const { getFurnitureDefinition } = require('../constants/furniture');
  const furniture = getFurnitureDefinition(furnitureId);

  if (furniture && isFurnitureUnlocked(furniture, currentLevel)) {
    return true;
  }

  // Default: assume unlocked if no specific requirements
  return true;
}
