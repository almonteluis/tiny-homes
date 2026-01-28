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

  // Always show in compact mode, or show placeholder if not compact
  // if (currentStreak === 0 && !compact) {
  //   return null;
  // }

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
        group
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

      {/* Challenge Popover (Hidden by default, shown on group hover) */}
      <div className="absolute top-full right-0 mt-2 w-64 bg-[#F8F6F1] border border-[#E8E4DA] rounded-xl shadow-xl p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none group-hover:pointer-events-auto">
        <div className="flex items-start justify-between mb-2">
          <h4 className="font-display font-bold text-primary text-sm uppercase tracking-wide">
            Daily Mission
          </h4>
          <span className="text-[10px] bg-accent/10 text-accent px-1.5 py-0.5 rounded font-bold uppercase">
            Today
          </span>
        </div>
        {useStreakStore.getState().dailyChallenge ? (
          <>
            <div className="mb-3">
              <h5 className="font-bold text-sm text-primary leading-tight mb-1">
                {useStreakStore.getState().dailyChallenge?.title}
              </h5>
              <p className="text-xs text-primary/60">
                {useStreakStore.getState().dailyChallenge?.description}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-2">
              <div className="flex justify-between text-[10px] font-mono text-primary/50 mb-1">
                <span>Progress</span>
                <span>
                  {useStreakStore.getState().dailyChallenge?.progress || 0} /{" "}
                  {useStreakStore.getState().dailyChallenge?.target}
                </span>
              </div>
              <div className="h-1.5 bg-[#E8E4DA] rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-500"
                  style={{
                    width: `${Math.min(((useStreakStore.getState().dailyChallenge?.progress || 0) / (useStreakStore.getState().dailyChallenge?.target || 1)) * 100, 100)}%`,
                  }}
                />
              </div>
            </div>

            {useStreakStore.getState().dailyChallenge?.isCompleted && (
              <div className="flex items-center gap-1.5 text-green-600 text-xs font-bold bg-green-50 p-1.5 rounded-lg justify-center">
                <span>✓ Completed</span>
              </div>
            )}
          </>
        ) : (
          <p className="text-xs text-primary/40 italic">No active mission</p>
        )}
      </div>
    </div>
  );
});
