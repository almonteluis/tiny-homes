import { useMemo } from 'react';
import { useDesignStore } from '../stores/designStore';
import { useBudgetStore } from '../stores/budgetStore';
import { useMaterialStore } from '../stores/materialStore';
import { FLOORING_RATE, WALL_RATE, FURNITURE_PRICES } from '../constants/materials';
import { getMaterialMultiplier } from '../constants/materialQuality';
import type { BudgetBreakdown } from '../types';

/**
 * Calculate floor area and wall perimeter directly from cells Map.
 * This ensures budget updates in real-time when individual cells are added/removed.
 */
function calculateAreaAndPerimeterFromCells(
  cells: Map<string, { type: string; roomId?: string; color?: string }>,
  _gridWidth: number,
  _gridHeight: number
): { floorArea: number; wallPerimeter: number } {
  let floorArea = 0;
  let wallPerimeter = 0;
  const floorCells: string[] = [];
  const wallCells: string[] = [];

  // First pass: collect floor and wall cells
  cells.forEach((cellData, key) => {
    if (cellData.type === 'floor' || cellData.type === 'door' || cellData.type === 'window') {
      floorCells.push(key);
    } else if (cellData.type === 'wall') {
      wallCells.push(key);
    }
  });

  // Floor area = number of floor cells (each cell = 1 sq unit)
  floorArea = floorCells.length;

  // Wall perimeter = number of wall cells (each wall cell = 1 linear unit)
  // Each wall cell contributes to the perimeter
  wallPerimeter = wallCells.length;

  return { floorArea, wallPerimeter };
}

export function useBudgetCalculation(): BudgetBreakdown {
  const cells = useDesignStore((state) => state.cells);
  const gridWidth = useDesignStore((state) => state.gridWidth);
  const gridHeight = useDesignStore((state) => state.gridHeight);
  const furniture = useDesignStore((state) => state.furniture);
  const budgetCap = useBudgetStore((state) => state.budgetCap);
  const flooringQuality = useMaterialStore((state) => state.flooringQuality);
  const wallQuality = useMaterialStore((state) => state.wallQuality);

  return useMemo(() => {
    // Calculate area and perimeter directly from cells
    // This updates in real-time when walls/floors are added or removed
    const { floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(
      cells,
      gridWidth,
      gridHeight
    );

    // Calculate furniture cost
    const furnitureCost = furniture.reduce(
      (sum, item) => sum + FURNITURE_PRICES[item.type],
      0
    );

    // Get material quality multipliers
    const flooringMultiplier = getMaterialMultiplier(flooringQuality);
    const wallMultiplier = getMaterialMultiplier(wallQuality);

    // Calculate costs with material quality multipliers
    // Formula: base_cost × quality_multiplier (1.0x, 1.5x, or 2.5x)
    const flooringCost = floorArea * FLOORING_RATE * flooringMultiplier;
    const wallCost = wallPerimeter * WALL_RATE * wallMultiplier;
    const totalCost = flooringCost + wallCost + furnitureCost;

    // Check budget status
    const isOverBudget = budgetCap !== null && totalCost > budgetCap;
    const remainingBudget = budgetCap !== null ? budgetCap - totalCost : null;

    return {
      flooringCost,
      wallCost,
      furnitureCost,
      totalCost,
      budgetCap,
      isOverBudget,
      remainingBudget,
    };
  }, [cells, gridWidth, gridHeight, furniture, budgetCap, flooringQuality, wallQuality]);
}
