import type { UnlockRequirementType } from '../stores/unlockStore';

export interface UnlockRequirement {
  type: UnlockRequirementType;
  value: number;
  description: string;
}

export interface UnlockableItem {
  id: string;
  type: 'furniture' | 'category' | 'material' | 'badge';
  name: string;
  description: string;
  icon: string;
  requirement: UnlockRequirement;
  furnitureIds?: string[]; // IDs of furniture items unlocked by this unlock
}

/**
 * All unlockable items in the game
 * Organized by unlock level for easy reference
 */
export const UNLOCKABLES: UnlockableItem[] = [
  // Level 2 Unlocks
  {
    id: 'furniture-level-2',
    type: 'furniture',
    name: 'Comfort Living',
    description: 'Double beds and additional storage',
    icon: '🛏️',
    requirement: {
      type: 'level',
      value: 2,
      description: 'Reach Level 2',
    },
    furnitureIds: ['bed-double', 'sofa-2', 'stool', 'nightstand', 'closet-short', 'bookcase', 'fridge'],
  },
  // Level 3 Unlocks
  {
    id: 'furniture-level-3',
    type: 'furniture',
    name: 'Modern Office',
    description: 'Desks, armchairs, and expanded storage',
    icon: '🪑',
    requirement: {
      type: 'level',
      value: 3,
      description: 'Reach Level 3',
    },
    furnitureIds: ['desk', 'office-chair', 'sofa-chair', 'closet', 'shower'],
  },
  // Level 4 Unlocks
  {
    id: 'furniture-level-4',
    type: 'furniture',
    name: 'Luxury Living',
    description: 'L-shaped sofas and premium bookcases',
    icon: '✨',
    requirement: {
      type: 'level',
      value: 4,
      description: 'Reach Level 4',
    },
    furnitureIds: ['sofa-3', 'bookcase-books', 'door-2'],
  },
  // Level 5 Unlocks
  {
    id: 'furniture-level-5',
    type: 'furniture',
    name: 'Premium Details',
    description: 'Panel doors and luxury fixtures',
    icon: '🚪',
    requirement: {
      type: 'level',
      value: 5,
      description: 'Reach Level 5',
    },
    furnitureIds: ['door-3'],
  },
  // Streak-based unlocks
  {
    id: 'streak-furniture-bonus',
    type: 'furniture',
    name: 'Dedication Bonus',
    description: 'Bonus furniture for consistent play',
    icon: '🔥',
    requirement: {
      type: 'streak',
      value: 7,
      description: '7 Day Streak',
    },
  },
  // Total designs unlocks
  {
    id: 'designs-bonus-1',
    type: 'furniture',
    name: 'Veteran Designer',
    description: 'Unlock bonus items after creating designs',
    icon: '🏆',
    requirement: {
      type: 'total-designs',
      value: 10,
      description: 'Complete 10 Designs',
    },
  },
  {
    id: 'designs-bonus-2',
    type: 'furniture',
    name: 'Master Architect',
    description: 'Exclusive items for dedicated designers',
    icon: '👑',
    requirement: {
      type: 'total-designs',
      value: 25,
      description: 'Complete 25 Designs',
    },
  },
];

/**
 * Get unlockables by type
 */
export function getUnlockablesByType(type: UnlockableItem['type']): UnlockableItem[] {
  return UNLOCKABLES.filter(u => u.type === type);
}

/**
 * Get unlockable by ID
 */
export function getUnlockableById(id: string): UnlockableItem | undefined {
  return UNLOCKABLES.find(u => u.id === id);
}

/**
 * Get unlockables for a specific level
 */
export function getUnlockablesForLevel(level: number): UnlockableItem[] {
  return UNLOCKABLES.filter(u =>
    u.requirement.type === 'level' && u.requirement.value === level
  );
}

/**
 * Get next unlockable for a given level
 */
export function getNextUnlockable(currentLevel: number): UnlockableItem | null {
  const levelBasedUnlocks = UNLOCKABLES.filter(u => u.requirement.type === 'level');
  const nextUnlock = levelBasedUnlocks.find(u => u.requirement.value > currentLevel);
  return nextUnlock || null;
}

/**
 * Get all unlockables up to a certain level
 */
export function getUnlockablesUpToLevel(level: number): UnlockableItem[] {
  return UNLOCKABLES.filter(u => {
    if (u.requirement.type === 'level') {
      return u.requirement.value <= level;
    }
    return false;
  });
}

/**
 * Get progress toward an unlockable
 */
export function getUnlockProgress(unlockable: UnlockableItem, currentLevel: number, currentStreak: number, totalDesigns: number): {
  current: number;
  required: number;
  percentage: number;
  isUnlocked: boolean;
} {
  let current = 0;
  let required = unlockable.requirement.value;

  switch (unlockable.requirement.type) {
    case 'level':
      current = currentLevel;
      break;
    case 'streak':
      current = currentStreak;
      break;
    case 'total-designs':
      current = totalDesigns;
      break;
    case 'achievement':
      // Achievement-based - would need achievement state
      current = 0;
      required = 1;
      break;
  }

  const percentage = required > 0 ? (current / required) * 100 : 0;
  const isUnlocked = current >= required;

  return {
    current,
    required,
    percentage: Math.min(percentage, 100),
    isUnlocked,
  };
}

/**
 * Get furniture IDs that should be unlocked at a given level
 */
export function getFurnitureUnlockedAtLevel(level: number): string[] {
  const unlockableIds: string[] = [];

  UNLOCKABLES.forEach(unlockable => {
    if (unlockable.requirement.type === 'level' && unlockable.requirement.value <= level) {
      if (unlockable.furnitureIds) {
        unlockableIds.push(...unlockable.furnitureIds);
      }
    }
  });

  return unlockableIds;
}
