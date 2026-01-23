import { create } from 'zustand';

interface BudgetState {
  budgetCap: number | null;
}

interface BudgetStore extends BudgetState {
  setBudgetCap: (cap: number | null) => void;
}

export const useBudgetStore = create<BudgetStore>((set) => ({
  budgetCap: null,

  setBudgetCap: (cap) => set({ budgetCap: cap }),
}));
