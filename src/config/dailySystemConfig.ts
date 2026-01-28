
export interface StreakState {
  currentStreak: number;       // Days in a row
  longestStreak: number;       // Personal record
  lastLoginDate: string;       // ISO Date string
  hasFrozen: boolean;          // Is a streak freeze active today?
  freezeInventory: number;     // Number of 'Freeze' items owned
}

export type ChallengeType = 'BRICK_PLACEMENT' | 'MATH_QUIZ' | 'BUDGET_SAVING' | 'LOGIN' | 'SAVE_PLAN';

export interface DailyChallenge {
  id: string;
  dayOfWeek?: number;          // 0-6 (Sun-Sat), optional if random
  title: string;
  description: string;
  type: ChallengeType;
  target: number;              // The numeric goal (e.g., 50 bricks)
  progress: number;            // Current progress towards target (default 0)
  reward: {
    currency: number;          // "Studs" or "Coins"
    xp: number;
    itemReward?: string;       // e.g., "Golden Brick"
  };
  isCompleted: boolean;
}

export const DAILY_SYSTEM_CONFIG = {
  // Default State for a new user
  initialState: {
    currentStreak: 0,
    longestStreak: 0,
    lastLoginDate: new Date().toISOString(),
    hasFrozen: false,
    freezeInventory: 1 // Start them with one freebie
  } as StreakState,

  // A pool of challenges to pick from daily
  challengePool: [
    {
      id: "ch_monday_math",
      title: "Perimeter Pro",
      description: "Correctly calculate the perimeter of 3 different rooms.",
      type: 'MATH_QUIZ',
      target: 3,
      progress: 0,
      reward: { currency: 50, xp: 25 },
      isCompleted: false
    },
    {
      id: "ch_tuesday_builder",
      title: "Brick Layer",
      description: "Place at least 100 lego bricks in any design.",
      type: 'BRICK_PLACEMENT',
      target: 100,
      progress: 0,
      reward: { currency: 40, xp: 20 },
      isCompleted: false
    },
    {
      id: "ch_wednesday_budget",
      title: "Frugal Architect",
      description: "Complete a room design while using less than $200 of the budget.",
      type: 'BUDGET_SAVING',
      target: 200, // logic: spent < target
      progress: 0,
      reward: { currency: 100, xp: 50, itemReward: "Silver Stud" },
      isCompleted: false
    },
    {
      id: "ch_weekend_warrior",
      title: "Weekend Renovation",
      description: "Edit and save 2 existing floor plans.",
      type: 'SAVE_PLAN',
      target: 2,
      progress: 0,
      reward: { currency: 150, xp: 75 },
      isCompleted: false
    }
  ] as DailyChallenge[],
  
  // Logic constants
  streakRules: {
    freezeCost: 500,           // Cost in virtual currency to buy a freeze
    bonusMultiplier: 1.5,      // XP multiplier for maintaining a 7-day streak
    gracePeriodHours: 24       // Time after midnight before streak breaks
  }
};
