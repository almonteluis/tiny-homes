import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  DAILY_SYSTEM_CONFIG,
  StreakState,
  DailyChallenge,
  ChallengeType,
} from '../config/dailySystemConfig';



// Helper: Get today's date string
const getTodayString = (): string => {
  return new Date().toISOString().split('T')[0];
};

interface StreakStore extends StreakState {
  dailyChallenge: DailyChallenge | null;
  updateStreak: (loginOverride?: string) => void;
  completeDailyChallenge: () => DailyChallenge | null;
  incrementChallengeProgress: (amount: number, type: ChallengeType, isAbsolute?: boolean) => { didComplete: boolean, currentProgress: number, target: number };
  useStreakFreeze: () => boolean;
  addStreakFreeze: (amount?: number) => void;
  checkAndGenerateChallenge: () => void;
  resetStreak: () => void;
}

export const useStreakStore = create<StreakStore>()(
  persist(
    (set, get) => ({
      ...DAILY_SYSTEM_CONFIG.initialState,
      dailyChallenge: null,

      updateStreak: (loginOverride?: string) => {
        const state = get();
        const today = getTodayString();
        // Use override if provided, else use state
        const lastLoginToCheck = loginOverride || state.lastLoginDate;
        
        // If already logged in today (and processed), don't update streak logic again
        // We check against state.lastLoginDate to see if *streak* was updated today.
        // But if we are providing an override, we might be testing.
        if (!loginOverride && state.lastLoginDate.split('T')[0] === today) {
           return;
        }
        
        // Check gap
        const d1 = new Date(today); // midnight
        const d2 = new Date(lastLoginToCheck.split('T')[0]); // midnight of last login
        
        const diffTime = d1.getTime() - d2.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        let newStreak = state.currentStreak;
        let newHasFrozen = false;
        let newFreezeInventory = state.freezeInventory;

        if (diffDays === 1) {
           // Consecutive day - increment!
           newStreak += 1;
        } else if (diffDays > 1) {
           // Missed days!
           // Check for freeze
           if (state.freezeInventory > 0) {
              // Consumed a freeze for YESTERDAY (conceptually). 
              // Duolingo logic: If you miss a day, freeze protects streak.
              // If you miss 2 days, usually freeze only protects one.
              // Here we implement simple logic: If missed > 1 day, try to use freeze to keep streak
              // But real freeze usually works if you missed ONE day.
              // If diffDays == 2 (e.g. played Monday, today is Wednesday), you missed Tuesday.
              // So we use 1 freeze.
              // If diffDays > 2 (played Monday, today is Thursday), you missed Tue & Wed. Frozen? Maybe just protect one? 
              // Simplest: If you have freeze, consume 1 and KEEP streak. 
              // Ideally we'd deplete multiple freezes for multiple days, but let's stick to simple "Loss Aversion".
              
              newFreezeInventory -= 1;
              newHasFrozen = true;
              // Streak stays same (protected) or increments? Usually stays same or just doesn't reset.
              // Let's say it protects the streak count, but today counts as a new day so +1?
              // Standard logic: Protection day maintains streak. Today adds to it.
              // So: Streak is maintained.
              // Effectively we pretend we played yesterday.
              
              // However, user prompt says "Streak Freeze" protection.
              // Let's assume it protects the streak from resetting.
              // So we don't reset to 0. We keep `currentStreak`. 
              // Since we are logging in TODAY, we should probably increment it? 
              // Or does freeze just mean "you didn't lose it"? 
              // Let's increment it to be generous (Positive Reinforcement).
              newStreak += 1;
           } else {
              // Streak broken
              newStreak = 1; // Start over today
           }
        } else {
           // diffDays <= 0 (same day or time travel), do nothing special?
           // handled by initial check usually, but if here:
           if (newStreak === 0) newStreak = 1;
        }

        const newLongestStreak = Math.max(newStreak, state.longestStreak);

        set({
           currentStreak: newStreak,
           longestStreak: newLongestStreak,
           lastLoginDate: new Date().toISOString(),
           freezeInventory: newFreezeInventory,
           hasFrozen: newHasFrozen
        });
      },

      completeDailyChallenge: () => {
        const state = get();
        if (state.dailyChallenge && !state.dailyChallenge.isCompleted) {
          const updatedChallenge = { ...state.dailyChallenge, isCompleted: true, progress: state.dailyChallenge.target };
          set({
            dailyChallenge: updatedChallenge,
          });
          return updatedChallenge;
        }
        return null; // Already completed or no challenge
      },

      incrementChallengeProgress: (amount, type, isAbsolute = false) => {
        const state = get();
        const challenge = state.dailyChallenge;

        if (!challenge || challenge.isCompleted || challenge.type !== type) {
          return { didComplete: false, currentProgress: challenge?.progress || 0, target: challenge?.target || 0 };
        }

        // Calculate new progress: if absolute, use amount directly, else add
        let newProgress = isAbsolute ? amount : (challenge.progress || 0) + amount;
        
        // Ensure we don't regress if using absolute? Depends. 
        // For "Reach X bricks", we generally want max(current, new). 
        // But if user deletes bricks, progress should probably go down? 
        // "Place 100 bricks" usually means "Cumulative Placed", not "Have 100".
        // But earlier we decided "Place at least 100 lego bricks in any design" implies having them.
        // Let's assume monotonic for challenges unless specified.
        // For simplicity: newProgress. 
        
        // Cap at target for display niceness, but logic works either way.
        // Actually, let's keep it bounded.
        newProgress = Math.min(newProgress, challenge.target);
        const didComplete = newProgress >= challenge.target;
        
        // Optimization: Don't update if no change
        if (newProgress === challenge.progress && !didComplete) {
            return { didComplete: false, currentProgress: newProgress, target: challenge.target };
        }

        const updatedChallenge = { 
          ...challenge, 
          progress: newProgress,
          isCompleted: didComplete 
        };
        
        set({ dailyChallenge: updatedChallenge });
        
        return { 
          didComplete, 
          currentProgress: newProgress, 
          target: challenge.target 
        };
      },

      useStreakFreeze: () => {
         // Manual use case? Or unused if handled automatically in updateStreak?
         // Maybe user buys one?
         return false; 
      },

      addStreakFreeze: (amount = 1) => {
        const state = get();
        set({ freezeInventory: state.freezeInventory + amount });
      },

      checkAndGenerateChallenge: () => {
        const state = get();
        const today = getTodayString();

        // DEBUG LOGGING
        console.log('[StreakStore] Checking Challenge:', { dailyChallenge: state.dailyChallenge, today });

        // Force reset if not the forced challenge (DEBUGGING ONLY)
        const isForced = state.dailyChallenge?.id.endsWith('-forced');
        
        // If no challenge, or challenge is from a previous day, OR (important) if we want to force the new test challenge
        if (!state.dailyChallenge || (state.dailyChallenge.id.split('_')[1] !== today && !state.dailyChallenge.id.startsWith('daily-')) || !isForced) { 
           // Need a new challenge
           // Id logic in config is just 'ch_monday...', we need unique Daily IDs or recycled?
           // Let's pick one from pool based on Random or Day
           
           // Filter pool by day if specified, or pick random
           const pool = DAILY_SYSTEM_CONFIG.challengePool;
           

           // Simple random selection for now as per "randomized Daily Missions" request default
           // If we wanted day specific, we'd filter: pool.filter(c => c.dayOfWeek === undefined || c.dayOfWeek === dayOfWeek)
           
           // DEBUG: Force 'Place 100 Bricks' challenge for user verification
           // const randomIndex = Math.floor(Math.random() * pool.length);
           // const template = pool[randomIndex];
           
           const template = pool.find(c => c.type === 'BRICK_PLACEMENT') || pool[0];
           
           // Create a concrete instance
           const newChallenge: DailyChallenge = {
             ...template,
             id: `daily-${today}-${template.id}-forced-bricks`, // Unique ID for today
             isCompleted: false,
             progress: 0
           };
           
           set({ dailyChallenge: newChallenge });
        }
      },

      resetStreak: () => {
        set({
           ...DAILY_SYSTEM_CONFIG.initialState,
           dailyChallenge: null
        });
      },
    }),
    {
      name: 'tiny-homes-streak',
    }
  )
);
