import { useCallback, useEffect } from 'react';
import { useStreakStore } from '../stores/streakStore';
import { getTodayString, isToday, isYesterday, isSameDay } from '../utils/timeUtils';

/**
 * Hook for managing user streak and daily challenges
 */
export function useStreak() {
  const {
    currentStreak,
    longestStreak,
    lastPlayedDate,
    streakFreezes,
    dailyChallenge,
    lastLoginDate,
    updateStreak,
    useStreakFreeze,
    addStreakFreeze,
    checkAndGenerateChallenge,
    completeDailyChallenge,
  } = useStreakStore();

  // Update streak on mount if needed
  useEffect(() => {
    const today = getTodayString();

    // Check if streak should be updated
    if (lastPlayedDate !== today) {
      // If last played was yesterday, increment streak
      // If last played was today, do nothing
      // If last played was before yesterday, reset streak (unless freeze is used)
      if (lastPlayedDate && isYesterday(lastPlayedDate)) {
        updateStreak(); // This will increment
      } else if (!lastPlayedDate || (!isToday(lastPlayedDate) && !isYesterday(lastPlayedDate))) {
        // Streak broken - this will reset to 1
        if (lastPlayedDate && !isSameDay(lastPlayedDate, new Date())) {
          updateStreak();
        }
      }
    }

    // Generate today's challenge if needed
    checkAndGenerateChallenge();
  }, [lastPlayedDate, updateStreak, checkAndGenerateChallenge]);

  /**
   * Check if streak is in danger (not played today/yesterday)
   */
  const isStreakInDanger = useCallback(() => {
    if (!lastPlayedDate || currentStreak === 0) return false;
    const today = getTodayString();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toISOString().split('T')[0];

    return lastPlayedDate !== today && lastPlayedDate !== yesterdayString;
  }, [lastPlayedDate, currentStreak]);

  /**
   * Get the number of days until streak is lost
   */
  const getDaysUntilLost = useCallback(() => {
    if (!lastPlayedDate) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastPlayed = new Date(lastPlayedDate);
    lastPlayed.setHours(0, 0, 0, 0);

    const diffTime = today.getTime() - lastPlayed.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // If played today or yesterday, streak is safe
    if (diffDays <= 1) return -1; // Safe

    // Otherwise, streak is already broken unless freeze is used
    return 0;
  }, [lastPlayedDate]);

  /**
   * Check if user can play today without losing streak
   */
  const canPlayToday = useCallback(() => {
    const today = getTodayString();
    return lastPlayedDate !== today;
  }, [lastPlayedDate]);

  /**
   * Get streak status message
   */
  const getStreakStatus = useCallback(() => {
    if (currentStreak === 0) {
      return { message: 'Start your streak today!', type: 'neutral' as const };
    }

    if (isToday(lastPlayedDate || '')) {
      return {
        message: `${currentStreak} day streak! Keep it up!`,
        type: 'success' as const,
      };
    }

    if (isYesterday(lastPlayedDate || '')) {
      return {
        message: `Play today to extend your ${currentStreak} day streak!`,
        type: 'warning' as const,
      };
    }

    if (streakFreezes > 0) {
      return {
        message: 'Use a streak freeze to save your progress!',
        type: 'danger' as const,
      };
    }

    return {
      message: 'Start a new streak today!',
      type: 'neutral' as const,
    };
  }, [currentStreak, lastPlayedDate, streakFreezes]);

  /**
   * Get milestone rewards for streak
   */
  const getStreakMilestone = useCallback(() => {
    const milestones = [
      { days: 3, reward: '15 XP bonus', icon: '🔥' },
      { days: 7, reward: 'Streak freeze', icon: '💎' },
      { days: 14, reward: '50 XP bonus', icon: '🏆' },
      { days: 30, reward: 'Exclusive badge', icon: '👑' },
      { days: 60, reward: '3 streak freezes', icon: '❄️' },
      { days: 100, reward: 'Legendary status', icon: '⭐' },
      { days: 365, reward: 'Hall of Fame', icon: '🌟' },
    ];

    // Find next milestone
    const nextMilestone = milestones.find((m) => m.days > currentStreak);
    // Find last achieved milestone
    const lastMilestone = [...milestones].reverse().find((m) => m.days <= currentStreak);

    return {
      nextMilestone: nextMilestone || null,
      lastMilestone: lastMilestone || null,
      progressToNext: nextMilestone
        ? ((currentStreak - (lastMilestone?.days || 0)) / (nextMilestone.days - (lastMilestone?.days || 0))) *
          100
        : 100,
    };
  }, [currentStreak]);

  /**
   * Check if daily challenge is available and not completed
   */
  const isDailyChallengeAvailable = useCallback(() => {
    if (!dailyChallenge) return false;
    return !dailyChallenge.completed && isToday(dailyChallenge.date);
  }, [dailyChallenge]);

  return {
    // State
    currentStreak,
    longestStreak,
    lastPlayedDate,
    streakFreezes,
    dailyChallenge,
    lastLoginDate,

    // Computed
    isStreakInDanger: isStreakInDanger(),
    daysUntilLost: getDaysUntilLost(),
    canPlayToday: canPlayToday(),
    streakStatus: getStreakStatus(),
    streakMilestone: getStreakMilestone(),
    isDailyChallengeAvailable: isDailyChallengeAvailable(),

    // Actions
    updateStreak,
    useStreakFreeze,
    addStreakFreeze,
    completeDailyChallenge,
    checkAndGenerateChallenge,
  };
}
