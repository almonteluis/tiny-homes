/**
 * Mastery Topics Constants
 *
 * Math concept definitions with difficulty levels and example challenges
 * for the spaced repetition mastery system.
 */

export type MasteryStage = 'introduced' | 'practicing' | 'applying' | 'mastered';
export type MasteryConcept = 'area' | 'perimeter' | 'budget' | 'scale-ratio';

export interface MasteryExampleChallenge {
  stage: MasteryStage;
  description: string;
  questionPrompt: string;
  expectedSkills: string[];
}

export interface MasteryTopic {
  id: MasteryConcept;
  name: string;
  icon: string;
  description: string;
  color: string;
  difficulties: ('easy' | 'medium' | 'hard')[];
  examples: MasteryExampleChallenge[];
  xpBonus: number; // Bonus XP for mastering this concept
}

/**
 * Review intervals in days for each stage transition
 */
export const REVIEW_INTERVALS = {
  'introduced': 1,     // Review after 1 day to move to practicing
  'practicing': 3,     // Review after 3 days to move to applying
  'applying': 7,       // Review after 7 days to move to mastered
  'mastered': 14,      // Review every 14 days to maintain mastery
} as const;

/**
 * Accuracy threshold to advance to next stage
 */
export const MASTERY_ACCURACY_THRESHOLD = 0.8; // 80% correct to advance

/**
 * XP bonus multipliers for completing reviews on time
 */
export const REVIEW_BONUS_XP = {
  'introduced': 10,
  'practicing': 20,
  'applying': 35,
  'mastered': 50,
} as const;

/**
 * Mastery stage display information
 */
export function getMasteryStageInfo(stage: MasteryStage): {
  name: string;
  description: string;
  color: string;
  bgColor: string;
  textColor: string;
  icon: string;
} {
  const stageInfo = {
    'introduced': {
      name: 'Introduced',
      description: 'New concept - start practicing',
      color: 'from-blue-400 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      icon: '🌱',
    },
    'practicing': {
      name: 'Practicing',
      description: 'Keep going - almost there',
      color: 'from-amber-400 to-orange-500',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-700',
      icon: '📝',
    },
    'applying': {
      name: 'Applying',
      description: 'Great progress - nearly mastered',
      color: 'from-purple-400 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      icon: '🎯',
    },
    'mastered': {
      name: 'Mastered',
      description: 'Expert level - maintain with periodic reviews',
      color: 'from-emerald-400 to-green-600',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700',
      icon: '🏆',
    },
  };
  return stageInfo[stage];
}

/**
 * All mastery topics for the tiny house math curriculum
 */
export const MASTERY_TOPICS: MasteryTopic[] = [
  {
    id: 'area',
    name: 'Area Calculations',
    icon: '📐',
    description: 'Calculate the area of rectangular and composite room shapes',
    color: '#4A7C59',
    difficulties: ['easy', 'medium', 'hard'],
    xpBonus: 100,
    examples: [
      {
        stage: 'introduced',
        description: 'Calculate area of a single rectangle',
        questionPrompt: 'What is the area of a room that is {length} ft by {width} ft?',
        expectedSkills: ['Area = length × width', 'Basic multiplication'],
      },
      {
        stage: 'practicing',
        description: 'Calculate total area of multiple rectangular rooms',
        questionPrompt: 'Calculate the total floor area for rooms with these dimensions: {dimensions}',
        expectedSkills: ['Area = length × width', 'Adding multiple areas', 'Unit consistency'],
      },
      {
        stage: 'applying',
        description: 'Find missing dimension given total area',
        questionPrompt: 'A room has an area of {area} sq ft and is {length} ft long. How wide is it?',
        expectedSkills: ['Area = length × width', 'Division', 'Rearranging formulas'],
      },
      {
        stage: 'mastered',
        description: 'Optimize layout within area constraints',
        questionPrompt: 'Design a layout with exactly {area} sq ft that fits {requirements}',
        expectedSkills: ['Complex area optimization', 'Constraint satisfaction', 'Multi-step problem solving'],
      },
    ],
  },
  {
    id: 'perimeter',
    name: 'Perimeter & Walls',
    icon: '🧱',
    description: 'Calculate perimeter for wall material estimation',
    color: '#C67B4E',
    difficulties: ['easy', 'medium', 'hard'],
    xpBonus: 100,
    examples: [
      {
        stage: 'introduced',
        description: 'Calculate perimeter of a rectangle',
        questionPrompt: 'What is the perimeter of a room that is {length} ft by {width} ft?',
        expectedSkills: ['Perimeter = 2 × (length + width)', 'Basic arithmetic'],
      },
      {
        stage: 'practicing',
        description: 'Calculate wall length for multiple rooms',
        questionPrompt: 'Calculate total wall length needed for {roomCount} rooms with these dimensions: {dimensions}',
        expectedSkills: ['Perimeter calculation', 'Adding perimeters', 'Internal vs external walls'],
      },
      {
        stage: 'applying',
        description: 'Account for doors and windows',
        questionPrompt: 'A room has {perimeter} ft of walls. Subtract {doorCount} doors ({doorWidth} ft each) and {windowCount} windows. How much wall surface remains?',
        expectedSkills: ['Perimeter with deductions', 'Subtraction', 'Reading constraints'],
      },
      {
        stage: 'mastered',
        description: 'Optimize wall placement for budget',
        questionPrompt: 'Design a layout with maximum usable space while keeping wall length under {maxPerimeter} ft',
        expectedSkills: ['Advanced perimeter optimization', 'Budget constraints', 'Spatial reasoning'],
      },
    ],
  },
  {
    id: 'budget',
    name: 'Budget Management',
    icon: '💰',
    description: 'Manage material costs within budget constraints',
    color: '#B54A32',
    difficulties: ['easy', 'medium', 'hard'],
    xpBonus: 150,
    examples: [
      {
        stage: 'introduced',
        description: 'Calculate single material cost',
        questionPrompt: 'Flooring costs ${rate}/sq ft. How much for {area} sq ft?',
        expectedSkills: ['Unit rate calculation', 'Basic multiplication'],
      },
      {
        stage: 'practicing',
        description: 'Calculate total cost with multiple materials',
        questionPrompt: 'Calculate total cost: {flooringArea} sq ft flooring @ ${flooringRate}/sq ft, {wallLength} ft walls @ ${wallRate}/ft',
        expectedSkills: ['Multi-step calculation', 'Cost addition', 'Reading rates'],
      },
      {
        stage: 'applying',
        description: 'Find max items within budget',
        questionPrompt: 'With ${budget} remaining, how many {itemType} items can you add at ${price} each?',
        expectedSkills: ['Division with remainder', 'Budget planning', 'Rounding down'],
      },
      {
        stage: 'mastered',
        description: 'Optimize entire design within strict budget',
        questionPrompt: 'Create a functional design with at least {minRooms} rooms staying under ${budget}',
        expectedSkills: ['Complex budget optimization', 'Trade-off analysis', 'Multi-variable optimization'],
      },
    ],
  },
  {
    id: 'scale-ratio',
    name: 'Scale & Ratio',
    icon: '📏',
    description: 'Understand and apply scale ratios for floor plans',
    color: '#6B7B6B',
    difficulties: ['medium', 'hard'],
    xpBonus: 120,
    examples: [
      {
        stage: 'introduced',
        description: 'Convert scale to actual dimensions',
        questionPrompt: 'On a 1:10 scale, a room measures {scaledSize} units. What is its actual size?',
        expectedSkills: ['Scale ratio understanding', 'Multiplication'],
      },
      {
        stage: 'practicing',
        description: 'Calculate scaled dimensions from real measurements',
        questionPrompt: 'A real room is {realSize} ft. On a 1:{ratio} scale, what size should it be drawn?',
        expectedSkills: ['Scale calculation', 'Division', 'Unit conversion'],
      },
      {
        stage: 'applying',
        description: 'Compare two scaled layouts',
        questionPrompt: 'Layout A uses a 1:10 scale, Layout B uses 1:20. Which shows more detail for the same area?',
        expectedSkills: ['Scale comparison', 'Proportional reasoning', 'Critical thinking'],
      },
      {
        stage: 'mastered',
        description: 'Design with custom scale requirements',
        questionPrompt: 'Create a design that fits within {canvasSize} using a 1:{ratio} scale while maintaining {requirements}',
        expectedSkills: ['Advanced scale application', 'Spatial visualization', 'Precision measurement'],
      },
    ],
  },
];

/**
 * Get a mastery topic by ID
 */
export function getMasteryTopic(id: MasteryConcept): MasteryTopic | undefined {
  return MASTERY_TOPICS.find((topic) => topic.id === id);
}

/**
 * Get example challenges for a specific concept and stage
 */
export function getExamplesForStage(
  concept: MasteryConcept,
  stage: MasteryStage
): MasteryExampleChallenge[] {
  const topic = getMasteryTopic(concept);
  if (!topic) return [];
  return topic.examples.filter((ex) => ex.stage === stage);
}

/**
 * Get all concepts available at a specific stage
 */
export function getConceptsAtStage(stage: MasteryStage): MasteryConcept[] {
  return MASTERY_TOPICS.map((topic) => topic.id).filter((id) => {
    const topic = getMasteryTopic(id);
    return topic?.examples.some((ex) => ex.stage === stage);
  });
}

/**
 * Calculate stage progression percentage
 */
export function getStageProgress(stage: MasteryStage): number {
  const stages: MasteryStage[] = ['introduced', 'practicing', 'applying', 'mastered'];
  const index = stages.indexOf(stage);
  return ((index + 1) / stages.length) * 100;
}
