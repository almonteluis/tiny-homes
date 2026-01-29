import { useCallback, useEffect } from 'react';
import { useLeaderboardStore } from '../stores/leaderboardStore';
import type { LeaderboardCategory, LeaderboardEntry, TimeRange } from '../constants/leaderboards';
import { formatScore, LEADERBOARD_CATEGORIES, TIME_RANGES } from '../constants/leaderboards';

interface UseLeaderboardsReturn {
  // State
  currentCategory: LeaderboardCategory;
  currentTimeRange: TimeRange;
  entries: LeaderboardEntry[];
  isLoading: boolean;
  userRank: number;
  userScore: number;

  // Computed
  categoryConfig: typeof LEADERBOARD_CATEGORIES[LeaderboardCategory];
  timeRangeConfig: typeof TIME_RANGES[TimeRange];
  userEntry: LeaderboardEntry | undefined;
  topPlayers: LeaderboardEntry[];
  nearbyPlayers: LeaderboardEntry[];

  // Actions
  setCategory: (category: LeaderboardCategory) => void;
  setTimeRange: (timeRange: TimeRange) => void;
  refresh: () => Promise<void>;
  formatScoreValue: (score: number) => string;
  getRankChangeIcon: (change?: LeaderboardEntry['change']) => string;
}

/**
 * Hook for accessing and interacting with leaderboard data
 */
export function useLeaderboards(): UseLeaderboardsReturn {
  const {
    currentCategory,
    currentTimeRange,
    leaderboards,
    isLoading,
    setCurrentCategory,
    setCurrentTimeRange,
    refreshLeaderboard,
    getUserRank,
  } = useLeaderboardStore();

  // Get current leaderboard entries
  const getStorageKey = (category: LeaderboardCategory, timeRange: TimeRange): string => {
    return `${category}-${timeRange}`;
  };

  const currentLeaderboard = leaderboards[getStorageKey(currentCategory, currentTimeRange)];
  const entries = currentLeaderboard?.entries ?? [];

  // Get user's rank and score
  const userRank = getUserRank(currentCategory, currentTimeRange);
  const userEntry = entries.find((e) => e.isCurrentUser);
  const userScore = userEntry?.score ?? 0;

  // Get category and time range configs
  const categoryConfig = LEADERBOARD_CATEGORIES[currentCategory];

  // Get top players (top 10)
  const topPlayers = entries.slice(0, 10);

  // Get players near the user (user ± 3)
  const nearbyPlayers = useCallback((): LeaderboardEntry[] => {
    if (!userEntry) return [];
    const userIndex = entries.findIndex((e) => e.isCurrentUser);
    if (userIndex === -1) return [];

    const start = Math.max(0, userIndex - 2);
    const end = Math.min(entries.length, userIndex + 3);
    return entries.slice(start, end);
  }, [entries, userEntry]);

  // Auto-refresh on mount if no data
  useEffect(() => {
    if (!currentLeaderboard && !isLoading) {
      refreshLeaderboard();
    }
  }, [currentLeaderboard, isLoading, refreshLeaderboard]);

  // Format score for display
  const formatScoreValue = useCallback(
    (score: number): string => {
      return formatScore(score, currentCategory);
    },
    [currentCategory]
  );

  // Get rank change icon
  const getRankChangeIcon = useCallback((change?: LeaderboardEntry['change']): string => {
    switch (change) {
      case 'up':
        return '↑';
      case 'down':
        return '↓';
      case 'same':
        return '−';
      case 'new':
        return 'NEW';
      default:
        return '';
    }
  }, []);

  // Set category and refresh
  const setCategory = useCallback(
    (category: LeaderboardCategory) => {
      setCurrentCategory(category);
    },
    [setCurrentCategory]
  );

  // Set time range and refresh
  const setTimeRange = useCallback(
    (timeRange: TimeRange) => {
      setCurrentTimeRange(timeRange);
    },
    [setCurrentTimeRange]
  );

  return {
    // State
    currentCategory,
    currentTimeRange,
    entries,
    isLoading,
    userRank,
    userScore,

    // Computed
    categoryConfig,
    timeRangeConfig: TIME_RANGES[currentTimeRange],
    userEntry,
    topPlayers,
    nearbyPlayers: nearbyPlayers(),

    // Actions
    setCategory,
    setTimeRange,
    refresh: refreshLeaderboard,
    formatScoreValue,
    getRankChangeIcon,
  };
}

/**
 * Hook for updating user stats that affect leaderboard rankings
 */
export function useLeaderboardActions() {
  const { updateUserStat, incrementDesignsCount, getTotalDesignsCount } = useLeaderboardStore();

  const updateBudgetEfficiency = useCallback((costPerSqFt: number) => {
    updateUserStat('budgetEfficiencyScore', costPerSqFt);
  }, [updateUserStat]);

  const updateWeeklyChallenges = useCallback((count: number) => {
    updateUserStat('weeklyChallengesCompleted', count);
  }, [updateUserStat]);

  const updateLongestStreak = useCallback((days: number) => {
    updateUserStat('longestStreak', days);
  }, [updateUserStat]);

  const recordDesignCompletion = useCallback(() => {
    incrementDesignsCount();
  }, [incrementDesignsCount]);

  const getTotalDesigns = useCallback(() => {
    return getTotalDesignsCount();
  }, [getTotalDesignsCount]);

  return {
    updateBudgetEfficiency,
    updateWeeklyChallenges,
    updateLongestStreak,
    recordDesignCompletion,
    getTotalDesigns,
  };
}
