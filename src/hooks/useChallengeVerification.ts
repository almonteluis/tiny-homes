import { useCallback } from 'react';
import { useStreakStore } from '../stores/streakStore';
import { useXPActions } from './useXPActions';
import { ChallengeType } from '../config/dailySystemConfig';
import { useChallengeToastStore } from '../stores/challengeToastStore';

export function useChallengeVerification() {
  const { incrementChallengeProgress, dailyChallenge } = useStreakStore();
  const { awardDailyChallenge } = useXPActions();
  const { showToast } = useChallengeToastStore();

  const verifyAction = useCallback((type: ChallengeType, amount: number = 1, isAbsolute: boolean = false) => {
    if (!dailyChallenge || dailyChallenge.isCompleted) {
      return { didComplete: false, currentProgress: 0, target: dailyChallenge?.target || 0 };
    }

    // Only process if type matches
    if (dailyChallenge.type !== type) {
      return { didComplete: false, currentProgress: dailyChallenge.progress || 0, target: dailyChallenge.target };
    }

    const result = incrementChallengeProgress(amount, type, isAbsolute);

    if (result.didComplete) {
      // Completed! Award rewards
      awardDailyChallenge(dailyChallenge.reward.xp, dailyChallenge.reward.currency);

      // Trigger completion toast
      showToast(
        'Challenge Completed!',
        `+${dailyChallenge.reward.xp} XP ${dailyChallenge.reward.currency > 0 ? `+${dailyChallenge.reward.currency} Coins` : ''}`,
        'success'
      );
    } else if (result.currentProgress > 0) {
      // Progress made - show toast
      // For challenges with large targets (like 100 bricks), don't spam every update
      const shouldShowToast =
        result.target <= 10 || // Small targets - always show
        result.currentProgress % 10 === 0 || // Every 10 for large targets
        result.currentProgress === result.target; // Always show completion

      if (shouldShowToast) {
        const subMessage = `${result.currentProgress}/${result.target} ${getProgressLabel(type)}`;
        showToast('Challenge Progress', subMessage, 'progress');
      }
    }

    return result;
  }, [dailyChallenge, incrementChallengeProgress, awardDailyChallenge, showToast]);

  return { verifyAction };
}

// Helper to get human-readable progress label
function getProgressLabel(type: ChallengeType): string {
  switch (type) {
    case 'BRICK_PLACEMENT':
      return 'bricks placed';
    case 'MATH_QUIZ':
      return 'questions answered';
    case 'SAVE_PLAN':
      return 'plans saved';
    case 'BUDGET_SAVING':
      return 'budget used';
    case 'LOGIN':
      return 'logins';
    default:
      return 'progress';
  }
}
