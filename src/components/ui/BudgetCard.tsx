import { memo, useEffect, useRef, useState } from 'react';
import { Home, Sofa, ChevronDown, ChevronRight, Calculator, DollarSign, TrendingUp, type LucideIcon } from 'lucide-react';
import { useBudgetCalculation } from '../../hooks/useBudgetCalculation';
import { useDesignStore } from '../../stores/designStore';
import { useBudgetStore, LEVEL_BUDGET_CAPS } from '../../stores/budgetStore';
import { FLOORING_RATE, WALL_RATE } from '../../constants/materials';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { useHapticFeedback } from '../../hooks/useHapticFeedback';

const LEVEL_NAMES: Record<number, string> = {
  1: 'Starter',
  2: 'Easy',
  3: 'Medium',
  4: 'Hard',
  5: 'Expert',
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

// Blueprint-style cost row with technical annotation feel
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
      <div className="relative flex items-center gap-2 py-1.5 px-2 -mx-2 rounded-sm transition-all duration-200 group-hover:bg-black/[0.02]">
        {/* Technical icon indicator */}
        <div className="w-7 h-7 flex items-center justify-center shrink-0">
          <Icon size={11} color={color} strokeWidth={2} />
        </div>

        {/* Label and calculation - ledger style */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[9px] font-mono font-bold text-primary/80 uppercase tracking-wider">
              {label}
            </span>
            <span className="text-[8px] text-primary/30 font-medium tabular-nums font-mono">
              {rate ? `${quantity}×${rate}` : `${quantity}`}
            </span>
          </div>

          {/* Technical progress bar - ruler style */}
          <div className="mt-1.5 h-1 bg-primary/5 rounded-sm overflow-hidden relative">
            {/* Ticks on progress bar */}
            <div className="absolute inset-0 flex">
              <div className="flex-1 border-r border-primary/5" />
              <div className="flex-1 border-r border-primary/5" />
              <div className="flex-1 border-r border-primary/5" />
              <div className="flex-1" />
            </div>
            <div
              className="h-full transition-all duration-500 ease-out relative"
              style={{
                width: `${percentage}%`,
                backgroundColor: color,
                opacity: 0.7
              }}
            />
          </div>
        </div>

        {/* Cost value - ledger column style */}
        <div
          className="text-sm font-mono font-bold tabular-nums transition-colors duration-200 min-w-[2.5rem] text-right shrink-0"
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

  // Sound and haptic feedback
  const { playSound } = useSoundEffects();
  const { click, warning } = useHapticFeedback();

  // Track previous budget state for sound effects
  const prevIsOverBudgetRef = useRef(false);
  const prevTotalCostRef = useRef(0);

  // Sync collapsed state with mobile breakpoint
  useEffect(() => {
    setIsCollapsed(isMobile);
  }, [isMobile]);

  // Play sound and haptic when going over budget
  useEffect(() => {
    if (isOverBudget && !prevIsOverBudgetRef.current && budgetEnabled) {
      playSound('budgetOver');
      warning();
    }
    prevIsOverBudgetRef.current = isOverBudget;
  }, [isOverBudget, budgetEnabled, playSound, warning]);

  // Play subtle sound on significant cost changes
  useEffect(() => {
    if (!budgetEnabled) return;

    const costDifference = Math.abs(totalCost - prevTotalCostRef.current);
    const budgetPercentage = budgetCap ? (totalCost / budgetCap) * 100 : 0;

    // Play warning sound when approaching budget limit
    if (budgetCap && budgetPercentage > 85 && budgetPercentage < 100 && costDifference > 50) {
      if (prevTotalCostRef.current > 0) {
        playSound('budgetWarning');
      }
    }

    prevTotalCostRef.current = totalCost;
  }, [totalCost, budgetCap, budgetEnabled, playSound]);

  const totalArea = rooms.reduce((sum, room) => sum + room.area, 0);
  const totalPerimeter = rooms.reduce((sum, room) => sum + room.perimeter, 0);
  const furnitureCount = furniture.length;

  const budgetPercentage = budgetCap ? (totalCost / budgetCap) * 100 : 0;

  const getBudgetStatusColor = () => {
    if (!budgetCap) return '#0B57A4';
    if (isOverBudget) return '#DC2626';
    if (budgetPercentage > 85) return '#F59E0B';
    return '#2D5A3D';
  };

  const handleLevelSelect = (level: number) => {
    setLevel(level);
    setShowLevelDropdown(false);
    playSound('click');
    click();
  };

  const handleToggleBudget = () => {
    toggleBudgetEnabled();
    playSound('click');
    click();
  };

  const hasCosts = totalArea > 0 || totalPerimeter > 0 || furnitureCount > 0;
  const accentColor = getBudgetStatusColor();

  return (
    <div className="absolute top-16 sm:top-20 left-4 lg:top-24 lg:left-6 z-10 select-none pointer-events-none">
      <div
        className={`
          pointer-events-auto relative
          transition-all duration-500 ease-out
          ${isCollapsed
            ? 'w-11'
            : 'w-[calc(100vw-2rem)] sm:w-56 lg:w-64'
          }
        `}
      >
        {/* Blueprint corner markers */}
        {!isCollapsed && (
          <>
            {/* Top left corner */}
            <div className="absolute -top-1 -left-1 w-3 h-3">
              <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-black/10" />
              <div className="absolute top-1 left-1 w-1 h-1 border-l border-t border-black/5" />
            </div>
            {/* Top right corner */}
            <div className="absolute -top-1 -right-1 w-3 h-3">
              <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-black/10" />
              <div className="absolute top-1 right-1 w-1 h-1 border-r border-t border-black/5" />
            </div>
            {/* Bottom left corner */}
            <div className="absolute -bottom-1 -left-1 w-3 h-3">
              <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-black/10" />
              <div className="absolute bottom-1 left-1 w-1 h-1 border-l border-b border-black/5" />
            </div>
            {/* Bottom right corner */}
            <div className="absolute -bottom-1 -right-1 w-3 h-3">
              <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-black/10" />
              <div className="absolute bottom-1 right-1 w-1 h-1 border-r border-b border-black/5" />
            </div>
          </>
        )}

        {/* Main card - blueprint paper style */}
        <div
          className={`
            relative overflow-hidden
            transition-all duration-500 ease-out
            ${isCollapsed ? 'rounded-sm' : 'rounded-sm'}
            ${isCollapsed ? 'p-2' : 'p-3'}
            ${isOverBudget ? 'animate-pulse-subtle' : ''}
          `}
          style={{
            backgroundColor: '#F8F6F1',
            border: '1px solid #E8E4DA',
            boxShadow: isCollapsed
              ? '0 2px 8px rgba(0,0,0,0.08)'
              : '0 4px 16px rgba(0,0,0,0.1)'
          }}
        >
          {/* Paper texture overlay */}
          <div className="absolute inset-0 opacity-[0.3] mix-blend-multiply pointer-events-none" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }} />

          {/* Header - always visible */}
          <div className="relative flex items-center gap-2">
            <button
              onClick={() => { setIsCollapsed(!isCollapsed); playSound('click'); click(); }}
              className="relative shrink-0 active:scale-95 transition-transform"
              aria-label={isCollapsed ? "Expand budget" : "Collapse budget"}
            >
              <div
                className="w-9 h-9 rounded-sm flex items-center justify-center transition-all duration-200"
                style={{
                  backgroundColor: budgetEnabled ? `${accentColor}12` : 'rgba(0,0,0,0.03)',
                  border: `1px solid ${budgetEnabled ? accentColor + '30' : 'rgba(0,0,0,0.08)'}`
                }}
              >
                {isCollapsed ? (
                  <ChevronRight size={14} style={{ color: accentColor }} strokeWidth={2} />
                ) : (
                  <Calculator size={13} style={{ color: accentColor }} strokeWidth={2} />
                )}
              </div>

              {/* Status indicator */}
              <div
                className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border border-[#F8F6F1] transition-all duration-200 ${
                  !budgetEnabled ? 'bg-gray-400' : isOverBudget ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'
                }`}
              />
            </button>

            {!isCollapsed && (
              <>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <DollarSign size={10} className="text-primary/30" strokeWidth={2} />
                    <span className="font-mono text-[9px] font-bold text-primary/70 uppercase tracking-widest">
                      Estimate
                    </span>
                  </div>
                  <span className="text-[7px] text-primary/30 font-mono uppercase tracking-wider -mt-0.5">
                    Material Costs
                  </span>
                </div>

                {/* Level selector - desktop */}
                <div className="relative ml-auto hidden sm:block">
                  <button
                    onClick={() => setShowLevelDropdown(!showLevelDropdown)}
                    className={`
                      flex items-center gap-1 px-2 py-1 rounded-sm text-[8px] font-mono font-bold uppercase tracking-wider
                      transition-all duration-150 active:scale-95 border
                      ${budgetEnabled
                        ? 'bg-primary/10 text-primary/70 border-primary/20 hover:bg-primary/15'
                        : 'bg-black/3 text-primary/30 border-black/5 hover:bg-black/5'
                      }
                    `}
                  >
                    {budgetEnabled ? LEVEL_NAMES[currentLevel] : 'OFF'}
                    <ChevronDown size={10} className={`transition-transform duration-200 ${showLevelDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showLevelDropdown && (
                    <div className="absolute top-full right-0 mt-1 bg-[#F8F6F1]/98 backdrop-blur-sm border border-[#E8E4DA] rounded-sm shadow-xl overflow-hidden z-20 min-w-[100px]">
                      <button
                        onClick={handleToggleBudget}
                        className={`
                          w-full px-3 py-1.5 text-left text-[8px] font-mono font-bold uppercase tracking-wide
                          transition-colors border-b border-black/5
                          ${!budgetEnabled ? 'bg-primary/15 text-primary' : 'text-primary/40 hover:bg-black/3'}
                        `}
                      >
                        {budgetEnabled ? 'DISABLE' : 'ENABLE'}
                      </button>

                      {budgetEnabled && Object.entries(LEVEL_BUDGET_CAPS).map(([level, cap]) => (
                        <button
                          key={level}
                          onClick={() => handleLevelSelect(Number(level))}
                          className={`
                            w-full px-3 py-1.5 text-left transition-colors
                            flex items-center justify-between gap-2
                            ${currentLevel === Number(level)
                              ? 'bg-primary/10 text-primary font-bold'
                              : 'text-primary/40 hover:bg-black/3'
                            }
                          `}
                        >
                          <span className="uppercase tracking-wider text-[8px]">{LEVEL_NAMES[Number(level)]}</span>
                          <span className="text-[7px] opacity-50 font-mono">${cap}</span>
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
                <span className="text-xs font-mono font-bold tracking-tight" style={{ color: accentColor }}>
                  <AnimatedNumber value={totalCost} />
                </span>
                {!budgetEnabled && (
                  <span className="text-[7px] text-primary/20 uppercase tracking-wider font-mono">OFF</span>
                )}
              </div>
            )}
          </div>

          {/* Expanded content */}
          {!isCollapsed && (
            <>
              {/* Technical divider line */}
              <div className="relative my-3 h-px bg-black/5">
                <div className="absolute left-0 -top-px w-2 h-px bg-black/10" />
                <div className="absolute right-0 -top-px w-2 h-px bg-black/10" />
              </div>

              {/* Cost Breakdown - ledger style */}
              <div className="space-y-0.5">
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
              <div className="relative my-3 flex items-center gap-2">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
                <div className="w-1 h-1 rounded-full bg-black/10" />
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
              </div>

              {/* Total - architectural title block style */}
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[8px] font-mono font-bold tracking-widest text-primary/40 uppercase">
                    TOTAL
                  </span>
                  {budgetCap && hasCosts && (
                    <span className="text-[7px] text-primary/25 font-mono mt-0.5">
                      CAP: ${budgetCap.toLocaleString()}
                    </span>
                  )}
                </div>
                <div
                  className="text-lg font-mono font-bold tracking-tight transition-colors duration-300"
                  style={{ color: accentColor }}
                >
                  <AnimatedNumber value={totalCost} />
                </div>
              </div>

              {/* Budget progress bar - technical gauge style */}
              {budgetCap && hasCosts && (
                <div className="mt-3">
                  {/* Gauge container */}
                  <div className="relative h-2 bg-black/5 rounded-sm overflow-hidden">
                    {/* Ticks */}
                    <div className="absolute inset-0 flex">
                      {[...Array(10)].map((_, i) => (
                        <div key={i} className="flex-1 border-r border-black/5" />
                      ))}
                    </div>
                    <div
                      className="h-full transition-all duration-500 ease-out relative"
                      style={{
                        width: `${Math.min(budgetPercentage, 100)}%`,
                        background: isOverBudget
                          ? 'linear-gradient(90deg, #DC2626 0%, #EF4444 100%)'
                          : budgetPercentage > 85
                            ? 'linear-gradient(90deg, #F59E0B 0%, #FBBF24 100%)'
                            : 'linear-gradient(90deg, #2D5A3D 0%, #3D7A4D 100%)',
                        opacity: 0.8
                      }}
                    />
                  </div>
                  <div className="flex justify-between mt-1.5">
                    <span className="text-[7px] text-primary/30 font-medium font-mono uppercase tracking-wider">
                      {budgetPercentage.toFixed(0)}% USED
                    </span>
                    {isOverBudget && (
                      <span className="text-[7px] text-red-600 font-bold font-mono flex items-center gap-0.5">
                        <TrendingUp size={8} />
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

      {/* Custom animations */}
      <style>{`
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.95; }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
