export interface LevelDefinition {
  level: number;
  title: string;
  xpRequired: number;
  badgeIcon: string;
  color: string;
}

export const LEVEL_DEFINITIONS: LevelDefinition[] = [
  {
    level: 1,
    title: 'Apprentice',
    xpRequired: 0,
    badgeIcon: '🏗️',
    color: '#6B7B6B',
  },
  {
    level: 2,
    title: 'Junior Designer',
    xpRequired: 100,
    badgeIcon: '📐',
    color: '#7B8B7B',
  },
  {
    level: 3,
    title: 'Designer',
    xpRequired: 300,
    badgeIcon: '🏠',
    color: '#4A7C59',
  },
  {
    level: 4,
    title: 'Senior Designer',
    xpRequired: 600,
    badgeIcon: '🏛️',
    color: '#2D5A3D',
  },
  {
    level: 5,
    title: 'Master Builder',
    xpRequired: 1000,
    badgeIcon: '🏰',
    color: '#C67B4E',
  },
  {
    level: 6,
    title: 'Architect',
    xpRequired: 1500,
    badgeIcon: '📜',
    color: '#8B5A2B',
  },
  {
    level: 7,
    title: 'Grandmaster',
    xpRequired: 2500,
    badgeIcon: '👑',
    color: '#D4AF37',
  },
];

export interface UnlockableReward {
  type: 'furniture' | 'material' | 'house-type' | 'color-theme' | 'badge';
  name: string;
  description: string;
  icon: string;
}

export const LEVEL_REWARDS: Record<number, UnlockableReward[]> = {
  2: [
    {
      type: 'material',
      name: 'Premium Materials',
      description: 'Unlock premium flooring and wall materials',
      icon: '✨',
    },
  ],
  3: [
    {
      type: 'furniture',
      name: 'Modern Furniture',
      description: 'Unlock modern sofa and desk items',
      icon: '🛋️',
    },
  ],
  4: [
    {
      type: 'material',
      name: 'Industrial Materials',
      description: 'Unlock industrial-style materials',
      icon: '🏭',
    },
  ],
  5: [
    {
      type: 'furniture',
      name: 'Luxury Furniture',
      description: 'Unlock luxury furniture collection',
      icon: '👑',
    },
    {
      type: 'badge',
      name: 'Master Builder Badge',
      description: 'Exclusive badge for your profile',
      icon: '🏅',
    },
  ],
  6: [
    {
      type: 'color-theme',
      name: 'Custom Colors',
      description: 'Unlock custom color picker',
      icon: '🎨',
    },
  ],
  7: [
    {
      type: 'house-type',
      name: 'A-Frame House',
      description: 'Unlock the iconic A-Frame house type',
      icon: '🏔️',
    },
    {
      type: 'badge',
      name: 'Grandmaster Crown',
      description: 'The ultimate achievement badge',
      icon: '👑',
    },
  ],
};

/**
 * Get rewards for a specific level
 */
export function getLevelRewards(level: number): UnlockableReward[] {
  return LEVEL_REWARDS[level] || [];
}

/**
 * Get all rewards up to a specific level
 */
export function getRewardsUpToLevel(level: number): UnlockableReward[] {
  const rewards: UnlockableReward[] = [];
  for (let i = 2; i <= level; i++) {
    rewards.push(...(LEVEL_REWARDS[i] || []));
  }
  return rewards;
}

/**
 * Get the next level reward preview
 */
export function getNextLevelReward(currentLevel: number): UnlockableReward | null {
  const nextLevel = currentLevel + 1;
  if (nextLevel > 7) return null;
  const rewards = getLevelRewards(nextLevel);
  return rewards[0] || null;
}
