import { useState } from "react";
import { Trophy, Lock, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useAchievementStore } from "../../stores/achievementStore";
import { useXPStore } from "../../stores/xpStore";
import { PROGRESSION_CONFIG } from "../../constants/progression";

interface AchievementBadgeDisplayProps {
  className?: string;
  compact?: boolean;
  maxDisplay?: number;
}

export function AchievementBadgeDisplay({
  className = "",
  compact = false,
  maxDisplay = 5,
}: AchievementBadgeDisplayProps) {
  const badges = useAchievementStore((s) => s.badges);
  const { currentLevelId, totalXP } = useXPStore();

  const unlockedBadges = badges.filter((a) => a.unlocked);
  const lockedBadges = badges.filter((a) => !a.unlocked);
  const displayBadges = compact
    ? unlockedBadges.slice(0, maxDisplay)
    : badges.slice(0, maxDisplay);

  const currentIdx = PROGRESSION_CONFIG.levels.findIndex(
    (l) => l.id === currentLevelId,
  );
  const currentLevelDef = PROGRESSION_CONFIG.levels[currentIdx];

  if (compact) {
    return (
      <div className={`flex items-center gap-1.5 ${className}`}>
        {unlockedBadges.length > 0 ? (
          <div className="flex -space-x-2">
            {unlockedBadges.slice(0, 4).map((badge, index) => (
              <div
                key={badge.id}
                className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-[#F8F6F1] flex items-center justify-center text-xs shadow-sm"
                style={{ zIndex: 4 - index }}
              >
                {/* For real implementation, we might want to render an icon or just a placeholder if it's a string URL.
                    The current Badge type has 'icon' as a string. Assuming emoji for now as per config. */}
                {badge.icon}
              </div>
            ))}
            {unlockedBadges.length > 4 && (
              <div className="w-7 h-7 rounded-full bg-primary/10 border-2 border-[#F8F6F1] flex items-center justify-center text-[9px] font-bold text-primary">
                +{unlockedBadges.length - 4}
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-primary/40">
            <Lock size={14} />
            <span className="text-xs">No badges yet</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`
        bg-[#F8F6F1]/95 backdrop-blur-sm
        border border-white/50
        rounded-2xl p-4
        shadow-lg
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Trophy size={16} className="text-primary" />
          </div>
          <div>
            <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-primary/40">
              Badges
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-sm font-bold text-primary">
                {unlockedBadges.length}
              </span>
              <span className="text-xs text-primary/40">/ {badges.length}</span>
            </div>
          </div>
        </div>

        {/* Level indicator */}
        <div className="flex items-center gap-1.5 bg-primary/10 rounded-lg px-2 py-1">
          <Sparkles size={12} className="text-primary" />
          <span className="text-[10px] font-bold text-primary">
            Level {currentIdx + 1}
          </span>
        </div>
      </div>

      {/* Progress bar to next level */}
      {currentLevelDef && currentIdx < 4 && (
        <div className="mb-4">
          <div className="flex justify-between mb-1">
            <span className="text-[9px] font-mono text-primary/30">
              {currentLevelDef.title}
            </span>
            <span className="text-[9px] font-mono text-primary/30">
              {totalXP} / {currentLevelDef.unlockRequirement.xpNeeded || 2500}{" "}
              XP
            </span>
          </div>
          <div className="h-1.5 bg-primary/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 rounded-full"
              style={{
                width: `${Math.min(
                  (totalXP /
                    (currentLevelDef.unlockRequirement.xpNeeded || 2500)) *
                    100,
                  100,
                )}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Badge grid */}
      <div className="grid grid-cols-5 gap-2">
        {displayBadges.map((badge, index) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="relative group"
          >
            <div
              className={`
                aspect-square rounded-xl flex items-center justify-center text-2xl
                transition-all duration-300
                ${
                  badge.unlocked
                    ? "bg-gradient-to-br from-primary to-accent shadow-lg"
                    : "bg-primary/5 border border-primary/10"
                }
              `}
            >
              {badge.unlocked ? (
                badge.icon
              ) : (
                <Lock size={18} className="text-primary/20" />
              )}
            </div>

            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-primary/95 backdrop-blur-sm rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
              <div className="text-white text-xs font-semibold">
                {badge.name}
              </div>
              <div className="text-white/70 text-[9px]">
                {badge.description}
              </div>
              {/* Arrow */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-primary/95" />
            </div>

            {/* Unlocked indicator */}
            {badge.unlocked && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-[#F8F6F1] flex items-center justify-center">
                <Sparkles size={8} className="text-white" />
              </div>
            )}
          </motion.div>
        ))}

        {/* More indicator */}
        {badges.length > maxDisplay && (
          <div className="aspect-square rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center">
            <span className="text-xs font-bold text-primary/40">
              +{badges.length - maxDisplay}
            </span>
          </div>
        )}
      </div>

      {/* Achievement hint */}
      {unlockedBadges.length === 0 && (
        <div className="mt-4 text-center">
          <p className="text-[10px] text-primary/40">
            Complete designs and challenges to unlock badges!
          </p>
        </div>
      )}
    </div>
  );
}
