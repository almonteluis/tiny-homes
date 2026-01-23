import { DollarSign } from 'lucide-react';
import { useBudgetCalculation } from '../../hooks/useBudgetCalculation';
import { useDesignStore } from '../../stores/designStore';
import { FLOORING_RATE, WALL_RATE } from '../../constants/materials';

export function BudgetCard() {
  const { flooringCost, wallCost, furnitureCost, totalCost } = useBudgetCalculation();
  const rooms = useDesignStore((state) => state.rooms);
  const furniture = useDesignStore((state) => state.furniture);

  // Calculate totals for display
  const totalArea = rooms.reduce((sum, room) => sum + room.area, 0);
  const totalPerimeter = rooms.reduce((sum, room) => sum + room.perimeter, 0);
  const furnitureCount = furniture.length;

  return (
    <div className="absolute top-24 left-6 z-10 select-none pointer-events-none animate-fade-in">
      <div className="pointer-events-auto bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] px-6 py-4 shadow-xl ring-1 ring-primary/5">
        {/* Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <DollarSign size={14} className="stroke-[2]" />
          </div>
          <span className="font-display font-bold tracking-tight text-sm text-primary">
            Budget
          </span>
        </div>

        {/* Cost Breakdown */}
        <div className="space-y-2">
          {/* Flooring */}
          <div className="flex items-center justify-between gap-6">
            <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase">
              Flooring
            </span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-text-muted">
                {totalArea} × ${FLOORING_RATE} =
              </span>
              <span className="text-sm font-bold text-primary">
                ${flooringCost}
              </span>
            </div>
          </div>

          {/* Walls */}
          <div className="flex items-center justify-between gap-6">
            <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase">
              Walls
            </span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-text-muted">
                {totalPerimeter} × ${WALL_RATE} =
              </span>
              <span className="text-sm font-bold text-primary">
                ${wallCost}
              </span>
            </div>
          </div>

          {/* Furniture */}
          <div className="flex items-center justify-between gap-6">
            <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase">
              Furniture
            </span>
            <div className="flex items-center gap-1">
              <span className="text-xs text-text-muted">
                {furnitureCount} items =
              </span>
              <span className="text-sm font-bold text-primary">
                ${furnitureCost}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-primary/10 my-2" />

          {/* Total */}
          <div className="flex items-center justify-between gap-6">
            <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase">
              Total
            </span>
            <span className="text-lg font-bold text-accent">
              ${totalCost}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
