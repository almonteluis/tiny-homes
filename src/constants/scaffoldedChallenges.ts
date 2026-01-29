import { ScaffoldedChallenge, ScaffoldingStage } from '../types/progression';

/**
 * Scaffolding stage configuration
 * Defines hints, guides, and templates available per stage
 */
export const STAGE_CONFIG: Record<
  ScaffoldingStage,
  { hintsAvailable: number; hasTemplate: boolean; hasGuide: boolean; color: string }
> = {
  tutorial: { hintsAvailable: 99, hasTemplate: true, hasGuide: true, color: '#10B981' },
  guided: { hintsAvailable: 5, hasTemplate: true, hasGuide: true, color: '#3B82F6' },
  fading: { hintsAvailable: 2, hasTemplate: false, hasGuide: true, color: '#F59E0B' },
  independent: { hintsAvailable: 0, hasTemplate: false, hasGuide: false, color: '#8B5CF6' },
};

/**
 * All scaffolded challenges in the game
 * Progression: Tutorial → Guided → Fading → Independent
 */
export const SCAFFOLDED_CHALLENGES: ScaffoldedChallenge[] = [
  // ============================================================================
  // GUIDED STAGE - Full support with hints, templates, and guides
  // ============================================================================
  {
    id: 'guided_cozy_bedroom',
    title: 'Cozy Bedroom',
    description:
      'Create a comfortable bedroom with at least 100 square feet of floor space. Stay within your budget while designing a cozy space.',
    stage: 'guided',
    category: 'room-design',
    difficulty: 'easy',
    objectives: [
      {
        id: 'obj_bedroom_area',
        type: 'room-area',
        description: 'Create at least 100 sq ft of floor space',
        targetValue: 100,
        completed: false,
      },
      {
        id: 'obj_bedroom_budget',
        type: 'budget-limit',
        description: 'Stay under $300 budget',
        targetValue: 300,
        completed: false,
      },
    ],
    hintsAvailable: 5,
    hasTemplate: true,
    hasGuide: true,
    xpReward: 30,
    currencyReward: 10,
    hintsUsed: 0,
    isLocked: false,
    isInProgress: false,
    isCompleted: false,
  },
  {
    id: 'guided_budget_beginner',
    title: 'Budget Beginner',
    description: 'Practice managing your budget while creating a simple room. Can you complete the design without overspending?',
    stage: 'guided',
    category: 'budget-constraint',
    difficulty: 'easy',
    objectives: [
      {
        id: 'obj_budget_area',
        type: 'room-area',
        description: 'Create at least 80 sq ft of floor space',
        targetValue: 80,
        completed: false,
      },
      {
        id: 'obj_budget_limit',
        type: 'budget-limit',
        description: 'Stay under $250 budget',
        targetValue: 250,
        completed: false,
      },
    ],
    hintsAvailable: 5,
    hasTemplate: true,
    hasGuide: true,
    xpReward: 30,
    currencyReward: 10,
    hintsUsed: 0,
    isLocked: false,
    isInProgress: false,
    isCompleted: false,
  },

  // ============================================================================
  // FADING STAGE - Reduced support, fewer hints
  // ============================================================================
  {
    id: 'fading_two_room',
    title: 'Two-Room Layout',
    description: 'Design a functional layout with both a bedroom and a kitchen. Each room should be at least 60 sq ft.',
    stage: 'fading',
    category: 'multi-room',
    difficulty: 'medium',
    objectives: [
      {
        id: 'obj_two_room_count',
        type: 'room-count',
        description: 'Create exactly 2 rooms',
        targetValue: 2,
        completed: false,
      },
      {
        id: 'obj_two_room_types',
        type: 'room-types',
        description: 'Include a Bedroom and Kitchen',
        targetValue: 2,
        roomTypes: ['Bedroom', 'Kitchen'],
        completed: false,
      },
      {
        id: 'obj_two_room_area',
        type: 'room-area',
        description: 'Total floor area at least 120 sq ft',
        targetValue: 120,
        completed: false,
      },
    ],
    hintsAvailable: 2,
    hasTemplate: false,
    hasGuide: true,
    xpReward: 60,
    currencyReward: 20,
    hintsUsed: 0,
    isLocked: true,
    isInProgress: false,
    isCompleted: false,
  },
  {
    id: 'fading_space_saver',
    title: 'Space Saver',
    description: 'Design efficiently! Achieve at least 80% space efficiency (floor area vs total area used).',
    stage: 'fading',
    category: 'efficiency',
    difficulty: 'medium',
    objectives: [
      {
        id: 'obj_space_area',
        type: 'room-area',
        description: 'Create at least 150 sq ft of floor space',
        targetValue: 150,
        completed: false,
      },
      {
        id: 'obj_space_efficiency',
        type: 'efficiency',
        description: 'Achieve 80% space efficiency',
        targetValue: 80,
        completed: false,
      },
      {
        id: 'obj_space_budget',
        type: 'budget-limit',
        description: 'Stay under $500 budget',
        targetValue: 500,
        completed: false,
      },
    ],
    hintsAvailable: 2,
    hasTemplate: false,
    hasGuide: true,
    xpReward: 60,
    currencyReward: 20,
    hintsUsed: 0,
    isLocked: true,
    isInProgress: false,
    isCompleted: false,
  },

  // ============================================================================
  // INDEPENDENT STAGE - No support, mastery demonstration
  // ============================================================================
  {
    id: 'independent_tiny_home',
    title: 'Tiny Home Master',
    description:
      'Design a complete tiny home with 3 rooms (bedroom, kitchen, and living area) within a $1000 budget. No hints available!',
    stage: 'independent',
    category: 'multi-room',
    difficulty: 'hard',
    objectives: [
      {
        id: 'obj_tiny_room_count',
        type: 'room-count',
        description: 'Create exactly 3 rooms',
        targetValue: 3,
        completed: false,
      },
      {
        id: 'obj_tiny_room_types',
        type: 'room-types',
        description: 'Include Bedroom, Kitchen, and Living Room',
        targetValue: 3,
        roomTypes: ['Bedroom', 'Kitchen', 'Living Room'],
        completed: false,
      },
      {
        id: 'obj_tiny_area',
        type: 'room-area',
        description: 'Total floor area at least 200 sq ft',
        targetValue: 200,
        completed: false,
      },
      {
        id: 'obj_tiny_budget',
        type: 'budget-limit',
        description: 'Stay under $1000 budget',
        targetValue: 1000,
        completed: false,
      },
    ],
    hintsAvailable: 0,
    hasTemplate: false,
    hasGuide: false,
    xpReward: 90,
    currencyReward: 35,
    hintsUsed: 0,
    isLocked: true,
    isInProgress: false,
    isCompleted: false,
  },
  {
    id: 'independent_efficiency_expert',
    title: 'Efficiency Expert',
    description:
      'Create the most efficient design possible. Achieve 90% space efficiency while meeting all requirements. No guides, no hints!',
    stage: 'independent',
    category: 'efficiency',
    difficulty: 'expert',
    objectives: [
      {
        id: 'obj_eff_area',
        type: 'room-area',
        description: 'Create at least 250 sq ft of floor space',
        targetValue: 250,
        completed: false,
      },
      {
        id: 'obj_eff_efficiency',
        type: 'efficiency',
        description: 'Achieve 90% space efficiency',
        targetValue: 90,
        completed: false,
      },
      {
        id: 'obj_eff_room_count',
        type: 'room-count',
        description: 'Create at least 2 rooms',
        targetValue: 2,
        completed: false,
      },
      {
        id: 'obj_eff_budget',
        type: 'budget-limit',
        description: 'Stay under $800 budget',
        targetValue: 800,
        completed: false,
      },
    ],
    hintsAvailable: 0,
    hasTemplate: false,
    hasGuide: false,
    xpReward: 120,
    currencyReward: 50,
    hintsUsed: 0,
    isLocked: true,
    isInProgress: false,
    isCompleted: false,
  },
];

/**
 * Get hints for a specific challenge and objective
 */
export const getChallengeHints = (challengeId: string, objectiveId?: string): string[] => {
  const hints: Record<string, string[]> = {
    guided_cozy_bedroom: [
      'Start by placing floor tiles in a rectangular shape for your bedroom.',
      'A 10x10 room gives you exactly 100 sq ft of space.',
      'Flooring costs $2 per sq ft, so 100 sq ft = $200 just for flooring.',
      'Walls cost $5 per linear ft. A 10x10 room has 40 ft of walls = $200.',
      'Keep your furniture choices simple to stay under budget!',
    ],
    guided_budget_beginner: [
      'Plan your room size before building to avoid overspending.',
      'Smaller rooms cost less for both flooring and walls.',
      'A 8x10 room gives you 80 sq ft at the lowest cost.',
      'Flooring: 80 sq ft × $2 = $160',
      'Walls: 36 linear ft × $5 = $180. Total: $340 - too high! Try even smaller.',
    ],
    fading_two_room: [
      'Consider placing rooms side-by-side to share a wall.',
      'Each room needs at least 60 sq ft, so plan for 120+ total.',
      'A shared wall reduces your wall costs significantly!',
      'Try a 6x10 bedroom (60 sq ft) and an 8x8 kitchen (64 sq ft).',
    ],
    fading_space_saver: [
      'Efficiency = floor area ÷ total area. Minimize wasted space!',
      'Compact rectangles (squares) have the best efficiency.',
      'A 10x15 square has 150 sq ft with minimal perimeter.',
      'Avoid irregular shapes - they increase perimeter without adding floor space.',
    ],
    independent_tiny_home: [
      'No hints available in Independent stage!',
      'You\'re on your own - trust your training!',
    ],
    independent_efficiency_expert: [
      'No hints available - demonstrate your mastery!',
      'True efficiency comes from practice, not guidance.',
    ],
  };

  const challengeHints = hints[challengeId] || [];
  if (objectiveId) {
    // Could return objective-specific hints here
    return challengeHints;
  }
  return challengeHints;
};

/**
 * Stage descriptions for UI display
 */
export const STAGE_DESCRIPTIONS: Record<ScaffoldingStage, { title: string; description: string }> = {
  tutorial: {
    title: 'Tutorial',
    description: 'Learn the basics with unlimited guidance.',
  },
  guided: {
    title: 'Guided Practice',
    description: 'Build confidence with hints and templates available.',
  },
  fading: {
    title: 'Fading Support',
    description: 'Test your skills with reduced guidance.',
  },
  independent: {
    title: 'Independent Mastery',
    description: 'Demonstrate your expertise without assistance.',
  },
};
