import { memo, useEffect, useRef, useState } from 'react';
import { Leaf, Home, Sofa, ChevronDown, ChevronRight, type LucideIcon } from 'lucide-react';
import { useBudgetCalculation } from '../../hooks/useBudgetCalculation';
import { useDesignStore } from '../../stores/designStore';
import { useBudgetStore, LEVEL_BUDGET_CAPS } from '../../stores/budgetStore';
import { FLOORING_RATE, WALL_RATE } from '../../constants/materials';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const LEVEL_NAMES: Record<number, string> = {
  1: 'Starter',
  2: 'Easy',
  3: 'Medium',
  4: 'Hard',
  5: 'Expert',
};

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    navigator.vibrate(type === 'light' ? 5 : 10);
  }
};

// Animated number component with smooth transitions
const AnimatedNumber = memo(function AnimatedNumber({ value, prefix = '$' }: { value: number; prefix?: string }) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValue = useRef(value);
  const animationRef = useRef<number>();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const startValue = previousValue.current;
    const endValue = value;
    const duration = 250;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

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
});

// Custom wall grid icon - blueprint style
function WallGridIcon({ size = 14, color }: { size?: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M9 3v18" />
      <path d="M15 3v18" />
    </svg>
  );
}

// Cost row with refined architectural styling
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
  const percentage = Math.min((cost / 1000) * 100, 100);

  return (
    <div className="group relative active:scale-[0.98] transition-transform duration-150">
      <div className="relative flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-2xl transition-all duration-200 group-hover:bg-primary/[0.02]">
        {/* Icon with refined border */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
          style={{
            backgroundColor: `${color}12`,
            border: `1px solid ${color}20`
          }}
        >
          <Icon size={14} color={color} strokeWidth={2} />
        </div>

        {/* Label and calculation */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-bold text-primary tracking-wide">
              {label}
            </span>
            <span className="text-[10px] text-text-muted/60 font-medium tabular-nums font-mono">
              {rate ? `${quantity}×$${rate}` : `${quantity}`}
            </span>
          </div>

          {/* Mini progress bar with rounded caps */}
          <div className="mt-2 h-1.5 bg-primary/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out relative"
              style={{
                width: `${percentage}%`,
                backgroundColor: color,
              }}
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>
          </div>
        </div>

        {/* Cost value */}
        <div
          className="text-base font-bold tabular-nums transition-colors duration-200 min-w-[3rem] text-right"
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
  const { currentLevel, setLevel, budgetEnabled, toggleBudgetEnabled } = useBudgetStore();
  const [showLevelDropdown, setShowLevelDropdown] = useState(false);
  const isMobile = useMediaQuery('(max-width: 639px)');
  const [isCollapsed, setIsCollapsed] = useState(true);

  // Sync collapsed state with mobile breakpoint
  useEffect(() => {
    setIsCollapsed(isMobile);
  }, [isMobile]);

  const totalArea = rooms.reduce((sum, room) => sum + room.area, 0);
  const totalPerimeter = rooms.reduce((sum, room) => sum + room.perimeter, 0);
  const furnitureCount = furniture.length;

  const budgetPercentage = budgetCap ? (totalCost / budgetCap) * 100 : 0;

  const getBudgetStatusAccent = () => {
    if (!budgetCap) return '#0B57A4';
    if (isOverBudget) return '#DC2626';
    if (budgetPercentage > 85) return '#F59E0B';
    return '#10B981';
  };

  const handleLevelSelect = (level: number) => {
    setLevel(level);
    setShowLevelDropdown(false);
    triggerHaptic('light');
  };

  const handleToggleBudget = () => {
    toggleBudgetEnabled();
    triggerHaptic('light');
  };

  const hasCosts = totalArea > 0 || totalPerimeter > 0 || furnitureCount > 0;
  const accentColor = getBudgetStatusAccent();

  return (
    <div className="absolute top-16 sm:top-20 left-4 lg:top-24 lg:left-6 z-10 select-none pointer-events-none">
      <div
        className={`
          pointer-events-auto relative
          transition-all duration-500 ease-out
          ${isCollapsed
            ? 'w-14'
            : 'w-[calc(100vw-2rem)] sm:w-60 lg:w-72'
          }
        `}
      >
        {/* Decorative corner accents - architectural feel */}
        {!isCollapsed && (
          <>
            <div className="absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 rounded-tl-lg" style={{ borderColor: accentColor }} />
            <div className="absolute -top-px -right-px w-6 h-6 border-t-2 border-r-2 rounded-tr-lg" style={{ borderColor: accentColor }} />
            <div className="absolute -bottom-px -left-px w-6 h-6 border-b-2 border-l-2 rounded-bl-lg" style={{ borderColor: accentColor }} />
            <div className="absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 rounded-br-lg" style={{ borderColor: accentColor }} />
          </>
        )}

        {/* Main card */}
        <div
          className={`
            relative bg-surface/90 backdrop-blur-xl
            border border-white/40
            shadow-xl shadow-primary/5
            transition-all duration-500 ease-out
            ${isCollapsed ? 'rounded-2xl' : 'rounded-3xl'}
            ${isCollapsed ? 'p-3' : 'p-5'}
            ${isOverBudget ? 'animate-pulse-subtle' : ''}
          `}
          style={{
            boxShadow: isCollapsed
              ? `0 4px 20px -4px ${accentColor}15`
              : `0 8px 40px -8px ${accentColor}15`
          }}
        >
          {/* Header - always visible */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => { setIsCollapsed(!isCollapsed); triggerHaptic('light'); }}
              className="relative shrink-0 active:scale-95 transition-transform"
              aria-label={isCollapsed ? "Expand budget" : "Collapse budget"}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${accentColor}15 0%, ${accentColor}05 100%)`,
                  border: `1px solid ${accentColor}30`
                }}
              >
                {isCollapsed ? (
                  <ChevronRight size={18} style={{ color: accentColor }} />
                ) : (
                  <Leaf size={16} style={{ color: accentColor }} strokeWidth={2.5} />
                )}
              </div>

              {/* Status indicator */}
              <div
                className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-surface transition-all duration-300 ${
                  !budgetEnabled ? 'bg-gray-400' : isOverBudget ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'
                }`}
                style={{
                  boxShadow: `0 0 0 2px ${accentColor}20`
                }}
              />
            </button>

            {!isCollapsed && (
              <>
                <div className="flex flex-col">
                  <span className="font-display font-bold tracking-tight text-sm text-primary">
                    Budget
                  </span>
                  <span className="text-[9px] text-text-muted/60 font-medium uppercase tracking-widest">
                    Materials
                  </span>
                </div>

                {/* Level selector - desktop */}
                <div className="relative ml-auto hidden sm:block">
                  <button
                    onClick={() => setShowLevelDropdown(!showLevelDropdown)}
                    className={`
                      flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider
                      transition-all duration-200 active:scale-95 border
                      ${budgetEnabled
                        ? 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/15'
                        : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
                      }
                    `}
                  >
                    {budgetEnabled ? LEVEL_NAMES[currentLevel] : 'Off'}
                    <ChevronDown size={12} className={`transition-transform duration-200 ${showLevelDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showLevelDropdown && (
                    <div className="absolute top-full right-0 mt-2 bg-surface/95 backdrop-blur-xl border border-white/50 rounded-2xl shadow-2xl overflow-hidden z-20 min-w-[120px]">
                      <button
                        onClick={handleToggleBudget}
                        className={`
                          w-full px-4 py-2.5 text-left text-[10px] font-bold uppercase tracking-wide
                          transition-colors border-b border-primary/10
                          ${!budgetEnabled ? 'bg-primary/10 text-primary' : 'text-text-muted hover:bg-primary/5'}
                        `}
                      >
                        {budgetEnabled ? 'Turn Off' : 'Turn On'}
                      </button>

                      {budgetEnabled && Object.entries(LEVEL_BUDGET_CAPS).map(([level, cap]) => (
                        <button
                          key={level}
                          onClick={() => handleLevelSelect(Number(level))}
                          className={`
                            w-full px-4 py-2.5 text-left transition-colors
                            flex items-center justify-between gap-3
                            ${currentLevel === Number(level)
                              ? 'bg-primary/10 text-primary font-bold'
                              : 'text-text-muted hover:bg-primary/5'
                            }
                          `}
                        >
                          <span className="uppercase tracking-wider text-[10px]">{LEVEL_NAMES[Number(level)]}</span>
                          <span className="text-[9px] opacity-60 font-mono">${cap}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Collapsed total */}
            {isCollapsed && (
              <div className="ml-auto flex flex-col items-end">
                <span className="text-sm font-display font-bold tracking-tight" style={{ color: accentColor }}>
                  <AnimatedNumber value={totalCost} />
                </span>
                {!budgetEnabled && (
                  <span className="text-[8px] text-text-muted/40 uppercase tracking-wider">Off</span>
                )}
              </div>
            )}
          </div>

          {/* Expanded content */}
          {!isCollapsed && (
            <>
              {/* Cost Breakdown */}
              <div className="space-y-1 mt-5">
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

              {/* Architectural divider */}
              <div className="relative my-5 flex items-center gap-3">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
                <div className="w-1.5 h-1.5 rounded-full bg-primary/20" />
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
              </div>

              {/* Total with emphasis */}
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase">
                    Total
                  </span>
                  {budgetCap && hasCosts && (
                    <span className="text-[10px] text-text-muted/50 font-mono mt-0.5">
                      of ${budgetCap.toLocaleString()}
                    </span>
                  )}
                </div>
                <div
                  className="text-xl font-display font-bold tracking-tight transition-colors duration-300"
                  style={{ color: accentColor }}
                >
                  <AnimatedNumber value={totalCost} />
                </div>
              </div>

              {/* Budget progress bar */}
              {budgetCap && hasCosts && (
                <div className="mt-4">
                  <div className="h-2 bg-primary/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out relative overflow-hidden"
                      style={{
                        width: `${Math.min(budgetPercentage, 100)}%`,
                        background: isOverBudget
                          ? 'linear-gradient(90deg, #DC2626 0%, #EF4444 100%)'
                          : budgetPercentage > 85
                            ? 'linear-gradient(90deg, #F59E0B 0%, #FBBF24 100%)'
                            : 'linear-gradient(90deg, #10B981 0%, #34D399 100%)'
                      }}
                    >
                      {/* Animated shine */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                    </div>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[9px] text-text-muted/50 font-medium uppercase tracking-wider">
                      {budgetPercentage.toFixed(0)}% used
                    </span>
                    {isOverBudget && (
                      <span className="text-[9px] text-red-500 font-bold font-mono">
                        +${(totalCost - budgetCap).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Custom shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.92; }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
