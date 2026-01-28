import { useCallback, useMemo } from 'react';
import { useDesignStore } from '../stores/designStore';
import { useBudgetCalculation } from './useBudgetCalculation';
import { calculateHintContext, generateHints, type Hint, type HintContext } from '../constants/hints';

/**
 * Hook for generating contextual hints based on design state
 */
export function useHintGenerator() {
  const rooms = useDesignStore((state) => state.rooms);
  const furniture = useDesignStore((state) => state.furniture);
  const houseType = useDesignStore((state) => state.houseType);
  const budgetBreakdown = useBudgetCalculation();

  // Calculate hint context
  const hintContext: HintContext = useMemo(() => {
    return calculateHintContext(rooms, furniture, houseType, budgetBreakdown);
  }, [rooms, furniture, houseType, budgetBreakdown]);

  // Generate hints based on current context
  const hints: Hint[] = useMemo(() => {
    return generateHints(hintContext);
  }, [hintContext]);

  // Get a specific hint by index
  const getHint = useCallback(
    (index: number): Hint | null => {
      return hints[index] || null;
    },
    [hints]
  );

  // Get random hint
  const getRandomHint = useCallback((): Hint | null => {
    if (hints.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * hints.length);
    return hints[randomIndex];
  }, [hints]);

  // Get hints by category
  const getHintsByCategory = useCallback(
    (category: Hint['category']): Hint[] => {
      return hints.filter((h) => h.category === category);
    },
    [hints]
  );

  return {
    hintContext,
    hints,
    getHint,
    getRandomHint,
    getHintsByCategory,
  };
}
