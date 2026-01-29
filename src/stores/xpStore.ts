import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PROGRESSION_CONFIG } from '../constants/progression';
import { LevelConstraint } from '../types/progression';

export interface XPReward {
  id: string;
  amount: number;
  source: string;
  timestamp: number;
}

interface XPState {
  totalXP: number;
  currentLevelId: string;
  xpInCurrentLevel: number;
  xpToNextLevel: number;
  recentRewards: XPReward[];
  levelUpAnimation: boolean;
  unlockedLevelIds: string[];
}

interface XPStore extends XPState {
  addXP: (amount: number, source: string) => void;
  getLevelForXP: (xp: number) => string;
  resetXP: () => void;
  dismissLevelUpAnimation: () => void;
  getCurrentLevelConstraints: () => LevelConstraint;
  isLevelUnlocked: (levelId: string) => boolean;
}

const getLevelForXP = (xp: number): string => {
  // Find the highest level where xpNeeded <= xp
  // Sort levels by xpNeeded desc to find the highest one first
  const reversedLevels = [...PROGRESSION_CONFIG.levels].sort((a, b) => b.unlockRequirement.xpNeeded - a.unlockRequirement.xpNeeded);
  
  for (const level of reversedLevels) {
    if (xp >= level.unlockRequirement.xpNeeded) {
      return level.id;
    }
  }
  return PROGRESSION_CONFIG.levels[0].id;
};

const getXpInCurrentLevel = (xp: number, levelId: string): number => {
  const currentLevelDef = PROGRESSION_CONFIG.levels.find((l) => l.id === levelId);
  if (!currentLevelDef) return xp;
  return xp - currentLevelDef.unlockRequirement.xpNeeded;
};

const getXpToNextLevel = (levelId: string): number => {
  const currentIndex = PROGRESSION_CONFIG.levels.findIndex((l) => l.id === levelId);
  if (currentIndex === -1 || currentIndex === PROGRESSION_CONFIG.levels.length - 1) return 0; // Max level
  
  const currentLevelDef = PROGRESSION_CONFIG.levels[currentIndex];
  const nextLevelDef = PROGRESSION_CONFIG.levels[currentIndex + 1];
  
  return nextLevelDef.unlockRequirement.xpNeeded - currentLevelDef.unlockRequirement.xpNeeded;
};

export const useXPStore = create<XPStore>()(
  persist(
    (set, get) => ({
      totalXP: 0,
      currentLevelId: 'lvl_01',
      xpInCurrentLevel: 0,
      xpToNextLevel: 500, // Based on config
      recentRewards: [],
      levelUpAnimation: false,
      unlockedLevelIds: ['lvl_01'],

      addXP: (amount, source) => {
        const state = get();
        const newTotalXP = state.totalXP + amount;
        const newLevelId = getLevelForXP(newTotalXP);
        
        // Check if we actually leveled up based on ID change
        const currentLevelIndex = PROGRESSION_CONFIG.levels.findIndex(l => l.id === state.currentLevelId);
        const newLevelIndex = PROGRESSION_CONFIG.levels.findIndex(l => l.id === newLevelId);
        const wasLevelUp = newLevelIndex > currentLevelIndex;

        const reward: XPReward = {
          id: `xp-${Date.now()}-${Math.random()}`,
          amount,
          source,
          timestamp: Date.now(),
        };

        const unlockedLevelIds = state.unlockedLevelIds;
        if (wasLevelUp && !unlockedLevelIds.includes(newLevelId)) {
             unlockedLevelIds.push(newLevelId);
        }

        set({
          totalXP: newTotalXP,
          currentLevelId: newLevelId,
          xpInCurrentLevel: getXpInCurrentLevel(newTotalXP, newLevelId),
          xpToNextLevel: getXpToNextLevel(newLevelId),
          recentRewards: [reward, ...state.recentRewards].slice(0, 10),
          levelUpAnimation: wasLevelUp,
          unlockedLevelIds: [...unlockedLevelIds]
        });

        // Dispatch level-up event for other systems to react
        if (wasLevelUp) {
          window.dispatchEvent(new CustomEvent('level-up', {
            detail: { newLevelId, oldLevelId: state.currentLevelId, totalXP: newTotalXP }
          }));
        }
      },

      getLevelForXP,
      
      resetXP: () => {
        set({
          totalXP: 0,
          currentLevelId: 'lvl_01',
          xpInCurrentLevel: 0,
          xpToNextLevel: 500,
          recentRewards: [],
          levelUpAnimation: false,
          unlockedLevelIds: ['lvl_01']
        });
      },
      
      dismissLevelUpAnimation: () => set({ levelUpAnimation: false }),
      
      getCurrentLevelConstraints: () => {
        const state = get();
        const currentLevel = PROGRESSION_CONFIG.levels.find(l => l.id === state.currentLevelId);
        return currentLevel ? currentLevel.constraints : PROGRESSION_CONFIG.levels[0].constraints;
      },

      isLevelUnlocked: (levelId: string) => {
         return get().unlockedLevelIds.includes(levelId);
      }
    }),
    {
      name: 'tiny-homes-progression', // Changed storage key
      partialize: (state) => ({
        totalXP: state.totalXP,
        currentLevelId: state.currentLevelId,
        unlockedLevelIds: state.unlockedLevelIds
      }),
    }
  )
);
