import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Cost of using a hint (tracked separately from design budget)
export const HINT_COST = 25;

// Starting hints for new users
export const STARTING_HINTS = 3;

// Hints earned per level up
export const HINTS_PER_LEVEL = 1;

interface HintState {
  availableHints: number;
  totalHintsUsed: number;
  lastHintUsedAt: number | null;
  totalHintCostsUsed: number; // Total money spent on hints (tracked separately)
  // Scaffolding challenges hint tracking
  challengeHintsUsed: number; // Hints used during scaffolded challenges
}

interface HintStore extends HintState {
  useHint: () => boolean;
  useHintWithCost: () => { success: boolean; costDeducted: number };
  addFreeHints: (count: number) => void;
  resetHints: () => void;
  getTotalHintExpense: () => number;
  // Challenge-specific hint methods
  useChallengeHint: () => boolean;
  resetChallengeHints: () => void;
}

export const useHintStore = create<HintStore>()(
  persist(
    (set, get) => ({
      availableHints: STARTING_HINTS,
      totalHintsUsed: 0,
      lastHintUsedAt: null,
      totalHintCostsUsed: 0,
      challengeHintsUsed: 0,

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

      useHintWithCost: () => {
        const state = get();
        // Use free hint first if available
        if (state.availableHints > 0) {
          set({
            availableHints: state.availableHints - 1,
            totalHintsUsed: state.totalHintsUsed + 1,
            lastHintUsedAt: Date.now(),
          });
          return { success: true, costDeducted: 0 };
        }
        // No free hints - track the cost separately
        set({
          totalHintsUsed: state.totalHintsUsed + 1,
          lastHintUsedAt: Date.now(),
          totalHintCostsUsed: state.totalHintCostsUsed + HINT_COST,
        });
        return { success: true, costDeducted: HINT_COST };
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
          totalHintCostsUsed: 0,
          challengeHintsUsed: 0,
        });
      },

      getTotalHintExpense: () => {
        return get().totalHintCostsUsed;
      },

      // Use a hint during scaffolded challenges
      useChallengeHint: () => {
        const state = get();
        if (state.availableHints > 0) {
          set({
            availableHints: state.availableHints - 1,
            totalHintsUsed: state.totalHintsUsed + 1,
            lastHintUsedAt: Date.now(),
            challengeHintsUsed: state.challengeHintsUsed + 1,
          });
          return true;
        }
        return false;
      },

      // Reset challenge-specific hint counter (when starting a new challenge)
      resetChallengeHints: () => {
        set({ challengeHintsUsed: 0 });
      },
    }),
    {
      name: 'tiny-homes-hints',
      partialize: (state) => ({
        availableHints: state.availableHints,
        totalHintsUsed: state.totalHintsUsed,
        lastHintUsedAt: state.lastHintUsedAt,
        totalHintCostsUsed: state.totalHintCostsUsed,
        challengeHintsUsed: state.challengeHintsUsed,
      }),
    }
  )
);
