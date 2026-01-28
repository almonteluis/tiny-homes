import { memo } from "react";
import { Crown, Medal } from "lucide-react";
import { useXPStore } from "../../stores/xpStore";
import { PROGRESSION_CONFIG } from "../../constants/progression";

interface LevelBadgeProps {
  className?: string;
  showTitle?: boolean;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

export const LevelBadge = memo(function LevelBadge({
  className = "",
  showTitle = true,
  size = "md",
  onClick,
}: LevelBadgeProps) {
  const { currentLevelId, totalXP } = useXPStore();
  const levelIdx = PROGRESSION_CONFIG.levels.findIndex(
    (l) => l.id === currentLevelId,
  );
  const levelDef = PROGRESSION_CONFIG.levels[levelIdx];

  if (!levelDef) return null;

  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-12 h-12 text-xl",
    lg: "w-16 h-16 text-3xl",
  };

  const textSizeClasses = {
    sm: "text-[8px]",
    md: "text-[10px]",
    lg: "text-xs",
  };

  const isTopLevel = levelIdx >= 4;
  const isHighLevel = levelIdx >= 2;

  return (
    <div
      className={`
        relative flex items-center gap-2
        ${onClick ? "cursor-pointer" : ""}
        transition-transform duration-200
        ${onClick ? "hover:scale-105 active:scale-95" : ""}
        ${className}
      `}
      onClick={onClick}
    >
      {/* Badge container */}
      <div className="relative">
        {/* Outer ring - animates for high levels */}
        {isHighLevel && (
          <div
            className={`
              absolute inset-0 rounded-full
              ${isTopLevel ? "animate-spin-slow" : "animate-pulse-soft"}
            `}
            style={{
              background: `conic-gradient(from 0deg, ${levelDef.rewards.themeColor}40, transparent, ${levelDef.rewards.themeColor}40)`,
            }}
          />
        )}

        {/* Main badge */}
        <div
          className={`
            relative rounded-full flex items-center justify-center
            ${sizeClasses[size]}
            shadow-lg
            transition-all duration-300
          `}
          style={{
            backgroundColor: `${levelDef.rewards.themeColor}20`,
            border: `2px solid ${levelDef.rewards.themeColor}40`,
            boxShadow: isTopLevel
              ? `0 0 20px ${levelDef.rewards.themeColor}40, 0 4px 12px rgba(0,0,0,0.15)`
              : `0 4px 12px rgba(0,0,0,0.1)`,
          }}
        >
          {isTopLevel ? (
            <Crown
              size={size === "sm" ? 14 : size === "md" ? 20 : 28}
              style={{ color: levelDef.rewards.themeColor }}
            />
          ) : (
            <span className="drop-shadow-sm">🏗️</span>
          )}
        </div>

        {/* Level number overlay */}
        <div
          className={`
            absolute -bottom-1 -right-1
            rounded-full flex items-center justify-center
            font-bold tabular-nums text-white
            ${size === "sm" ? "w-4 h-4 text-[8px]" : size === "md" ? "w-5 h-5 text-[10px]" : "w-6 h-6 text-xs"}
          `}
          style={{ backgroundColor: levelDef.rewards.themeColor }}
        >
          {levelIdx + 1}
        </div>
      </div>

      {/* Title and XP */}
      {showTitle && (
        <div className="flex flex-col">
          <span
            className={`
              font-display font-semibold text-primary
              ${size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base"}
            `}
          >
            {levelDef.title}
          </span>
          <span
            className={`${textSizeClasses[size]} font-mono text-primary/50`}
          >
            {totalXP.toLocaleString()} XP
          </span>
        </div>
      )}

      {/* Decorative elements for high levels */}
      {isHighLevel && !showTitle && (
        <div className="absolute -top-1 -right-1">
          <Medal
            size={12}
            style={{ color: levelDef.rewards.themeColor }}
            className="animate-pulse-soft"
          />
        </div>
      )}
    </div>
  );
});
