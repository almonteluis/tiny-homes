import { useCallback } from 'react';
import { useXPStore } from '../stores/xpStore';
import { useAchievementStore } from '../stores/achievementStore';
import { useStreakStore } from '../stores/streakStore';
import { useJuice } from './useJuice';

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
  const currentLevelId = useXPStore((s) => s.currentLevelId);
  const totalXP = useXPStore((s) => s.totalXP);
  const unlockBadge = useAchievementStore((s) => s.unlockBadge);
  const completeDailyChallenge = useStreakStore((s) => s.completeDailyChallenge);
  const { trigger } = useJuice();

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
          // In real implementation we'd probably use checkBadges instead of direct unlock
          // But keeping consistency with previous logic which manually unlocked specific achievements:
          // unlockBadge('bdg_hawk'); // Assuming we want to map this logic to new badges if appropriate
        } else if (efficiency >= 75) {
          xp += XP_REWARDS.BUDGET_EFFICIENCY_MEDIUM;
        } else if (efficiency >= 50) {
          xp += XP_REWARDS.BUDGET_EFFICIENCY_LOW;
        }
      }

      addXP(xp, 'Design Complete');
      return xp;
    },
    [addXP]
  );

  /**
   * Award XP for completing the daily challenge
   */
  /**
   * Award XP for completing the daily challenge
   */
  const awardDailyChallenge = useCallback((xpAmount: number, _currencyAmount: number) => {
    const challenge = completeDailyChallenge();
    if (challenge) {
       // Trigger celebration feedback
       trigger("confetti");
       addXP(xpAmount, 'Daily Challenge');
       // TODO: Add currency award logic if/when currencyStore exists
       // addCurrency(_currencyAmount, 'Daily Challenge');
       return xpAmount;
    }
    return 0;
  }, [addXP, completeDailyChallenge, trigger]);

  /**
   * Award XP for unlocking an achievement (badge)
   */
  const awardBadge = useCallback(
    (badgeId: string) => {
      // Trigger multi-sensory feedback
      trigger("achievement");
      addXP(XP_REWARDS.ACHIEVEMENT_UNLOCK, 'Badge Earned');
      unlockBadge(badgeId);
      return XP_REWARDS.ACHIEVEMENT_UNLOCK;
    },
    [addXP, unlockBadge, trigger]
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
    currentLevelId,
    totalXP,
    getLevelProgress,

    // Actions
    awardDesignComplete,
    awardDailyChallenge,
    awardBadge,
    awardCreateRoom,
    awardPlaceFurniture,
    awardStreakBonus,
    awardCustomXP,
  };
}
