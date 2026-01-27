import { create } from 'zustand';

interface LoadingState {
  // Global loading state
  isLoading: boolean;

  // Budget calculation loading state
  isBudgetCalculating: boolean;

  // Furniture loading state (3D models)
  isFurnitureLoading: boolean;

  // Scene loading state
  isSceneLoading: boolean;
}

interface LoadingStore extends LoadingState {
  // Set global loading state
  setLoading: (loading: boolean) => void;

  // Set budget calculating state
  setBudgetCalculating: (calculating: boolean) => void;

  // Set furniture loading state
  setFurnitureLoading: (loading: boolean) => void;

  // Set scene loading state
  setSceneLoading: (loading: boolean) => void;
}

export const useLoadingStore = create<LoadingStore>((set) => ({
  // Initial state
  isLoading: false,
  isBudgetCalculating: false,
  isFurnitureLoading: false,
  isSceneLoading: false,

  // Actions
  setLoading: (loading) => set({ isLoading: loading }),

  setBudgetCalculating: (calculating) => set({ isBudgetCalculating: calculating }),

  setFurnitureLoading: (loading) => set({ isFurnitureLoading: loading }),

  setSceneLoading: (loading) => set({ isSceneLoading: loading }),
}));
