import { create } from 'zustand';

// Budget caps per level (in dollars)
export const LEVEL_BUDGET_CAPS: Record<number, number> = {
  1: 500,   // Starter - tight budget
  2: 750,   // Easy
  3: 1000,  // Medium
  4: 1500,  // Hard
  5: 2000,  // Expert
};

// Default starting level
const DEFAULT_LEVEL = 1;

interface BudgetState {
  budgetCap: number | null;
  currentLevel: number;
  budgetEnabled: boolean;
}

interface BudgetStore extends BudgetState {
  setBudgetCap: (cap: number | null) => void;
  setLevel: (level: number) => void;
  toggleBudgetEnabled: () => void;
  setBudgetEnabled: (enabled: boolean) => void;
}

export const useBudgetStore = create<BudgetStore>((set) => ({
  budgetCap: LEVEL_BUDGET_CAPS[DEFAULT_LEVEL],
  currentLevel: DEFAULT_LEVEL,
  budgetEnabled: true,

  setBudgetCap: (cap) => set({ budgetCap: cap }),

  setLevel: (level) => set({
    currentLevel: level,
    budgetCap: LEVEL_BUDGET_CAPS[level] ?? null,
  }),

  toggleBudgetEnabled: () => set((state) => ({
    budgetEnabled: !state.budgetEnabled,
    budgetCap: !state.budgetEnabled ? LEVEL_BUDGET_CAPS[state.currentLevel] : null,
  })),

  setBudgetEnabled: (enabled) => set((state) => ({
    budgetEnabled: enabled,
    budgetCap: enabled ? LEVEL_BUDGET_CAPS[state.currentLevel] : null,
  })),
}));
