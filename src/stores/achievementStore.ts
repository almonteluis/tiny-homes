import { create } from 'zustand';
import { PROGRESSION_CONFIG } from '../constants/progression';
import { Badge } from '../types/progression';

export interface AchievementStats {
  designsCompleted: number;
  underBudgetCount: number;
  uniqueLayoutsCount: number;
  levelsCompletedCount: number;
}

interface AchievementStore {
  badges: Badge[];
  stats: AchievementStats;
  notification: Badge | null;
  unlockBadge: (id: string) => void;
  checkBadges: () => void;
  incrementStat: (key: keyof AchievementStats) => void;
  clearNotification: () => void;
  resetBadges: () => void;
}

const getSavedBadges = (): Badge[] => {
  if (typeof window === 'undefined') return PROGRESSION_CONFIG.badges;
  const saved = localStorage.getItem('tiny-homes-badges');
  if (!saved) return PROGRESSION_CONFIG.badges;
  try {
    const parsed = JSON.parse(saved);
    return PROGRESSION_CONFIG.badges.map((def) => {
      const saved = parsed.find((s: Badge) => s.id === def.id);
      return saved ? { ...def, ...saved } : def;
    });
  } catch (e) {
    console.error('Failed to load badges:', e);
    return PROGRESSION_CONFIG.badges;
  }
};

const getSavedStats = (): AchievementStats => {
  if (typeof window === 'undefined') return {
    designsCompleted: 0,
    underBudgetCount: 0,
    uniqueLayoutsCount: 0,
    levelsCompletedCount: 0
  };
  const saved = localStorage.getItem('tiny-homes-stats');
  if (!saved) return {
    designsCompleted: 0,
    underBudgetCount: 0,
    uniqueLayoutsCount: 0,
    levelsCompletedCount: 0
  };
  try {
    return JSON.parse(saved);
  } catch (e) {
    return {
      designsCompleted: 0,
      underBudgetCount: 0,
      uniqueLayoutsCount: 0,
      levelsCompletedCount: 0
    };
  }
};

export const useAchievementStore = create<AchievementStore>((set, get) => ({
  badges: getSavedBadges(),
  stats: getSavedStats(),
  notification: null,

  unlockBadge: (id) => {
    set((state) => {
      const badge = state.badges.find(b => b.id === id);
      if (!badge || badge.unlocked) return state;

      const newBadges = state.badges.map((b) =>
        b.id === id ? { ...b, unlocked: true, unlockedAt: Date.now() } : b
      );
      
      const unlockedBadge = { ...badge, unlocked: true, unlockedAt: Date.now() };

      localStorage.setItem('tiny-homes-badges', JSON.stringify(newBadges));
      return { 
        badges: newBadges,
        notification: unlockedBadge 
      };
    });
  },

  clearNotification: () => set({ notification: null }),

  incrementStat: (key) => {
    set((state) => {
      const newStats = { ...state.stats, [key]: state.stats[key] + 1 };
      localStorage.setItem('tiny-homes-stats', JSON.stringify(newStats));
      return { stats: newStats };
    });
    get().checkBadges();
  },

  checkBadges: () => {
    const state = get();
    const { stats, badges } = state;

    badges.forEach(badge => {
        if (badge.unlocked) return;

        if (badge.trigger.type === 'EVENT_COUNT') {
             if (badge.id === 'bdg_first' && stats.designsCompleted >= badge.trigger.threshold) {
                 get().unlockBadge(badge.id);
             }
             if (badge.id === 'bdg_hawk' && stats.underBudgetCount >= badge.trigger.threshold) {
                 get().unlockBadge(badge.id);
             }
             if (badge.id === 'bdg_sage' && stats.levelsCompletedCount >= badge.trigger.threshold) {
                 get().unlockBadge(badge.id);
             }
             if (badge.id === 'bdg_master' && stats.designsCompleted >= badge.trigger.threshold) {
                get().unlockBadge(badge.id);
             }

        } else if (badge.trigger.type === 'UNIQUE_LAYOUTS') {
            if (badge.id === 'bdg_creative' && stats.uniqueLayoutsCount >= badge.trigger.threshold) {
                get().unlockBadge(badge.id);
            }
        }
    });
  },

  resetBadges: () => {
    localStorage.removeItem('tiny-homes-badges');
    localStorage.removeItem('tiny-homes-stats');
    set({ 
      badges: PROGRESSION_CONFIG.badges, 
      stats: {
        designsCompleted: 0,
        underBudgetCount: 0,
        uniqueLayoutsCount: 0,
        levelsCompletedCount: 0
      },
      notification: null
    });
  },
}));
