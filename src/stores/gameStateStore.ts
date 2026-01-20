import { create } from 'zustand';
import type { GameState, HouseType } from '../types';

export type OnboardingStep = 'draw-walls' | 'select-fill' | 'fill-room' | 'complete' | null;

interface GameStateStore {
  gameState: GameState;
  selectedHouseType: HouseType | null;
  showTutorial: boolean;
  onboardingStep: OnboardingStep;
  hasCompletedOnboarding: boolean;

  setGameState: (state: GameState) => void;
  selectHouseType: (type: HouseType) => void;
  startDesign: (type: HouseType) => void;
  pauseGame: () => void;
  resumeGame: () => void;
  returnToMenu: () => void;
  setShowTutorial: (show: boolean) => void;
  setOnboardingStep: (step: OnboardingStep) => void;
  completeOnboarding: () => void;
  startOnboarding: () => void;
}

export const useGameStateStore = create<GameStateStore>((set) => ({
  gameState: 'menu',
  selectedHouseType: null,
  showTutorial: true,
  onboardingStep: null,
  hasCompletedOnboarding: false,

  setGameState: (gameState) => set({ gameState }),

  selectHouseType: (type) => set({ selectedHouseType: type }),

  startDesign: (type) => set((state) => ({
    gameState: 'playing',
    selectedHouseType: type,
    // Start onboarding if user hasn't completed it yet
    onboardingStep: state.hasCompletedOnboarding ? null : 'draw-walls',
  })),

  pauseGame: () => set({ gameState: 'paused' }),

  resumeGame: () => set({ gameState: 'playing' }),

  returnToMenu: () => set({
    gameState: 'menu',
    selectedHouseType: null,
  }),

  setShowTutorial: (show) => set({ showTutorial: show }),

  setOnboardingStep: (step) => set({ onboardingStep: step }),

  completeOnboarding: () => set({
    onboardingStep: null,
    hasCompletedOnboarding: true,
  }),

  startOnboarding: () => set({
    onboardingStep: 'draw-walls',
  }),
}));
