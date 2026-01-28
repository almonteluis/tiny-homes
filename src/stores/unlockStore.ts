import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UnlockRequirementType = 'level' | 'achievement' | 'streak' | 'total-designs';

export interface UnlockRequirement {
  type: UnlockRequirementType;
  value: number;
  description: string;
}

export interface UnlockableItem {
  id: string;
  type: 'furniture' | 'category' | 'material' | 'badge';
  name: string;
  description: string;
  icon: string;
  requirement: UnlockRequirement;
  unlocked: boolean;
  unlockedAt?: number;
  isNew?: boolean; // For showing "newly unlocked" animation
}

interface UnlockState {
  unlockedItems: string[]; // Array of unlocked item IDs
  unlockedCategories: string[]; // Array of unlocked category IDs
  recentUnlocks: UnlockableItem[];
  totalDesigns: number; // Track total designs created for unlock requirements
}

interface UnlockStore extends UnlockState {
  // Actions
  unlockItem: (itemId: string) => void;
  unlockCategory: (categoryId: string) => void;
  checkUnlock: (item: UnlockableItem) => boolean;
  hasUnlock: (itemId: string) => boolean;
  hasCategoryUnlock: (categoryId: string) => boolean;
  incrementTotalDesigns: () => void;
  markAsSeen: (itemId: string) => void; // Clear "new" flag
  resetUnlocks: () => void;
  getUnlockProgress: (requirement: UnlockRequirement) => { current: number; required: number; percentage: number };
}

export const useUnlockStore = create<UnlockStore>()(
  persist(
    (set, get) => ({
      unlockedItems: [],
      unlockedCategories: [],
      recentUnlocks: [],
      totalDesigns: 0,

      unlockItem: (itemId: string) => {
        const state = get();
        if (state.unlockedItems.includes(itemId)) return;

        const newUnlockedItems = [...state.unlockedItems, itemId];
        set({ unlockedItems: newUnlockedItems });
      },

      unlockCategory: (categoryId: string) => {
        const state = get();
        if (state.unlockedCategories.includes(categoryId)) return;

        const newUnlockedCategories = [...state.unlockedCategories, categoryId];
        set({ unlockedCategories: newUnlockedCategories });
      },

      checkUnlock: (item: UnlockableItem) => {
        const state = get();
        const { currentLevel } = require('../stores/xpStore').useXPStore.getState();
        const { currentStreak } = require('../stores/streakStore').useStreakStore.getState();
        const { achievements } = require('../stores/achievementStore').useAchievementStore.getState();

        let unlocked = false;

        switch (item.requirement.type) {
          case 'level':
            unlocked = currentLevel >= item.requirement.value;
            break;
          case 'streak':
            unlocked = currentStreak >= item.requirement.value;
            break;
          case 'total-designs':
            unlocked = state.totalDesigns >= item.requirement.value;
            break;
          case 'achievement':
            unlocked = achievements.some((a: { id: string; unlocked: boolean }) =>
              a.id === item.requirement.description && a.unlocked
            );
            break;
        }

        return unlocked;
      },

      hasUnlock: (itemId: string) => {
        return get().unlockedItems.includes(itemId);
      },

      hasCategoryUnlock: (categoryId: string) => {
        return get().unlockedCategories.includes(categoryId);
      },

      incrementTotalDesigns: () => {
        set((state) => ({ totalDesigns: state.totalDesigns + 1 }));
      },

      markAsSeen: (itemId: string) => {
        set((state) => ({
          recentUnlocks: state.recentUnlocks.map((u) =>
            u.id === itemId ? { ...u, isNew: false } : u
          ),
        }));
      },

      resetUnlocks: () => {
        set({
          unlockedItems: [],
          unlockedCategories: [],
          recentUnlocks: [],
          totalDesigns: 0,
        });
      },

      getUnlockProgress: (requirement: UnlockRequirement) => {
        const state = get();
        const { currentLevel } = require('../stores/xpStore').useXPStore.getState();
        const { currentStreak } = require('../stores/streakStore').useStreakStore.getState();

        let current = 0;

        switch (requirement.type) {
          case 'level':
            current = currentLevel;
            break;
          case 'streak':
            current = currentStreak;
            break;
          case 'total-designs':
            current = state.totalDesigns;
            break;
          case 'achievement':
            const { achievements } = require('../stores/achievementStore').useAchievementStore.getState();
            current = achievements.some((a: { id: string; unlocked: boolean }) =>
              a.id === requirement.description && a.unlocked
            ) ? 1 : 0;
            break;
        }

        const percentage = requirement.value > 0 ? (current / requirement.value) * 100 : 0;

        return {
          current,
          required: requirement.value,
          percentage: Math.min(percentage, 100),
        };
      },
    }),
    {
      name: 'tiny-homes-unlocks',
      partialize: (state) => ({
        unlockedItems: state.unlockedItems,
        unlockedCategories: state.unlockedCategories,
        totalDesigns: state.totalDesigns,
      }),
    }
  )
);
