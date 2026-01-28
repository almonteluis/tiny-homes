export type Difficulty = 'Apprentice' | 'Journeyman' | 'Architect' | 'Master' | 'Grandmaster';

export interface LevelConstraint {
  maxBudget: number;         // e.g., $500
  minArea?: number;          // Minimum square footage (in lego studs)
  maxPerimeter?: number;     // Maximum perimeter allowance
  requiredRooms?: string[];  // e.g., ["Bedroom", "Kitchen"]
}

export interface MasteryLevel {
  id: string;
  title: Difficulty;
  constraints: LevelConstraint;
  unlockRequirement: {
    xpNeeded: number;
    badgesRequired: number;
  };
  rewards: {
    newBrickSets: string[]; // Unlocks specific furniture/lego sets
    themeColor: string;     // UI accent color for this rank
  };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // URL or icon component name
  trigger: {
    type: 'EVENT_COUNT' | 'BUDGET_REMAINING' | 'UNIQUE_LAYOUTS';
    threshold: number;
    comparison?: 'LESS_THAN' | 'GREATER_THAN';
  };
  xpValue: number;
  unlocked?: boolean;
  unlockedAt?: number;
  progress?: number;
}
