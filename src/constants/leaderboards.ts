/**
 * Leaderboard type definitions and scoring algorithms
 */

export type LeaderboardCategory = 'budget-efficiency' | 'weekly-challenges' | 'total-designs' | 'longest-streak';
export type TimeRange = 'daily' | 'weekly' | 'all-time';

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  avatar?: string;
  score: number;
  secondaryScore?: number; // For tie-breaking
  change?: 'up' | 'down' | 'same' | 'new'; // Rank change indicator
  isCurrentUser: boolean;
}

export interface LeaderboardCategoryConfig {
  id: LeaderboardCategory;
  name: string;
  description: string;
  icon: string;
  unit: string;
  higherIsBetter: boolean;
  timeRangeSupport: TimeRange[];
}

/**
 * Leaderboard categories configuration
 */
export const LEADERBOARD_CATEGORIES: Record<LeaderboardCategory, LeaderboardCategoryConfig> = {
  'budget-efficiency': {
    id: 'budget-efficiency',
    name: 'Budget Efficiency',
    description: 'Lowest cost per square foot',
    icon: '💰',
    unit: '$/ft²',
    higherIsBetter: false, // Lower is better
    timeRangeSupport: ['weekly', 'all-time'],
  },
  'weekly-challenges': {
    id: 'weekly-challenges',
    name: 'Weekly Challenges',
    description: 'Daily challenges completed this week',
    icon: '⭐',
    unit: 'challenges',
    higherIsBetter: true,
    timeRangeSupport: ['weekly', 'all-time'],
  },
  'total-designs': {
    id: 'total-designs',
    name: 'Total Designs',
    description: 'Total floor plans created',
    icon: '🏠',
    unit: 'designs',
    higherIsBetter: true,
    timeRangeSupport: ['weekly', 'all-time'],
  },
  'longest-streak': {
    id: 'longest-streak',
    name: 'Longest Streak',
    description: 'Consecutive days of activity',
    icon: '🔥',
    unit: 'days',
    higherIsBetter: true,
    timeRangeSupport: ['all-time'],
  },
};

/**
 * Time range filters
 */
export const TIME_RANGES: Record<TimeRange, { label: string; description: string; days?: number }> = {
  daily: {
    label: 'Today',
    description: 'Top performances today',
    days: 1,
  },
  weekly: {
    label: 'This Week',
    description: 'Top performances this week',
    days: 7,
  },
  'all-time': {
    label: 'All Time',
    description: 'All-time best performances',
  },
};

/**
 * Mock user profiles for leaderboard data
 */
export const MOCK_USERS = [
  { id: 'user-1', name: 'Architect_Pro', avatar: '👨‍🎨' },
  { id: 'user-2', name: 'TinyHomeFan', avatar: '🏡' },
  { id: 'user-3', name: 'EcoBuilder', avatar: '🌱' },
  { id: 'user-4', name: 'DesignMaster', avatar: '🎨' },
  { id: 'user-5', name: 'SpaceSaver', avatar: '📐' },
  { id: 'user-6', name: 'BudgetHawk', avatar: '🦅' },
  { id: 'user-7', name: 'MinimalistJoe', avatar: '🧘' },
  { id: 'user-8', name: 'Craftsman', avatar: '🔨' },
  { id: 'user-9', name: 'TinyLiving', avatar: '⛺' },
  { id: 'user-10', name: 'GreenBuilder', avatar: '🌿' },
  { id: 'user-11', name: 'SmartSpace', avatar: '🧠' },
  { id: 'user-12', name: 'CozyCreator', avatar: '☕' },
  { id: 'user-13', name: 'EfficiencyExpert', avatar: '⚡' },
  { id: 'user-14', name: 'DreamHomeDesigner', avatar: '✨' },
  { id: 'user-15', name: 'PocketArchitect', avatar: '🏗️' },
  { id: 'user-16', name: 'SustainableSam', avatar: '🌍' },
  { id: 'user-17', name: 'CompactLiving', avatar: '📦' },
  { id: 'user-18', name: 'MicroMaster', avatar: '🔬' },
  { id: 'user-19', name: 'SimpleSpaces', avatar: '🤍' },
  { id: 'user-20', name: 'BudgetBuilder', avatar: '💵' },
  { id: 'user-21', name: 'TinyDreamer', avatar: '💭' },
  { id: 'user-22', name: 'EcoElegant', avatar: '🌺' },
  { id: 'user-23', name: 'RusticRetreat', avatar: '🪵' },
  { id: 'user-24', name: 'UrbanMicro', avatar: '🏙️' },
  { id: 'user-25', name: 'NomadNest', avatar: '🚐' },
  { id: 'user-26', name: 'ZenBuilder', avatar: '☯️' },
  { id: 'user-27', name: 'CanvasCreator', avatar: '🖼️' },
  { id: 'user-28', name: 'PioneerPal', avatar: '🤠' },
  { id: 'user-29', name: 'StarterSpecialist', avatar: '🚀' },
  { id: 'user-30', name: 'BudgetBoss', avatar: '👑' },
];

/**
 * Current user ID for leaderboard purposes
 */
export const CURRENT_USER_ID = 'current-user';

/**
 * Score calculation functions for each category
 */
export const ScoreCalculators = {
  'budget-efficiency': (totalCost: number, totalArea: number): number => {
    if (totalArea <= 0) return 999;
    return Math.round((totalCost / totalArea) * 100) / 100; // Cost per sq ft
  },

  'weekly-challenges': (completedCount: number): number => {
    return completedCount;
  },

  'total-designs': (designCount: number): number => {
    return designCount;
  },

  'longest-streak': (streakDays: number): number => {
    return streakDays;
  },
};

/**
 * Rank badge colors
 */
export const RANK_COLORS = {
  1: {
    bg: 'from-yellow-400 to-amber-500',
    text: 'text-yellow-700',
    border: 'border-yellow-400',
    icon: '🥇',
  },
  2: {
    bg: 'from-gray-300 to-gray-400',
    text: 'text-gray-700',
    border: 'border-gray-300',
    icon: '🥈',
  },
  3: {
    bg: 'from-orange-300 to-orange-400',
    text: 'text-orange-700',
    border: 'border-orange-300',
    icon: '🥉',
  },
};

/**
 * Generate mock leaderboard data for a category
 */
export function generateMockLeaderboard(
  category: LeaderboardCategory,
  _timeRange: TimeRange,
  currentUserData?: { score: number; secondaryScore?: number }
): LeaderboardEntry[] {
  const entries: LeaderboardEntry[] = [];

  // Generate scores for mock users based on category
  MOCK_USERS.forEach((user) => {
    let score: number;
    let secondaryScore: number;

    switch (category) {
      case 'budget-efficiency':
        // Lower is better: $15-$50 per sq ft
        score = Math.round((15 + Math.random() * 35) * 100) / 100;
        secondaryScore = Math.floor(Math.random() * 1000); // XP for tiebreak
        break;
      case 'weekly-challenges':
        // Higher is better: 0-7 challenges per week
        score = Math.floor(Math.random() * 8);
        secondaryScore = Math.floor(Math.random() * 100);
        break;
      case 'total-designs':
        // Higher is better: 1-100 designs
        score = Math.floor(Math.random() * 100) + 1;
        secondaryScore = Math.floor(Math.random() * 1000);
        break;
      case 'longest-streak':
        // Higher is better: 1-365 days
        score = Math.floor(Math.random() * 365) + 1;
        secondaryScore = Math.floor(Math.random() * 100);
        break;
      default:
        score = Math.floor(Math.random() * 100);
        secondaryScore = 0;
    }

    entries.push({
      rank: 0, // Will be calculated after sorting
      userId: user.id,
      userName: user.name,
      avatar: user.avatar,
      score,
      secondaryScore,
      change: ['up', 'down', 'same', 'new'][Math.floor(Math.random() * 4)] as 'up' | 'down' | 'same' | 'new',
      isCurrentUser: false,
    });
  });

  // Add current user if data provided
  if (currentUserData) {
    entries.push({
      rank: 0,
      userId: CURRENT_USER_ID,
      userName: 'You',
      avatar: '👤',
      score: currentUserData.score,
      secondaryScore: currentUserData.secondaryScore,
      change: 'same',
      isCurrentUser: true,
    });
  }

  // Sort based on category (higher or lower is better)
  const categoryConfig = LEADERBOARD_CATEGORIES[category];
  entries.sort((a, b) => {
    if (categoryConfig.higherIsBetter) {
      return b.score - a.score || (b.secondaryScore || 0) - (a.secondaryScore || 0);
    } else {
      return a.score - b.score || (b.secondaryScore || 0) - (a.secondaryScore || 0);
    }
  });

  // Assign ranks
  entries.forEach((entry, index) => {
    entry.rank = index + 1;
  });

  return entries;
}

/**
 * Get user's rank from leaderboard entries
 */
export function getUserRank(entries: LeaderboardEntry[], userId: string): number {
  const entry = entries.find((e) => e.userId === userId);
  return entry?.rank ?? 0;
}

/**
 * Format score for display
 */
export function formatScore(score: number, category: LeaderboardCategory): string {
  switch (category) {
    case 'budget-efficiency':
      return `$${score.toFixed(2)}`;
    default:
      return score.toString();
  }
}
