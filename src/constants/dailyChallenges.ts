import { DailyChallenge, ChallengeType } from '../stores/streakStore';

export interface ChallengeTemplate {
  type: ChallengeType;
  title: string;
  description: string;
  constraint?: string;
  bonusXP: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export const CHALLENGE_TEMPLATES: ChallengeTemplate[] = [
  // Budget challenges
  {
    type: 'budget-cap',
    title: 'Budget Hawk',
    description: 'Complete a design under 50% of the budget cap',
    bonusXP: 50,
    difficulty: 'hard',
  },
  {
    type: 'budget-cap',
    title: 'Eco Warrior',
    description: 'Complete with under $300 total cost',
    bonusXP: 50,
    difficulty: 'hard',
  },
  {
    type: 'budget-cap',
    title: 'Value Designer',
    description: 'Complete a design under 75% of the budget cap',
    bonusXP: 30,
    difficulty: 'medium',
  },

  // Constraint challenges
  {
    type: 'constraint',
    title: 'Cozy Living',
    description: 'Design a functional layout under 150 sq ft',
    bonusXP: 40,
    difficulty: 'medium',
  },
  {
    type: 'constraint',
    title: 'Multi-Room Master',
    description: 'Create at least 3 rooms in your design',
    bonusXP: 35,
    difficulty: 'easy',
  },
  {
    type: 'constraint',
    title: 'Space Optimizer',
    description: 'Achieve 90%+ floor coverage',
    bonusXP: 45,
    difficulty: 'hard',
  },
  {
    type: 'constraint',
    title: 'Minimalist',
    description: 'Use only 3 or fewer furniture items',
    bonusXP: 35,
    difficulty: 'medium',
  },
  {
    type: 'constraint',
    title: 'Furnished Comfort',
    description: 'Use at least 8 furniture items',
    bonusXP: 30,
    difficulty: 'easy',
  },
  {
    type: 'constraint',
    title: 'Perfect Rectangle',
    description: 'Create a room that is a perfect square',
    bonusXP: 25,
    difficulty: 'easy',
  },

  // Speed challenges
  {
    type: 'speed',
    title: 'Quick Architect',
    description: 'Complete any design challenge',
    bonusXP: 30,
    difficulty: 'easy',
  },
  {
    type: 'speed',
    title: 'Rapid Designer',
    description: 'Create a 2-room layout',
    bonusXP: 35,
    difficulty: 'medium',
  },

  // Theme challenges
  {
    type: 'theme',
    title: 'Studio Apartment',
    description: 'Design a single-room living space',
    bonusXP: 30,
    difficulty: 'easy',
  },
  {
    type: 'theme',
    title: 'Family Home',
    description: 'Create 2+ bedrooms with a living area',
    bonusXP: 40,
    difficulty: 'medium',
  },
  {
    type: 'theme',
    title: 'Open Concept',
    description: 'Create one large room with designated zones',
    bonusXP: 35,
    difficulty: 'medium',
  },
  {
    type: 'theme',
    title: 'Tiny House',
    description: 'Complete design under 200 sq ft total',
    bonusXP: 45,
    difficulty: 'hard',
  },
];

// Weekly challenge schedules for variety
export const WEEKLY_SCHEDULES = [
  // Week 1: Budget focus
  ['budget-cap', 'constraint', 'budget-cap', 'speed', 'constraint', 'theme', 'budget-cap'],
  // Week 2: Constraint focus
  ['constraint', 'constraint', 'speed', 'constraint', 'theme', 'constraint', 'speed'],
  // Week 3: Mixed
  ['theme', 'budget-cap', 'constraint', 'speed', 'constraint', 'budget-cap', 'theme'],
  // Week 4: Challenge week
  ['budget-cap', 'constraint', 'budget-cap', 'constraint', 'theme', 'constraint', 'budget-cap'],
];

/**
 * Generate a deterministic daily challenge based on date
 */
export function generateDailyChallenge(date: Date): DailyChallenge {
  const dateStr = date.toISOString().split('T')[0];
  const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
  const weekNumber = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / (7 * 24 * 60 * 60 * 1000));
  const scheduleIndex = weekNumber % WEEKLY_SCHEDULES.length;
  const challengeType = WEEKLY_SCHEDULES[scheduleIndex][dayOfWeek] as ChallengeType;

  // Filter templates by type
  const typeTemplates = CHALLENGE_TEMPLATES.filter((t) => t.type === challengeType);

  // Use date hash for selection
  const hash = dateStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const templateIndex = hash % typeTemplates.length;
  const template = typeTemplates[templateIndex];

  return {
    id: `daily-${dateStr}`,
    date: dateStr,
    type: template.type,
    title: template.title,
    description: template.description,
    constraint: template.constraint,
    bonusXP: template.bonusXP,
    completed: false,
  };
}

/**
 * Get challenge type display info
 */
export function getChallengeTypeInfo(type: ChallengeType) {
  const info = {
    'budget-cap': {
      name: 'Budget Challenge',
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-500/10',
      textColor: 'text-amber-600',
      icon: '💰',
    },
    'constraint': {
      name: 'Design Challenge',
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-600',
      icon: '📐',
    },
    'speed': {
      name: 'Speed Challenge',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-600',
      icon: '⚡',
    },
    'theme': {
      name: 'Theme Challenge',
      color: 'from-purple-500 to-violet-600',
      bgColor: 'bg-purple-500/10',
      textColor: 'text-purple-600',
      icon: '🎨',
    },
  };
  return info[type];
}

/**
 * Get difficulty display info
 */
export function getDifficultyInfo(difficulty: string) {
  const info = {
    easy: { name: 'Easy', color: 'text-green-600', bgColor: 'bg-green-100' },
    medium: { name: 'Medium', color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    hard: { name: 'Hard', color: 'text-red-600', bgColor: 'bg-red-100' },
  };
  return info[difficulty as keyof typeof info] || info.easy;
}
