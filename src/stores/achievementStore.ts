import { create } from 'zustand';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: number;
  progress?: number;
  maxProgress?: number;
}

interface AchievementState {
  achievements: Achievement[];
}

interface AchievementStore extends AchievementState {
  unlockAchievement: (id: string) => void;
  checkAchievements: (context: any) => void;
  resetAchievements: () => void;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'penny-pincher',
    name: 'Penny Pincher',
    description: 'Complete a challenge under 50% budget',
    icon: '💰',
    unlocked: false,
  },
  {
    id: 'luxury-living',
    name: 'Luxury Living',
    description: 'Use only premium materials',
    icon: '✨',
    unlocked: false,
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Complete with < 3 furniture items',
    icon: '🏠',
    unlocked: false,
    progress: 0,
    maxProgress: 3,
  },
  {
    id: 'space-optimizer',
    name: 'Space Optimizer',
    description: 'Achieve 100% floor coverage',
    icon: '🎯',
    unlocked: false,
    progress: 0,
    maxProgress: 100,
  },
  {
    id: 'eco-warrior',
    name: 'Eco Warrior',
    description: 'Stay under $300 total',
    icon: '🌱',
    unlocked: false,
    progress: 0,
    maxProgress: 300,
  },
];

const getSavedAchievements = (): Achievement[] => {
  if (typeof window === 'undefined') return ACHIEVEMENTS;

  const saved = localStorage.getItem('tiny-homes-achievements');
  if (!saved) return ACHIEVEMENTS;

  try {
    const parsed = JSON.parse(saved);
    return ACHIEVEMENTS.map((def) => {
      const saved = parsed.find((s: Achievement) => s.id === def.id);
      return saved ? { ...def, ...saved } : def;
    });
  } catch (e) {
    console.error('Failed to load achievements:', e);
    return ACHIEVEMENTS;
  }
};

export const useAchievementStore = create<AchievementStore>((set, get) => ({
  achievements: getSavedAchievements(),

  unlockAchievement: (id) => {
    set((state) => ({
      achievements: state.achievements.map((a) =>
        a.id === id ? { ...a, unlocked: true, unlockedAt: Date.now() } : a
      ),
    }));

    const current = get();
    localStorage.setItem('tiny-homes-achievements', JSON.stringify(current.achievements));
  },

  checkAchievements: (context) => {
    const state = get();

    // Penny Pincher: Complete challenge under 50% budget
    if (
      !state.achievements.find((a) => a.id === 'penny-pincher')?.unlocked &&
      context.budgetCap &&
      context.totalCost < context.budgetCap * 0.5 &&
      context.isChallengeCompleted
    ) {
      get().unlockAchievement('penny-pincher');
    }

    // Luxury Living: Use only premium materials
    if (
      !state.achievements.find((a) => a.id === 'luxury-living')?.unlocked &&
      context.flooringQuality === 'premium' &&
      context.wallQuality === 'premium'
    ) {
      get().unlockAchievement('luxury-living');
    }

    // Minimalist: Complete with < 3 furniture items
    if (context.furnitureCount !== undefined) {
      const updatedAchievements = state.achievements.map((a) =>
        a.id === 'minimalist'
          ? { ...a, progress: Math.min(context.furnitureCount, 3), unlocked: context.furnitureCount < 3 }
          : a
      );
      set({ achievements: updatedAchievements });
      localStorage.setItem('tiny-homes-achievements', JSON.stringify(updatedAchievements));
    }

    // Space Optimizer: Achieve 100% floor coverage
    if (context.floorCoverage !== undefined) {
      const updatedAchievements = state.achievements.map((a) =>
        a.id === 'space-optimizer'
          ? { ...a, progress: context.floorCoverage, unlocked: context.floorCoverage >= 100 }
          : a
      );
      set({ achievements: updatedAchievements });
      localStorage.setItem('tiny-homes-achievements', JSON.stringify(updatedAchievements));
    }

    // Eco Warrior: Stay under $300 total
    if (context.totalCost !== undefined) {
      const updatedAchievements = state.achievements.map((a) =>
        a.id === 'eco-warrior'
          ? { ...a, progress: Math.min(300 - context.totalCost, 300), unlocked: context.totalCost <= 300 }
          : a
      );
      set({ achievements: updatedAchievements });
      localStorage.setItem('tiny-homes-achievements', JSON.stringify(updatedAchievements));
    }
  },

  resetAchievements: () => {
    localStorage.removeItem('tiny-homes-achievements');
    set({ achievements: ACHIEVEMENTS });
  },
}));
