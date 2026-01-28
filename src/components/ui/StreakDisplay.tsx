import { memo } from "react";
import { Flame, Snowflake } from "lucide-react";
import { useStreakStore } from "../../stores/streakStore";

interface StreakDisplayProps {
  className?: string;
  showLabel?: boolean;
  compact?: boolean;
}

export const StreakDisplay = memo(function StreakDisplay({
  className = "",
  showLabel = true,
  compact = false,
}: StreakDisplayProps) {
  const { currentStreak, freezeInventory: streakFreezes } = useStreakStore();

  if (currentStreak === 0 && !compact) {
    return null;
  }

  // Terracotta color for active streak, gray for none
  const streakColor = currentStreak > 0 ? "#C67B4E" : "#9CA3AF";
  const freezeColor = "#3B82F6";

  if (compact) {
    return (
      <div className={`flex items-center gap-1.5 ${className}`}>
        <div className="relative">
          <Flame size={16} style={{ color: streakColor }} strokeWidth={2.5} />
          {currentStreak >= 7 && (
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse" />
          )}
        </div>
        <span
          className="text-sm font-bold tabular-nums"
          style={{ color: streakColor }}
        >
          {currentStreak}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`
        relative flex items-center gap-2
        bg-[#F8F6F1]/95 backdrop-blur-sm
        border border-white/50
        rounded-2xl px-3 py-2
        shadow-lg
        transition-all duration-300
        hover:shadow-xl
        ${className}
      `}
    >
      {/* Flame icon with glow */}
      <div className="relative">
        <div
          className="absolute inset-0 rounded-full blur-md opacity-40"
          style={{ backgroundColor: streakColor }}
        />
        <div
          className="relative w-9 h-9 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${streakColor}15` }}
        >
          <Flame size={18} style={{ color: streakColor }} strokeWidth={2.5} />
        </div>

        {/* Week milestone indicator */}
        {currentStreak >= 7 && currentStreak < 30 && (
          <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-accent rounded-full border-2 border-[#F8F6F1] animate-pulse-soft" />
        )}
        {currentStreak >= 30 && (
          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-yellow-500 rounded-full border-2 border-[#F8F6F1] animate-pulse-soft" />
        )}
      </div>

      {/* Streak count */}
      <div className="flex flex-col">
        {showLabel && (
          <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-primary/40">
            Streak
          </span>
        )}
        <div className="flex items-center gap-1.5">
          <span
            className="text-lg font-bold tabular-nums leading-none"
            style={{ color: streakColor }}
          >
            {currentStreak}
          </span>
          <span className="text-xs text-primary/40">days</span>
        </div>
      </div>

      {/* Streak freeze indicator */}
      {streakFreezes > 0 && (
        <div className="ml-1 flex items-center gap-0.5 bg-blue-50/80 px-1.5 py-0.5 rounded-lg">
          <Snowflake size={10} style={{ color: freezeColor }} />
          <span
            className="text-[9px] font-bold tabular-nums"
            style={{ color: freezeColor }}
          >
            {streakFreezes}
          </span>
        </div>
      )}
    </div>
  );
});
