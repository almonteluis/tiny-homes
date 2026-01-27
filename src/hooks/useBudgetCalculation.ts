import { useMemo } from 'react';
import { useDesignStore } from '../stores/designStore';
import { useBudgetStore } from '../stores/budgetStore';
import { useMaterialStore } from '../stores/materialStore';
import { FLOORING_RATE, WALL_RATE, FURNITURE_PRICES } from '../constants/materials';
import { getMaterialMultiplier } from '../constants/materialQuality';
import type { BudgetBreakdown } from '../types';

export function useBudgetCalculation(): BudgetBreakdown {
  const rooms = useDesignStore((state) => state.rooms);
  const furniture = useDesignStore((state) => state.furniture);
  const budgetCap = useBudgetStore((state) => state.budgetCap);
  const flooringQuality = useMaterialStore((state) => state.flooringQuality);
  const wallQuality = useMaterialStore((state) => state.wallQuality);

  return useMemo(() => {
    // Calculate total area from all rooms
    const totalArea = rooms.reduce((sum, room) => sum + room.area, 0);

    // Calculate total perimeter from all rooms
    const totalPerimeter = rooms.reduce((sum, room) => sum + room.perimeter, 0);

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
    const flooringCost = totalArea * FLOORING_RATE * flooringMultiplier;
    const wallCost = totalPerimeter * WALL_RATE * wallMultiplier;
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
  }, [rooms, furniture, budgetCap, flooringQuality, wallQuality]);
}
