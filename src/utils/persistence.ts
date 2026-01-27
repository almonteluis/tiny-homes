import type { HouseType } from '../types';

// Storage keys
const AUTO_SAVE_KEY = 'tiny-homes-autosave';
const SAVED_DESIGNS_KEY = 'tiny-homes-saved-designs';
const LAST_SAVE_TIME_KEY = 'tiny-homes-last-save-time';

export interface SavedDesign {
  id: string;
  name: string;
  timestamp: number;
  designState: SerializableDesignState;
  gameState: {
    selectedHouseType: HouseType | null;
    hasCompletedOnboarding: boolean;
  };
  budgetState: {
    currentLevel: number;
    budgetEnabled: boolean;
  };
  toolState: {
    currentTool: string;
    roomColorIndex: number;
  };
}

// Serializable version of DesignState (Maps/Sets converted to arrays)
export interface SerializableDesignState {
  houseType: HouseType;
  gridWidth: number;
  gridHeight: number;
  cells: Array<[string, any]>;
  rooms: any[];
  furniture: any[];
  doors: any[];
  windows: any[];
  selectedCells: string[];
  hoveredCell: string | null;
}

/**
 * Convert DesignState to a serializable format
 */
export function serializeDesignState(state: any): SerializableDesignState {
  return {
    houseType: state.houseType,
    gridWidth: state.gridWidth,
    gridHeight: state.gridHeight,
    cells: Array.from(state.cells.entries()),
    rooms: state.rooms,
    furniture: state.furniture,
    doors: state.doors,
    windows: state.windows,
    selectedCells: Array.from(state.selectedCells),
    hoveredCell: state.hoveredCell,
  };
}

/**
 * Convert serialized state back to DesignState
 */
export function deserializeDesignState(serialized: SerializableDesignState): any {
  return {
    houseType: serialized.houseType,
    gridWidth: serialized.gridWidth,
    gridHeight: serialized.gridHeight,
    cells: new Map(serialized.cells),
    rooms: serialized.rooms,
    furniture: serialized.furniture,
    doors: serialized.doors,
    windows: serialized.windows,
    selectedCells: new Set(serialized.selectedCells),
    hoveredCell: serialized.hoveredCell,
  };
}

/**
 * Check if localStorage is available and has space
 */
export function checkStorageAvailable(): { available: boolean; error?: string } {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return { available: true };
  } catch (e) {
    if (e instanceof DOMException) {
      if (e.name === 'QuotaExceededError') {
        return { available: false, error: 'Storage quota exceeded' };
      }
    }
    return { available: false, error: 'localStorage not available' };
  }
}

/**
 * Get approximate storage usage
 */
export function getStorageUsage(): { used: number; total: number; percentage: number } {
  try {
    let used = 0;
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        used += localStorage[key].length + key.length;
      }
    }
    // Most browsers have 5-10MB limit, we'll estimate 5MB
    const total = 5 * 1024 * 1024;
    return {
      used,
      total,
      percentage: (used / total) * 100,
    };
  } catch {
    return { used: 0, total: 0, percentage: 0 };
  }
}

/**
 * Save auto-save state to localStorage
 */
export function saveAutoSave(design: SavedDesign): boolean {
  try {
    const serialized = JSON.stringify(design);
    localStorage.setItem(AUTO_SAVE_KEY, serialized);
    localStorage.setItem(LAST_SAVE_TIME_KEY, Date.now().toString());
    return true;
  } catch (e) {
    console.error('Failed to auto-save:', e);
    if (e instanceof DOMException && e.name === 'QuotaExceededError') {
      // Try to clear old saved designs to make space
      try {
        const saved = getSavedDesigns();
        if (saved.length > 0) {
          // Remove oldest design
          const sorted = saved.sort((a, b) => a.timestamp - b.timestamp);
          deleteSavedDesign(sorted[0].id);
          // Try again
          const retrySerialized = JSON.stringify(design);
          localStorage.setItem(AUTO_SAVE_KEY, retrySerialized);
          localStorage.setItem(LAST_SAVE_TIME_KEY, Date.now().toString());
          return true;
        }
      } catch {
        // Still failed
      }
    }
    return false;
  }
}

/**
 * Load auto-save state from localStorage
 */
export function loadAutoSave(): SavedDesign | null {
  try {
    const saved = localStorage.getItem(AUTO_SAVE_KEY);
    if (!saved) return null;
    return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to load auto-save:', e);
    return null;
  }
}

/**
 * Get last auto-save timestamp
 */
export function getLastSaveTime(): number | null {
  try {
    const time = localStorage.getItem(LAST_SAVE_TIME_KEY);
    return time ? parseInt(time, 10) : null;
  } catch {
    return null;
  }
}

/**
 * Save a named design
 */
export function saveNamedDesign(design: SavedDesign): boolean {
  try {
    const saved = getSavedDesigns();
    const existing = saved.findIndex(d => d.id === design.id);

    if (existing >= 0) {
      saved[existing] = design;
    } else {
      saved.push(design);
    }

    localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(saved));
    return true;
  } catch (e) {
    console.error('Failed to save design:', e);
    return false;
  }
}

/**
 * Get all saved designs
 */
export function getSavedDesigns(): SavedDesign[] {
  try {
    const saved = localStorage.getItem(SAVED_DESIGNS_KEY);
    if (!saved) return [];
    return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to load saved designs:', e);
    return [];
  }
}

/**
 * Delete a saved design
 */
export function deleteSavedDesign(id: string): boolean {
  try {
    const saved = getSavedDesigns();
    const filtered = saved.filter(d => d.id !== id);
    localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(filtered));
    return true;
  } catch (e) {
    console.error('Failed to delete design:', e);
    return false;
  }
}

/**
 * Clear auto-save
 */
export function clearAutoSave(): void {
  try {
    localStorage.removeItem(AUTO_SAVE_KEY);
    localStorage.removeItem(LAST_SAVE_TIME_KEY);
  } catch (e) {
    console.error('Failed to clear auto-save:', e);
  }
}
