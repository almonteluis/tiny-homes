import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface LevelDefinition {
  level: number;
  title: string;
  xpRequired: number;
  badgeIcon: string;
  color: string;
}

export const LEVEL_DEFINITIONS: LevelDefinition[] = [
  { level: 1, title: 'Apprentice', xpRequired: 0, badgeIcon: '🏗️', color: '#6B7B6B' },
  { level: 2, title: 'Junior Designer', xpRequired: 100, badgeIcon: '📐', color: '#7B8B7B' },
  { level: 3, title: 'Designer', xpRequired: 300, badgeIcon: '🏠', color: '#4A7C59' },
  { level: 4, title: 'Senior Designer', xpRequired: 600, badgeIcon: '🏛️', color: '#2D5A3D' },
  { level: 5, title: 'Master Builder', xpRequired: 1000, badgeIcon: '🏰', color: '#C67B4E' },
  { level: 6, title: 'Architect', xpRequired: 1500, badgeIcon: '📜', color: '#8B5A2B' },
  { level: 7, title: 'Grandmaster', xpRequired: 2500, badgeIcon: '👑', color: '#D4AF37' },
];

export interface XPReward {
  id: string;
  amount: number;
  source: string;
  timestamp: number;
}

interface XPState {
  totalXP: number;
  currentLevel: number;
  xpInCurrentLevel: number;
  xpToNextLevel: number;
  recentRewards: XPReward[];
  levelUpAnimation: boolean;
}

interface XPStore extends XPState {
  addXP: (amount: number, source: string) => void;
  getLevelForXP: (xp: number) => number;
  resetXP: () => void;
  dismissLevelUpAnimation: () => void;
}

const getLevelForXP = (xp: number): number => {
  for (let i = LEVEL_DEFINITIONS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_DEFINITIONS[i].xpRequired) {
      return LEVEL_DEFINITIONS[i].level;
    }
  }
  return 1;
};

const getXpInCurrentLevel = (xp: number, level: number): number => {
  const currentLevelDef = LEVEL_DEFINITIONS.find((l) => l.level === level);
  if (!currentLevelDef) return xp;
  return xp - currentLevelDef.xpRequired;
};

const getXpToNextLevel = (level: number): number => {
  const nextLevelDef = LEVEL_DEFINITIONS.find((l) => l.level === level + 1);
  if (!nextLevelDef) return 0;
  const currentLevelDef = LEVEL_DEFINITIONS.find((l) => l.level === level);
  if (!currentLevelDef) return nextLevelDef.xpRequired;
  return nextLevelDef.xpRequired - currentLevelDef.xpRequired;
};

export const useXPStore = create<XPStore>()(
  persist(
    (set, get) => ({
      totalXP: 0,
      currentLevel: 1,
      xpInCurrentLevel: 0,
      xpToNextLevel: 100,
      recentRewards: [],
      levelUpAnimation: false,

      addXP: (amount, source) => {
        const state = get();
        const newTotalXP = state.totalXP + amount;
        const newLevel = getLevelForXP(newTotalXP);
        const wasLevelUp = newLevel > state.currentLevel;

        const reward: XPReward = {
          id: `xp-${Date.now()}-${Math.random()}`,
          amount,
          source,
          timestamp: Date.now(),
        };

        set({
          totalXP: newTotalXP,
          currentLevel: newLevel,
          xpInCurrentLevel: getXpInCurrentLevel(newTotalXP, newLevel),
          xpToNextLevel: getXpToNextLevel(newLevel),
          recentRewards: [reward, ...state.recentRewards].slice(0, 10),
          levelUpAnimation: wasLevelUp,
        });
      },

      getLevelForXP,
      resetXP: () => {
        set({
          totalXP: 0,
          currentLevel: 1,
          xpInCurrentLevel: 0,
          xpToNextLevel: 100,
          recentRewards: [],
          levelUpAnimation: false,
        });
      },
      dismissLevelUpAnimation: () => set({ levelUpAnimation: false }),
    }),
    {
      name: 'tiny-homes-xp',
      partialize: (state) => ({
        totalXP: state.totalXP,
        currentLevel: state.currentLevel,
      }),
    }
  )
);
