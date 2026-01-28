import type { Room, FurnitureItem, HouseType } from '../types';

export type HintCategory = 'placement' | 'budget' | 'efficiency' | 'challenge' | 'general';

export interface Hint {
  id: string;
  category: HintCategory;
  title: string;
  content: string;
  icon: string;
  priority: 'high' | 'medium' | 'low';
}

export interface HintContext {
  hasRooms: boolean;
  roomCount: number;
  totalArea: number;
  furnitureCount: number;
  hasFurniture: boolean;
  houseType: HouseType;
  isOverBudget: boolean;
  budgetCap: number | null;
  remainingBudget: number | null;
  budgetUsagePercentage: number;
  hasEmptyRooms: boolean;
  largestRoomArea: number;
  smallestRoomArea: number;
  avgRoomArea: number;
  floorCoverage: number;
}

// Hint templates by category
const PLACEMENT_HINTS: Omit<Hint, 'id'>[] = [
  {
    category: 'placement',
    title: 'Room Flow',
    content: 'Place furniture near walls to maximize open space. Consider the natural walking path between areas.',
    icon: '🚶',
    priority: 'medium',
  },
  {
    category: 'placement',
    title: 'Zone Planning',
    content: 'Group similar furniture together to create functional zones - like a sleeping corner or dining area.',
    icon: '📐',
    priority: 'medium',
  },
  {
    category: 'placement',
    title: 'Entry Access',
    content: 'Keep the area near your door clear for easy entry and exit. A 3x3 clear space works well.',
    icon: '🚪',
    priority: 'high',
  },
  {
    category: 'placement',
    title: 'Window Views',
    content: 'Place seating areas near windows to take advantage of natural light and views.',
    icon: '🪟',
    priority: 'low',
  },
  {
    category: 'placement',
    title: 'Multipurpose Spaces',
    content: 'Use furniture that serves multiple purposes, like a desk that can also be a dining table.',
    icon: '🔄',
    priority: 'medium',
  },
];

const BUDGET_HINTS: Omit<Hint, 'id'>[] = [
  {
    category: 'budget',
    title: 'Budget-Friendly Flooring',
    content: 'Larger rooms cost more in flooring. Consider combining smaller spaces to reduce perimeter and wall costs.',
    icon: '💰',
    priority: 'high',
  },
  {
    category: 'budget',
    title: 'Furniture Choices',
    content: 'Simple furniture like chairs and stools cost less. Mix budget and premium pieces strategically.',
    icon: '🪑',
    priority: 'medium',
  },
  {
    category: 'budget',
    title: 'Material Quality',
    content: 'Lower quality materials cost significantly less. Consider using standard quality for non-critical areas.',
    icon: '⬇️',
    priority: 'medium',
  },
  {
    category: 'budget',
    title: 'Efficient Layouts',
    content: 'Square-shaped rooms have the lowest perimeter-to-area ratio, saving on wall costs.',
    icon: '⬜',
    priority: 'high',
  },
  {
    category: 'budget',
    title: 'Reduce Wall Length',
    content: 'Open floorplans eliminate interior walls, which cost $5 per linear foot. Combine rooms to save!',
    icon: '🧱',
    priority: 'medium',
  },
];

const EFFICIENCY_HINTS: Omit<Hint, 'id'>[] = [
  {
    category: 'efficiency',
    title: 'Space Optimization',
    content: 'Aim for 80-90% floor coverage for an efficient layout. Empty spaces are wasted potential!',
    icon: '📊',
    priority: 'medium',
  },
  {
    category: 'efficiency',
    title: 'Compact Living',
    content: 'Tiny homes excel at multi-use spaces. A dining table by day becomes a desk by night.',
    icon: '🏠',
    priority: 'medium',
  },
  {
    category: 'efficiency',
    title: 'Vertical Storage',
    content: 'Use tall furniture like bookcases and closets to maximize storage without taking up floor space.',
    icon: '📚',
    priority: 'low',
  },
  {
    category: 'efficiency',
    title: 'Room Balance',
    content: 'Balance room sizes - a 40 sq ft bedroom pairs well with a 60 sq ft living area.',
    icon: '⚖️',
    priority: 'low',
  },
  {
    category: 'efficiency',
    title: 'Circulation Space',
    content: 'Leave at least 2-3 feet of walking space between furniture pieces for comfortable movement.',
    icon: '🚶',
    priority: 'high',
  },
];

const CHALLENGE_HINTS: Omit<Hint, 'id'>[] = [
  {
    category: 'challenge',
    title: 'Area Challenge',
    content: 'To solve area questions: count the grid squares within a room. Each square = 1 sq ft.',
    icon: '🧮',
    priority: 'high',
  },
  {
    category: 'challenge',
    title: 'Perimeter Challenge',
    content: 'Perimeter is the distance around a room. Count all exposed edges of your room walls.',
    icon: '📏',
    priority: 'high',
  },
  {
    category: 'challenge',
    title: 'Budget Challenge',
    content: 'Check your BudgetCard to see current costs. Stay under the cap to unlock challenges!',
    icon: '💵',
    priority: 'medium',
  },
  {
    category: 'challenge',
    title: 'Speed Challenge',
    content: 'Practice makes perfect. The more you design, the faster you\'ll recognize efficient layouts.',
    icon: '⚡',
    priority: 'low',
  },
];

const GENERAL_HINTS: Omit<Hint, 'id'>[] = [
  {
    category: 'general',
    title: 'Getting Started',
    content: 'Click and drag to draw walls. Use the fill tool to quickly create rooms, then add furniture!',
    icon: '🎨',
    priority: 'high',
  },
  {
    category: 'general',
    title: 'Keyboard Shortcuts',
    content: 'Press U to undo, R to redo, and Delete to remove selected items. Spacebar toggles selection mode.',
    icon: '⌨️',
    priority: 'medium',
  },
  {
    category: 'general',
    title: 'Design Tips',
    content: 'Start with essential areas (bedroom, bathroom) then add living space. Kitchens can be compact!',
    icon: '💡',
    priority: 'medium',
  },
  {
    category: 'general',
    title: 'Room Labeling',
    content: 'Use the label tool to mark rooms. This helps with organization and challenge questions.',
    icon: '🏷️',
    priority: 'low',
  },
  {
    category: 'general',
    title: 'Save Your Work',
    content: 'Use the Save/Load feature to save your favorite designs and try variations later.',
    icon: '💾',
    priority: 'low',
  },
];

// All hints organized by category
export const HINT_TEMPLATES: Record<HintCategory, Omit<Hint, 'id'>[]> = {
  placement: PLACEMENT_HINTS,
  budget: BUDGET_HINTS,
  efficiency: EFFICIENCY_HINTS,
  challenge: CHALLENGE_HINTS,
  general: GENERAL_HINTS,
};

/**
 * Generate context-aware hints based on current design state
 */
export function generateHints(context: HintContext): Hint[] {
  const hints: Hint[] = [];
  let hintIdCounter = 0;

  // Add hints based on context
  if (!context.hasRooms) {
    // New user - show getting started hints
    hints.push({
      id: `hint-${hintIdCounter++}`,
      ...GENERAL_HINTS[0],
    });
    return hints.slice(0, 3);
  }

  // Budget-related hints
  if (context.isOverBudget) {
    hints.push({
      id: `hint-${hintIdCounter++}`,
      category: 'budget',
      title: 'Over Budget!',
      content: `You're $${Math.abs(context.remainingBudget || 0).toFixed(0)} over budget. Try reducing room sizes or using less expensive furniture.`,
      icon: '🚨',
      priority: 'high',
    });
  } else if (context.budgetUsagePercentage > 85) {
    hints.push({
      id: `hint-${hintIdCounter++}`,
      ...BUDGET_HINTS[0], // Efficient layouts hint
    });
  }

  // Empty room hints
  if (context.hasEmptyRooms) {
    hints.push({
      id: `hint-${hintIdCounter++}`,
      category: 'placement',
      title: 'Empty Room',
      content: 'You have an empty room! Add furniture to make it functional and complete your design.',
      icon: '🏠',
      priority: 'high',
    });
  }

  // Low floor coverage
  if (context.floorCoverage < 50 && context.roomCount > 0) {
    hints.push({
      id: `hint-${hintIdCounter++}`,
      ...EFFICIENCY_HINTS[0], // Space optimization hint
    });
  }

  // No furniture hint
  if (context.hasRooms && !context.hasFurniture) {
    hints.push({
      id: `hint-${hintIdCounter++}`,
      category: 'general',
      title: 'Add Furniture',
      content: 'Your rooms need furniture! Open the furniture panel to add beds, tables, and more.',
      icon: '🪑',
      priority: 'high',
    });
  }

  // Small space optimization
  if (context.totalArea < 100 && context.hasRooms) {
    hints.push({
      id: `hint-${hintIdCounter++}`,
      ...EFFICIENCY_HINTS[1], // Compact living hint
    });
  }

  // Add placement hints if furniture exists
  if (context.hasFurniture && context.furnitureCount > 2) {
    hints.push({
      id: `hint-${hintIdCounter++}`,
      ...PLACEMENT_HINTS[Math.floor(Math.random() * PLACEMENT_HINTS.length)],
    });
  }

  // Add challenge hints
  hints.push({
    id: `hint-${hintIdCounter++}`,
    ...CHALLENGE_HINTS[Math.floor(Math.random() * CHALLENGE_HINTS.length)],
  });

  // Add general tips
  if (hints.length < 4) {
    hints.push({
      id: `hint-${hintIdCounter++}`,
      ...GENERAL_HINTS[Math.floor(Math.random() * GENERAL_HINTS.length)],
    });
  }

  // Sort by priority and return top hints
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  return hints
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
    .slice(0, 5);
}

/**
 * Get category display info
 */
export function getHintCategoryInfo(category: HintCategory) {
  const info = {
    placement: {
      name: 'Placement',
      color: 'text-blue-600',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      icon: '📍',
    },
    budget: {
      name: 'Budget',
      color: 'text-amber-600',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/20',
      icon: '💰',
    },
    efficiency: {
      name: 'Efficiency',
      color: 'text-green-600',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
      icon: '⚡',
    },
    challenge: {
      name: 'Challenge',
      color: 'text-purple-600',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      icon: '🎯',
    },
    general: {
      name: 'Tips',
      color: 'text-gray-600',
      bgColor: 'bg-gray-500/10',
      borderColor: 'border-gray-500/20',
      icon: '💡',
    },
  };
  return info[category];
}

/**
 * Calculate hint context from current design state
 */
export function calculateHintContext(
  rooms: Room[],
  furniture: FurnitureItem[],
  houseType: HouseType,
  budgetBreakdown: {
    totalCost: number;
    budgetCap: number | null;
    isOverBudget: boolean;
    remainingBudget: number | null;
  }
): HintContext {
  const totalArea = rooms.reduce((sum, room) => sum + room.area, 0);
  const furnitureCount = furniture.length;
  const hasRooms = rooms.length > 0;
  const hasFurniture = furnitureCount > 0;

  // Calculate floor coverage
  const houseTypeAreas: Record<HouseType, number> = {
    'shipping-container': 160,
    'cabin': 200,
    'school-bus': 245,
  };
  const maxArea = houseTypeAreas[houseType];
  const floorCoverage = maxArea > 0 ? (totalArea / maxArea) * 100 : 0;

  // Calculate room statistics
  const roomAreas = rooms.map((r) => r.area);
  const largestRoomArea = roomAreas.length > 0 ? Math.max(...roomAreas) : 0;
  const smallestRoomArea = roomAreas.length > 0 ? Math.min(...roomAreas) : 0;
  const avgRoomArea = roomAreas.length > 0 ? totalArea / rooms.length : 0;

  // Check for empty rooms (rooms with no furniture nearby)
  const hasEmptyRooms = rooms.length > 0 && furnitureCount === 0;

  // Budget calculations
  const budgetCap = budgetBreakdown.budgetCap;
  const remainingBudget = budgetBreakdown.remainingBudget;
  const isOverBudget = budgetBreakdown.isOverBudget;
  const budgetUsagePercentage =
    budgetCap !== null ? (budgetBreakdown.totalCost / budgetCap) * 100 : 0;

  return {
    hasRooms,
    roomCount: rooms.length,
    totalArea,
    furnitureCount,
    hasFurniture,
    houseType,
    isOverBudget,
    budgetCap,
    remainingBudget,
    budgetUsagePercentage,
    hasEmptyRooms,
    largestRoomArea,
    smallestRoomArea,
    avgRoomArea,
    floorCoverage,
  };
}
