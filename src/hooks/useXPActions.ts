import { useCallback } from 'react';
import { useXPStore } from '../stores/xpStore';
import { useAchievementStore } from '../stores/achievementStore';
import { useStreakStore } from '../stores/streakStore';

// XP rewards for different actions
export const XP_REWARDS = {
  COMPLETE_DESIGN: 25,
  UNDER_BUDGET: 10,
  BUDGET_EFFICIENCY_HIGH: 50,
  BUDGET_EFFICIENCY_MEDIUM: 30,
  BUDGET_EFFICIENCY_LOW: 10,
  DAILY_CHALLENGE: 50,
  ACHIEVEMENT_UNLOCK: 100,
  CREATE_ROOM: 5,
  PLACE_FURNITURE: 2,
  STREAK_BONUS: 15,
  LEVEL_BONUS: 50,
  PERFECT_SCORE: 75,
  SPEED_BONUS: 20,
} as const;

export type XPRewardType = keyof typeof XP_REWARDS;

/**
 * Hook for awarding XP and handling XP-related actions
 */
export function useXPActions() {
  const addXP = useXPStore((s) => s.addXP);
  const currentLevel = useXPStore((s) => s.currentLevel);
  const totalXP = useXPStore((s) => s.totalXP);
  const unlockAchievement = useAchievementStore((s) => s.unlockAchievement);
  const completeDailyChallenge = useStreakStore((s) => s.completeDailyChallenge);

  /**
   * Award XP for completing a design
   */
  const awardDesignComplete = useCallback(
    (efficiency?: number) => {
      let xp = XP_REWARDS.COMPLETE_DESIGN;

      // Add efficiency bonus
      if (efficiency !== undefined) {
        if (efficiency >= 90) {
          xp += XP_REWARDS.BUDGET_EFFICIENCY_HIGH;
          unlockAchievement('penny-pincher');
        } else if (efficiency >= 75) {
          xp += XP_REWARDS.BUDGET_EFFICIENCY_MEDIUM;
        } else if (efficiency >= 50) {
          xp += XP_REWARDS.BUDGET_EFFICIENCY_LOW;
        }
      }

      addXP(xp, 'Design Complete');
      return xp;
    },
    [addXP, unlockAchievement]
  );

  /**
   * Award XP for completing the daily challenge
   */
  const awardDailyChallenge = useCallback(() => {
    completeDailyChallenge();
    addXP(XP_REWARDS.DAILY_CHALLENGE, 'Daily Challenge');
    return XP_REWARDS.DAILY_CHALLENGE;
  }, [addXP, completeDailyChallenge]);

  /**
   * Award XP for unlocking an achievement
   */
  const awardAchievement = useCallback(
    (achievementId: string) => {
      addXP(XP_REWARDS.ACHIEVEMENT_UNLOCK, 'Achievement');
      unlockAchievement(achievementId);
      return XP_REWARDS.ACHIEVEMENT_UNLOCK;
    },
    [addXP, unlockAchievement]
  );

  /**
   * Award XP for creating a room
   */
  const awardCreateRoom = useCallback(() => {
    addXP(XP_REWARDS.CREATE_ROOM, 'Room Created');
    return XP_REWARDS.CREATE_ROOM;
  }, [addXP]);

  /**
   * Award XP for placing furniture
   */
  const awardPlaceFurniture = useCallback(() => {
    addXP(XP_REWARDS.PLACE_FURNITURE, 'Furniture Placed');
    return XP_REWARDS.PLACE_FURNITURE;
  }, [addXP]);

  /**
   * Award streak bonus XP
   */
  const awardStreakBonus = useCallback(
    (streakDays: number) => {
      const bonus = Math.min(streakDays * XP_REWARDS.STREAK_BONUS, 100);
      addXP(bonus, `${streakDays} Day Streak`);
      return bonus;
    },
    [addXP]
  );

  /**
   * Award custom amount of XP
   */
  const awardCustomXP = useCallback(
    (amount: number, source: string) => {
      addXP(amount, source);
      return amount;
    },
    [addXP]
  );

  /**
   * Calculate progress percentage toward next level
   */
  const getLevelProgress = useCallback(() => {
    const xpInCurrentLevel = useXPStore.getState().xpInCurrentLevel;
    const xpToNextLevel = useXPStore.getState().xpToNextLevel;
    if (xpToNextLevel === 0) return 100;
    return (xpInCurrentLevel / xpToNextLevel) * 100;
  }, []);

  return {
    // State
    currentLevel,
    totalXP,
    getLevelProgress,

    // Actions
    awardDesignComplete,
    awardDailyChallenge,
    awardAchievement,
    awardCreateRoom,
    awardPlaceFurniture,
    awardStreakBonus,
    awardCustomXP,
  };
}
