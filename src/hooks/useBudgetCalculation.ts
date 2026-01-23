import { useMemo } from 'react';
import { useDesignStore } from '../stores/designStore';
import { useBudgetStore } from '../stores/budgetStore';
import { FLOORING_RATE, WALL_RATE, FURNITURE_PRICES } from '../constants/materials';
import type { BudgetBreakdown } from '../types';

export function useBudgetCalculation(): BudgetBreakdown {
  const rooms = useDesignStore((state) => state.rooms);
  const furniture = useDesignStore((state) => state.furniture);
  const budgetCap = useBudgetStore((state) => state.budgetCap);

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

    // Calculate costs
    const flooringCost = totalArea * FLOORING_RATE;
    const wallCost = totalPerimeter * WALL_RATE;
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
  }, [rooms, furniture, budgetCap]);
}
