import { useCallback, useEffect, useRef } from 'react';
import { useStreakStore } from '../stores/streakStore';
import { useJuice } from './useJuice';

/**
 * Helper to get today's date string
 */
const getTodayString = (): string => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Hook for managing user streak and daily challenges
 */
export function useStreak() {
  const {
    currentStreak,
    longestStreak,
    lastLoginDate,
    freezeInventory,
    hasFrozen,
    dailyChallenge,
    updateStreak,
    useStreakFreeze,
    addStreakFreeze,
    checkAndGenerateChallenge,
    completeDailyChallenge,
  } = useStreakStore();
  const { trigger } = useJuice();
  const previousStreakRef = useRef(currentStreak);

  // Track streak milestone achievements
  useEffect(() => {
    const milestones = [3, 7, 14, 30, 60, 100];
    const prevStreak = previousStreakRef.current;

    // Check if we hit a new milestone
    milestones.forEach((milestone) => {
      if (prevStreak < milestone && currentStreak >= milestone) {
        trigger("confetti");
      }
    });

    previousStreakRef.current = currentStreak;
  }, [currentStreak, trigger]);

  // Update streak on mount/effect
  useEffect(() => {
    // Attempt update logic (handled by store)
    updateStreak();
    
    // Generate today's challenge if needed
    checkAndGenerateChallenge();
  }, [updateStreak, checkAndGenerateChallenge]);

  /**
   * Check if streak is in danger (not played today/yesterday)
   * With new logic, "danger" means we haven't logged in today.
   * If we played yesterday, we are safe but need to play today to extend.
   */
  const isStreakInDanger = useCallback(() => {
    if (!lastLoginDate || currentStreak === 0) return false;
    const today = getTodayString();
    
    // If we haven't logged in today, and we have a streak, we should encourage playing.
    return lastLoginDate.split('T')[0] !== today;
  }, [lastLoginDate, currentStreak]);

  /**
   * Get the number of days until streak is lost
   * In new system, we just check gap.
   */
  const getDaysUntilLost = useCallback(() => {
    if (!lastLoginDate) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastPlayed = new Date(lastLoginDate);
    lastPlayed.setHours(0, 0, 0, 0);
 
    const diffTime = today.getTime() - lastPlayed.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // If played today (0) or yesterday (1), streak is safe
    if (diffDays <= 1) return -1; // Safe
    return 0; // Lost (unless frozen)
  }, [lastLoginDate]);

  /**
   * Check if user can play today without losing streak
   * (Always true, but useful for UI state: "You've already played today")
   */
  const canPlayToday = useCallback(() => {
    const today = getTodayString();
    return lastLoginDate?.split('T')[0] !== today;
  }, [lastLoginDate]);

  /**
   * Get streak status message
   */
  const getStreakStatus = useCallback(() => {
    if (currentStreak === 0) {
      return { message: 'Start your streak today!', type: 'neutral' as const };
    }
    
    const today = getTodayString();
    const lastLogin = lastLoginDate?.split('T')[0];

    if (lastLogin === today) {
       if (hasFrozen) {
          return {
            message: 'Streak saved by a freeze!',
            type: 'warning' as const
          };
       }
       return {
         message: `${currentStreak} day streak! Keep it up!`,
         type: 'success' as const,
       };
    }

    if (freezeInventory > 0) {
      return {
        message: `Play today! You have ${freezeInventory} streak freeze(s).`,
        type: 'warning' as const,
      };
    }

    return {
      message: 'Play today to extend your streak!',
      type: 'danger' as const,
    };
  }, [currentStreak, lastLoginDate, freezeInventory, hasFrozen]);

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
    // Check if challenge date matches today (based on ID or logic)
    // Actually we just check completion status for current active challenge
    return !dailyChallenge.isCompleted;
  }, [dailyChallenge]);

  return {
    // State
    currentStreak,
    longestStreak,
    lastLoginDate, // Renamed from lastPlayedDate
    freezeInventory, // Renamed from streakFreezes
    dailyChallenge,
    hasFrozen, // New
    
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
