import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Cost of using a hint (deducted from budget)
export const HINT_COST = 25;

// Starting hints for new users
export const STARTING_HINTS = 3;

// Hints earned per level up
export const HINTS_PER_LEVEL = 1;

interface HintState {
  availableHints: number;
  totalHintsUsed: number;
  lastHintUsedAt: number | null;
}

interface HintStore extends HintState {
  useHint: () => boolean;
  addFreeHints: (count: number) => void;
  resetHints: () => void;
}

export const useHintStore = create<HintStore>()(
  persist(
    (set, get) => ({
      availableHints: STARTING_HINTS,
      totalHintsUsed: 0,
      lastHintUsedAt: null,

      useHint: () => {
        const state = get();
        if (state.availableHints > 0) {
          set({
            availableHints: state.availableHints - 1,
            totalHintsUsed: state.totalHintsUsed + 1,
            lastHintUsedAt: Date.now(),
          });
          return true;
        }
        return false;
      },

      addFreeHints: (count) => {
        const state = get();
        set({
          availableHints: state.availableHints + count,
        });
      },

      resetHints: () => {
        set({
          availableHints: STARTING_HINTS,
          totalHintsUsed: 0,
          lastHintUsedAt: null,
        });
      },
    }),
    {
      name: 'tiny-homes-hints',
      partialize: (state) => ({
        availableHints: state.availableHints,
        totalHintsUsed: state.totalHintsUsed,
        lastHintUsedAt: state.lastHintUsedAt,
      }),
    }
  )
);
