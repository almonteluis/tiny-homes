import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  LeaderboardCategory,
  LeaderboardEntry,
  TimeRange,
} from '../constants/leaderboards';
import {
  generateMockLeaderboard,
  CURRENT_USER_ID,
} from '../constants/leaderboards';

interface LeaderboardData {
  category: LeaderboardCategory;
  timeRange: TimeRange;
  entries: LeaderboardEntry[];
  lastUpdated: number;
}

interface LeaderboardState {
  leaderboards: Record<string, LeaderboardData>;
  currentCategory: LeaderboardCategory;
  currentTimeRange: TimeRange;
  isLoading: boolean;
  userStats: {
    budgetEfficiencyScore: number;
    weeklyChallengesCompleted: number;
    totalDesignsCreated: number;
    longestStreak: number;
  };
}

interface LeaderboardStore extends LeaderboardState {
  setCurrentCategory: (category: LeaderboardCategory) => void;
  setCurrentTimeRange: (timeRange: TimeRange) => void;
  refreshLeaderboard: () => Promise<void>;
  getUserRank: (category: LeaderboardCategory, timeRange: TimeRange) => number;
  getUserEntries: () => LeaderboardEntry[];
  updateUserStat: (stat: keyof LeaderboardState['userStats'], value: number) => void;
  getTotalDesignsCount: () => number;
  incrementDesignsCount: () => void;
  resetStats: () => void;
}

const getStorageKey = (category: LeaderboardCategory, timeRange: TimeRange): string => {
  return `${category}-${timeRange}`;
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const useLeaderboardStore = create<LeaderboardStore>()(
  persist(
    (set, get) => ({
      leaderboards: {},
      currentCategory: 'budget-efficiency',
      currentTimeRange: 'all-time',
      isLoading: false,
      userStats: {
        budgetEfficiencyScore: 28.5, // Default mock value
        weeklyChallengesCompleted: 0,
        totalDesignsCreated: 0,
        longestStreak: 0,
      },

      setCurrentCategory: (category) => {
        set({ currentCategory: category });
        // Fetch leaderboard data for new category if not cached
        const state = get();
        const key = getStorageKey(category, state.currentTimeRange);
        if (!state.leaderboards[key]) {
          get().refreshLeaderboard();
        }
      },

      setCurrentTimeRange: (timeRange) => {
        set({ currentTimeRange: timeRange });
        // Fetch leaderboard data for new time range if not cached
        const state = get();
        const key = getStorageKey(state.currentCategory, timeRange);
        if (!state.leaderboards[key]) {
          get().refreshLeaderboard();
        }
      },

      refreshLeaderboard: async () => {
        const state = get();
        set({ isLoading: true });

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        const key = getStorageKey(state.currentCategory, state.currentTimeRange);
        const now = Date.now();

        // Check if cached data is still valid
        const cached = state.leaderboards[key];
        if (cached && now - cached.lastUpdated < CACHE_DURATION) {
          set({ isLoading: false });
          return;
        }

        // Generate mock leaderboard data with user's current stats
        let currentUserScore: number;
        let currentUserSecondaryScore: number;

        switch (state.currentCategory) {
          case 'budget-efficiency':
            currentUserScore = state.userStats.budgetEfficiencyScore;
            currentUserSecondaryScore = Math.floor(Math.random() * 500);
            break;
          case 'weekly-challenges':
            currentUserScore = state.userStats.weeklyChallengesCompleted;
            currentUserSecondaryScore = state.userStats.totalDesignsCreated;
            break;
          case 'total-designs':
            currentUserScore = state.userStats.totalDesignsCreated;
            currentUserSecondaryScore = Math.floor(Math.random() * 1000);
            break;
          case 'longest-streak':
            currentUserScore = state.userStats.longestStreak;
            currentUserSecondaryScore = state.userStats.totalDesignsCreated;
            break;
          default:
            currentUserScore = 0;
            currentUserSecondaryScore = 0;
        }

        const entries = generateMockLeaderboard(
          state.currentCategory,
          state.currentTimeRange,
          {
            score: currentUserScore,
            secondaryScore: currentUserSecondaryScore,
          }
        );

        set({
          leaderboards: {
            ...state.leaderboards,
            [key]: {
              category: state.currentCategory,
              timeRange: state.currentTimeRange,
              entries,
              lastUpdated: now,
            },
          },
          isLoading: false,
        });
      },

      getUserRank: (category, timeRange) => {
        const state = get();
        const key = getStorageKey(category, timeRange);
        const leaderboard = state.leaderboards[key];
        if (!leaderboard) return 0;

        return leaderboard.entries.findIndex((e) => e.userId === CURRENT_USER_ID) + 1;
      },

      getUserEntries: () => {
        const state = get();
        const allEntries: LeaderboardEntry[] = [];

        Object.values(state.leaderboards).forEach((data) => {
          const userEntry = data.entries.find((e) => e.isCurrentUser);
          if (userEntry) {
            allEntries.push(userEntry);
          }
        });

        return allEntries;
      },

      updateUserStat: (stat, value) => {
        set((state) => ({
          userStats: {
            ...state.userStats,
            [stat]: value,
          },
        }));
      },

      getTotalDesignsCount: () => {
        return get().userStats.totalDesignsCreated;
      },

      incrementDesignsCount: () => {
        set((state) => ({
          userStats: {
            ...state.userStats,
            totalDesignsCreated: state.userStats.totalDesignsCreated + 1,
          },
        }));
      },

      resetStats: () => {
        set({
          userStats: {
            budgetEfficiencyScore: 28.5,
            weeklyChallengesCompleted: 0,
            totalDesignsCreated: 0,
            longestStreak: 0,
          },
          leaderboards: {},
        });
      },
    }),
    {
      name: 'tiny-homes-leaderboards',
      partialize: (state) => ({
        userStats: state.userStats,
        currentCategory: state.currentCategory,
        currentTimeRange: state.currentTimeRange,
      }),
    }
  )
);
