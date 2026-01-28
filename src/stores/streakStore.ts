import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ChallengeType = 'budget-cap' | 'constraint' | 'speed' | 'theme';

export interface DailyChallenge {
  id: string;
  date: string;
  type: ChallengeType;
  title: string;
  description: string;
  constraint?: string;
  bonusXP: number;
  completed: boolean;
}

export const CHALLENGE_TEMPLATES = [
  {
    type: 'budget-cap' as ChallengeType,
    title: 'Budget Hawk',
    description: 'Complete a design under 50% of the budget cap',
    bonusXP: 50,
  },
  {
    type: 'constraint' as ChallengeType,
    title: 'Cozy Living',
    description: 'Design a functional layout under 150 sq ft',
    bonusXP: 40,
  },
  {
    type: 'constraint' as ChallengeType,
    title: 'Multi-Room Master',
    description: 'Create at least 3 rooms in your design',
    bonusXP: 35,
  },
  {
    type: 'speed' as ChallengeType,
    title: 'Quick Architect',
    description: 'Complete any design challenge (bonus for efficiency)',
    bonusXP: 30,
  },
  {
    type: 'theme' as ChallengeType,
    title: 'Minimalist',
    description: 'Use only 3 or fewer furniture items',
    bonusXP: 35,
  },
  {
    type: 'constraint' as ChallengeType,
    title: 'Space Optimizer',
    description: 'Achieve 90%+ floor coverage',
    bonusXP: 45,
  },
  {
    type: 'budget-cap' as ChallengeType,
    title: 'Eco Warrior',
    description: 'Complete with under $300 total cost',
    bonusXP: 50,
  },
];

// Generate a deterministic daily challenge based on date
const generateDailyChallenge = (date: Date): DailyChallenge => {
  const dateStr = date.toISOString().split('T')[0];
  // Simple hash of date string for seed
  const hash = dateStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const templateIndex = hash % CHALLENGE_TEMPLATES.length;
  const template = CHALLENGE_TEMPLATES[templateIndex];

  return {
    id: `daily-${dateStr}`,
    date: dateStr,
    type: template.type,
    title: template.title,
    description: template.description,
    bonusXP: template.bonusXP,
    completed: false,
  };
};

// Check if a date is yesterday (for streak calculation)
const isYesterday = (date1: Date, date2: Date): boolean => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d1.setHours(0, 0, 0, 0);
  d2.setHours(0, 0, 0, 0);
  const diffTime = d1.getTime() - d2.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays === 1;
};

// Check if two dates are the same day
const isSameDay = (date1: Date, date2: Date): boolean => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

interface StreakState {
  currentStreak: number;
  longestStreak: number;
  lastPlayedDate: string | null;
  streakFreezes: number;
  dailyChallenge: DailyChallenge | null;
  lastLoginDate: string | null;
}

interface StreakStore extends StreakState {
  updateStreak: () => void;
  completeDailyChallenge: () => void;
  useStreakFreeze: () => boolean;
  addStreakFreeze: () => void;
  checkAndGenerateChallenge: () => void;
  resetStreak: () => void;
}

const getTodayString = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const useStreakStore = create<StreakStore>()(
  persist(
    (set, get) => ({
      currentStreak: 0,
      longestStreak: 0,
      lastPlayedDate: null,
      streakFreezes: 1, // Start with 1 free freeze
      dailyChallenge: null,
      lastLoginDate: null,

      updateStreak: () => {
        const state = get();
        const today = getTodayString();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayString = yesterday.toISOString().split('T')[0];

        // If already played today, don't update streak
        if (state.lastPlayedDate === today) {
          return;
        }

        let newStreak = state.currentStreak;

        // Check if streak should continue or reset
        if (state.lastPlayedDate === yesterdayString) {
          // Consecutive day - increment streak
          newStreak = state.currentStreak + 1;
        } else if (state.lastPlayedDate !== today) {
          // Streak broken - reset to 1 (starting new streak today)
          newStreak = 1;
        }

        const newLongestStreak = Math.max(newStreak, state.longestStreak);

        set({
          currentStreak: newStreak,
          longestStreak: newLongestStreak,
          lastPlayedDate: today,
          lastLoginDate: today,
        });
      },

      completeDailyChallenge: () => {
        const state = get();
        if (state.dailyChallenge && !state.dailyChallenge.completed) {
          set({
            dailyChallenge: { ...state.dailyChallenge, completed: true },
          });
        }
      },

      useStreakFreeze: () => {
        const state = get();
        if (state.streakFreezes > 0) {
          set({ streakFreezes: state.streakFreezes - 1 });
          return true;
        }
        return false;
      },

      addStreakFreeze: () => {
        const state = get();
        set({ streakFreezes: state.streakFreezes + 1 });
      },

      checkAndGenerateChallenge: () => {
        const state = get();
        const today = getTodayString();

        // Generate new challenge if it's a new day
        if (!state.dailyChallenge || state.dailyChallenge.date !== today) {
          const newChallenge = generateDailyChallenge(new Date());
          set({ dailyChallenge: newChallenge });
        }
      },

      resetStreak: () => {
        set({
          currentStreak: 0,
          longestStreak: 0,
          lastPlayedDate: null,
          streakFreezes: 1,
          dailyChallenge: null,
          lastLoginDate: null,
        });
      },
    }),
    {
      name: 'tiny-homes-streak',
    }
  )
);
