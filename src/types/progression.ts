// Existing types - keeping for compatibility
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

// === SCAFFOLDED CHALLENGES TYPES ===

/**
 * The four scaffolding stages based on research-backed progression:
 * Tutorial → Guided Practice → Fading Support → Independent Mastery
 */
export type ScaffoldingStage = 'tutorial' | 'guided' | 'fading' | 'independent';

/**
 * Categories of challenges for different learning objectives
 */
export type ChallengeCategory =
  | 'room-design'      // Focus on creating rooms with specific area requirements
  | 'budget-constraint' // Focus on staying within budget limits
  | 'multi-room'       // Focus on creating multiple connected rooms
  | 'efficiency';      // Focus on space efficiency optimization

/**
 * Types of objectives that can be verified in real-time
 */
export type ObjectiveType =
  | 'room-area'        // Total floor area must meet/exceed target
  | 'budget-limit'     // Total cost must not exceed target
  | 'room-count'       // Must create exactly N rooms
  | 'efficiency'       // Space efficiency (floor area / total area) must meet target
  | 'room-types';      // Must include specific room types

/**
 * Individual objective within a challenge
 */
export interface ChallengeObjective {
  id: string;
  type: ObjectiveType;
  description: string;        // Human-readable description shown to user
  targetValue: number;        // Target value to achieve
  currentValue?: number;      // Current progress (tracked during challenge)
  completed: boolean;         // Whether objective is completed
  roomTypes?: string[];       // For 'room-types' objectives
}

/**
 * Difficulty level affecting XP rewards
 */
export type ChallengeDifficulty = 'easy' | 'medium' | 'hard' | 'expert';

/**
 * A scaffolded challenge definition
 */
export interface ScaffoldedChallenge {
  id: string;
  title: string;
  description: string;
  stage: ScaffoldingStage;
  category: ChallengeCategory;
  difficulty: ChallengeDifficulty;

  // Objectives to complete
  objectives: ChallengeObjective[];

  // Scaffolding support
  hintsAvailable: number;     // Number of hints allowed for this challenge
  hasTemplate: boolean;       // Whether a starter template is provided
  hasGuide: boolean;          // Whether step-by-step guidance is shown

  // Rewards
  xpReward: number;
  currencyReward: number;

  // Completion tracking
  startedAt?: number;
  completedAt?: number;
  hintsUsed: number;
  bestProficiency?: number;   // Best score achieved (0-100)

  // State flags
  isLocked: boolean;          // Whether challenge is locked
  isInProgress: boolean;      // Whether challenge is currently active
  isCompleted: boolean;       // Whether challenge has been completed
}

/**
 * Progress tracking across all scaffolding stages
 */
export interface ScaffoldingProgress {
  currentStage: ScaffoldingStage;
  overallProficiency: number;  // 0-100 average across all challenges

  // Challenges completed per stage
  challengesCompleted: {
    tutorial: number;
    guided: number;
    fading: number;
    independent: number;
  };

  // Stage unlock status
  stageUnlocked: {
    guided: boolean;
    fading: boolean;
    independent: boolean;
  };

  // Total challenges started vs completed (for proficiency calculation)
  totalStarted: number;
  totalCompleted: number;

  // Performance metrics for proficiency calculation
  totalHintsUsed: number;
  totalTimeSpent: number;     // Total milliseconds across all challenges
  totalBudgetRemaining: number; // Sum of remaining budget percentages
}

/**
 * Proficiency metrics for a single challenge attempt
 */
export interface ChallengeMetrics {
  completionRate: number;     // Objectives completed / total objectives
  hintUsageRatio: number;     // Hints used / hints available
  timeEfficiency: number;     // Compared to average (0-1)
  budgetEfficiency: number;   // Remaining budget percentage (0-1)
  calculatedProficiency: number; // Final 0-100 score
}

/**
 * State for active challenge session
 */
export interface ActiveChallengeSession {
  challengeId: string;
  startTime: number;
  initialBudget: number;
  currentObjectives: ChallengeObjective[];
  hintsUsed: number;
  paused: boolean;
}

/**
 * Room data for verification
 */
export interface RoomData {
  id: string;
  type: string;
  area: number;
  perimeter: number;
}

/**
 * Grid state for verification
 */
export interface GridState {
  cells: string[];
  width: number;
  height: number;
  rooms: RoomData[];
}

/**
 * Verification result for an objective
 */
export interface ObjectiveVerification {
  objectiveId: string;
  completed: boolean;
  currentValue: number;
  message?: string;
}
