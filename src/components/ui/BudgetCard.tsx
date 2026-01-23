import { useEffect, useRef, useState } from 'react';
import { Leaf, Home, Sofa, type LucideIcon } from 'lucide-react';
import { useBudgetCalculation } from '../../hooks/useBudgetCalculation';
import { useDesignStore } from '../../stores/designStore';
import { FLOORING_RATE, WALL_RATE } from '../../constants/materials';

// Animated number component with smooth transitions
function AnimatedNumber({ value, prefix = '$' }: { value: number; prefix?: string }) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValue = useRef(value);
  const animationRef = useRef<number>();

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const startValue = previousValue.current;
    const endValue = value;
    const duration = 300;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out function for natural feel
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = startValue + (endValue - startValue) * easeOut;

      setDisplayValue(Math.round(currentValue));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
    previousValue.current = value;

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [value]);

  return (
    <span className="tabular-nums">
      {prefix}{displayValue.toLocaleString()}
    </span>
  );
}

// Custom wall grid icon
function WallGridIcon({ size = 14, color }: { size?: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M9 3v18" />
      <path d="M15 3v18" />
    </svg>
  );
}

// Cost row with organic styling
function CostRow({
  icon: Icon,
  label,
  quantity,
  rate,
  cost,
  color,
}: {
  icon: LucideIcon | typeof WallGridIcon;
  label: string;
  quantity: number;
  rate?: number;
  cost: number;
  color: string;
}) {
  const percentage = Math.min((cost / 1000) * 100, 100); // Scale for visual progress

  return (
    <div className="group relative">
      {/* Progress bar background */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ backgroundColor: `${color}08` }}
      />

      <div className="relative flex items-center gap-3 py-2 px-2 -mx-2 rounded-xl transition-colors duration-200 cursor-default">
        {/* Icon with organic shape */}
        <div
          className="w-8 h-8 rounded-[10px] flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon size={14} color={color} />
        </div>

        {/* Label and calculation */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-primary truncate">
              {label}
            </span>
            <span className="text-[10px] text-text-muted font-medium tabular-nums">
              {rate ? `${quantity} × $${rate}` : `${quantity} items`}
            </span>
          </div>

          {/* Mini progress bar */}
          <div className="mt-1.5 h-1 bg-primary/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${percentage}%`,
                backgroundColor: color,
                opacity: 0.6,
              }}
            />
          </div>
        </div>

        {/* Cost value */}
        <div
          className="text-sm font-bold tabular-nums transition-colors duration-200"
          style={{ color }}
        >
          <AnimatedNumber value={cost} />
        </div>
      </div>
    </div>
  );
}

export function BudgetCard() {
  const { flooringCost, wallCost, furnitureCost, totalCost, budgetCap, isOverBudget } = useBudgetCalculation();
  const rooms = useDesignStore((state) => state.rooms);
  const furniture = useDesignStore((state) => state.furniture);

  const totalArea = rooms.reduce((sum, room) => sum + room.area, 0);
  const totalPerimeter = rooms.reduce((sum, room) => sum + room.perimeter, 0);
  const furnitureCount = furniture.length;

  // Budget status colors
  const budgetPercentage = budgetCap ? (totalCost / budgetCap) * 100 : 0;
  const getBudgetStatusColor = () => {
    if (!budgetCap) return 'border-white/50';
    if (isOverBudget) return 'border-red-400/70 shadow-red-500/10';
    if (budgetPercentage > 85) return 'border-amber-400/70 shadow-amber-500/10';
    return 'border-emerald-400/70 shadow-emerald-500/10';
  };

  return (
    <div className="absolute top-24 left-6 z-10 select-none pointer-events-none animate-fade-in">
      <div
        className={`
          pointer-events-auto
          bg-surface/95 backdrop-blur-md
          border-2 ${getBudgetStatusColor()}
          rounded-[1.5rem]
          px-5 py-4
          shadow-xl ring-1 ring-primary/5
          transition-all duration-300
          w-64
          ${isOverBudget ? 'animate-pulse-subtle' : ''}
        `}
      >
        {/* Organic header with leaf accent */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <Leaf size={15} className="text-primary stroke-[2.5]" />
              </div>
              {/* Organic accent dot */}
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-accent/80 border-2 border-surface" />
            </div>
            <div>
              <span className="font-display font-bold tracking-tight text-base text-primary block leading-tight">
                Budget
              </span>
              <span className="text-[10px] text-text-muted font-medium uppercase tracking-wide">
                Materials
              </span>
            </div>
          </div>
        </div>

        {/* Cost Breakdown with organic styling */}
        <div className="space-y-1">
          <CostRow
            icon={Home}
            label="Flooring"
            quantity={totalArea}
            rate={FLOORING_RATE}
            cost={flooringCost}
            color="#2D5A3D"
          />

          <CostRow
            icon={WallGridIcon}
            label="Walls"
            quantity={totalPerimeter}
            rate={WALL_RATE}
            cost={wallCost}
            color="#8B5A2B"
          />

          <CostRow
            icon={Sofa}
            label="Furniture"
            quantity={furnitureCount}
            cost={furnitureCost}
            color="#C67B4E"
          />
        </div>

        {/* Organic divider */}
        <div className="relative my-4">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary/10 border border-primary/20" />
        </div>

        {/* Total with emphasis */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase">
              Total
            </span>
            {budgetCap && (
              <span className="text-[10px] text-text-muted">
                of ${budgetCap.toLocaleString()} budget
              </span>
            )}
          </div>
          <div className={`
            text-xl font-display font-bold tracking-tight
            transition-colors duration-300
            ${isOverBudget ? 'text-red-500' : 'text-accent'}
          `}>
            <AnimatedNumber value={totalCost} />
          </div>
        </div>

        {/* Budget progress bar (when cap is set) */}
        {budgetCap && (
          <div className="mt-3">
            <div className="h-2 bg-primary/5 rounded-full overflow-hidden">
              <div
                className={`
                  h-full rounded-full transition-all duration-500 ease-out
                  ${isOverBudget
                    ? 'bg-gradient-to-r from-red-400 to-red-500'
                    : budgetPercentage > 85
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500'
                      : 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                  }
                `}
                style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[9px] text-text-muted">
                {budgetPercentage.toFixed(0)}% used
              </span>
              {isOverBudget && (
                <span className="text-[9px] text-red-500 font-semibold">
                  Over by ${(totalCost - budgetCap).toLocaleString()}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
