import { create } from 'zustand';
import { useDesignStore } from './designStore';

interface HistoryState {
  past: string[];
  future: string[];
  maxHistory: number;
}

interface HistoryStore extends HistoryState {
  pushState: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  past: [],
  future: [],
  maxHistory: 30,

  pushState: () => {
    const designStore = useDesignStore.getState();
    const snapshot = designStore.getSnapshot();
    const serialized = serializeSnapshot(snapshot);

    set((state) => {
      const newPast = [...state.past, serialized];
      if (newPast.length > state.maxHistory) {
        newPast.shift();
      }
      return {
        past: newPast,
        future: [],
      };
    });
  },

  undo: () => {
    const state = get();
    if (state.past.length === 0) return;

    const designStore = useDesignStore.getState();
    const currentSnapshot = designStore.getSnapshot();
    const currentSerialized = serializeSnapshot(currentSnapshot);

    const previousSerialized = state.past[state.past.length - 1];
    const previousSnapshot = deserializeSnapshot(previousSerialized);

    designStore.restoreSnapshot(previousSnapshot);

    set({
      past: state.past.slice(0, -1),
      future: [currentSerialized, ...state.future],
    });
  },

  redo: () => {
    const state = get();
    if (state.future.length === 0) return;

    const designStore = useDesignStore.getState();
    const currentSnapshot = designStore.getSnapshot();
    const currentSerialized = serializeSnapshot(currentSnapshot);

    const nextSerialized = state.future[0];
    const nextSnapshot = deserializeSnapshot(nextSerialized);

    designStore.restoreSnapshot(nextSnapshot);

    set({
      past: [...state.past, currentSerialized],
      future: state.future.slice(1),
    });
  },

  canUndo: () => get().past.length > 0,
  canRedo: () => get().future.length > 0,

  clearHistory: () => set({ past: [], future: [] }),
}));

function serializeSnapshot(snapshot: ReturnType<typeof useDesignStore.getState.prototype.getSnapshot>): string {
  return JSON.stringify({
    ...snapshot,
    cells: Array.from(snapshot.cells.entries()),
    selectedCells: Array.from(snapshot.selectedCells),
  });
}

function deserializeSnapshot(serialized: string) {
  const parsed = JSON.parse(serialized);
  return {
    ...parsed,
    cells: new Map(parsed.cells),
    selectedCells: new Set(parsed.selectedCells),
  };
}
