import { useEffect, useRef, useCallback } from 'react';
import { useDesignStore } from '../stores/designStore';
import { useGameStateStore } from '../stores/gameStateStore';
import { useBudgetStore } from '../stores/budgetStore';
import { useToolStore } from '../stores/toolStore';
import {
  saveAutoSave,
  loadAutoSave,
  serializeDesignState,
  deserializeDesignState,
  clearAutoSave,
  type SavedDesign,
} from '../utils/persistence';

const AUTO_SAVE_INTERVAL = 30000; // 30 seconds

interface UseAutoSaveOptions {
  enabled?: boolean;
  onSave?: (success: boolean) => void;
  onRestore?: (design: SavedDesign) => void;
}

export function useAutoSave(options: UseAutoSaveOptions = {}) {
  const { enabled = true, onSave, onRestore } = options;

  const designStore = useDesignStore();
  const gameStateStore = useGameStateStore();
  const budgetStore = useBudgetStore();
  const toolStore = useToolStore();

  const intervalRef = useRef<number | null>(null);
  const hasChangesRef = useRef(false);
  const lastSaveDataRef = useRef<string>('');

  /**
   * Perform auto-save
   */
  const performAutoSave = useCallback(() => {
    if (!enabled) return;

    const designSnapshot = designStore.getSnapshot();
    const serializedDesign = serializeDesignState(designSnapshot);

    const saveData: SavedDesign = {
      id: 'autosave',
      name: 'Auto-save',
      timestamp: Date.now(),
      designState: serializedDesign,
      gameState: {
        selectedHouseType: gameStateStore.selectedHouseType,
        hasCompletedOnboarding: gameStateStore.hasCompletedOnboarding,
      },
      budgetState: {
        currentLevel: budgetStore.currentLevel,
        budgetEnabled: budgetStore.budgetEnabled,
      },
      toolState: {
        currentTool: toolStore.currentTool,
        roomColorIndex: toolStore.roomColorIndex,
      },
    };

    // Check if data has actually changed
    const currentData = JSON.stringify(saveData);
    if (currentData === lastSaveDataRef.current) {
      return; // No changes, skip save
    }

    const success = saveAutoSave(saveData);
    if (success) {
      hasChangesRef.current = false;
      lastSaveDataRef.current = currentData;
    }

    onSave?.(success);
  }, [
    enabled,
    designStore,
    gameStateStore.selectedHouseType,
    gameStateStore.hasCompletedOnboarding,
    budgetStore.currentLevel,
    budgetStore.budgetEnabled,
    toolStore.currentTool,
    toolStore.roomColorIndex,
    onSave,
  ]);

  /**
   * Restore from auto-save
   */
  const restoreAutoSave = useCallback(() => {
    const saved = loadAutoSave();
    if (!saved) return false;

    try {
      // Restore design state
      const designState = deserializeDesignState(saved.designState);
      designStore.restoreSnapshot(designState);

      // Restore game state
      if (saved.gameState.selectedHouseType) {
        gameStateStore.selectHouseType(saved.gameState.selectedHouseType);
      }

      // Restore budget state
      budgetStore.setLevel(saved.budgetState.currentLevel);
      budgetStore.setBudgetEnabled(saved.budgetState.budgetEnabled);

      // Restore tool state
      toolStore.setTool(saved.toolState.currentTool as any);
      toolStore.setRoomColorIndex(saved.toolState.roomColorIndex);

      // Update last save data reference
      lastSaveDataRef.current = JSON.stringify(saved);
      hasChangesRef.current = false;

      onRestore?.(saved);
      return true;
    } catch (e) {
      console.error('Failed to restore auto-save:', e);
      return false;
    }
  }, [designStore, gameStateStore, budgetStore, toolStore, onRestore]);

  /**
   * Mark that changes have been made
   */
  const markChanged = useCallback(() => {
    hasChangesRef.current = true;
  }, []);

  /**
   * Check if there are unsaved changes
   */
  const hasUnsavedChanges = useCallback(() => {
    return hasChangesRef.current;
  }, []);

  /**
   * Clear auto-save data
   */
  const clearSave = useCallback(() => {
    clearAutoSave();
    hasChangesRef.current = false;
    lastSaveDataRef.current = '';
  }, []);

  // Set up auto-save interval
  useEffect(() => {
    if (!enabled) return;

    intervalRef.current = window.setInterval(() => {
      performAutoSave();
    }, AUTO_SAVE_INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [enabled, performAutoSave]);

  // Save on visibility change (tab switch, minimize)
  useEffect(() => {
    if (!enabled) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        performAutoSave();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [enabled, performAutoSave]);

  // Warn before leaving page with unsaved changes
  useEffect(() => {
    if (!enabled) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasChangesRef.current) {
        e.preventDefault();
        e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        // Try to save one last time
        performAutoSave();
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [enabled, performAutoSave]);

  // Track changes to stores
  useEffect(() => {
    markChanged();
  }, [
    designStore.cells,
    designStore.furniture,
    designStore.rooms,
    designStore.doors,
    designStore.windows,
    markChanged,
  ]);

  return {
    performAutoSave,
    restoreAutoSave,
    hasUnsavedChanges,
    clearSave,
  };
}
