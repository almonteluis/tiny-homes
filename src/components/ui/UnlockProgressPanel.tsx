import { useMemo } from 'react';
import { Lock, TrendingUp, Award, Flame, Home, Sparkles, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { useXPStore } from '../../stores/xpStore';
import { useStreakStore } from '../../stores/streakStore';
import { useUnlockStore } from '../../stores/unlockStore';
import { getNextUnlockable, getUnlockProgress } from '../../constants/unlockables';
import type { UnlockRequirementType } from '../../stores/unlockStore';

const requirementIcons: Record<UnlockRequirementType, React.ReactNode> = {
  level: <TrendingUp size={14} />,
  achievement: <Award size={14} />,
  streak: <Flame size={14} />,
  'total-designs': <Home size={14} />,
};

const requirementLabels: Record<UnlockRequirementType, string> = {
  level: 'Level',
  achievement: 'Achievement',
  streak: 'Day Streak',
  'total-designs': 'Designs Created',
};

// Persuasive messaging based on progress - Enhanced with goal gradient effect
const getProgressMessage = (percentage: number, current: number, required: number): string => {
  if (percentage >= 100) return 'You unlocked it!';
  if (percentage >= 75) return `So close! Just ${required - current} more!`;
  if (percentage >= 50) return `Halfway there! Keep pushing!`;
  if (percentage >= 25) return `Great start! ${required - current} to go!`;
  return `Begin your journey! ${required - current} to unlock`;
};

interface UnlockProgressPanelProps {
  className?: string;
}

export function UnlockProgressPanel({ className = '' }: UnlockProgressPanelProps) {
  const currentLevel = useXPStore((s) => s.currentLevel);
  const currentStreak = useStreakStore((s) => s.currentStreak);
  const totalDesigns = useUnlockStore((s) => s.totalDesigns);

  const nextUnlock = useMemo(() => {
    return getNextUnlockable(currentLevel);
  }, [currentLevel]);

  const progress = useMemo(() => {
    if (!nextUnlock) return null;
    return getUnlockProgress(nextUnlock, currentLevel, currentStreak, totalDesigns);
  }, [nextUnlock, currentLevel, currentStreak, totalDesigns]);

  if (!nextUnlock || !progress) {
    return null;
  }

  const { current, required, percentage, isUnlocked } = progress;
  const progressMessage = getProgressMessage(percentage, current, required);

  return (
    <div
      className={`
        relative overflow-hidden
        bg-surface/95 backdrop-blur-md
        border-2 ${isUnlocked ? 'border-accent/40' : 'border-white/40'}
        rounded-[2rem] shadow-xl
        transition-all duration-300
        ${isUnlocked ? 'animate-pulse-soft' : ''}
        ${className}
      `}
    >
      {/* Background gradient decoration */}
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full blur-3xl"
        style={{ backgroundColor: isUnlocked ? '#C67B4E' : '#2D5A3D' }}
      />

      {/* Header */}
      <div className="relative flex items-center justify-between px-5 py-4 border-b border-white/20">
        <div className="flex items-center gap-3">
          <div
            className={`
              w-10 h-10 rounded-xl flex items-center justify-center shadow-sm
              ${isUnlocked ? 'bg-accent/20' : 'bg-primary/20'}
            `}
          >
            {isUnlocked ? (
              <Sparkles size={20} className="text-accent" />
            ) : (
              <Lock size={20} className="text-primary" />
            )}
          </div>
          <div>
            <h3 className="font-display font-semibold text-primary">
              {isUnlocked ? 'Rewards Unlocked!' : 'Next Reward'}
            </h3>
            <p className="text-[10px] text-text-muted">
              {isUnlocked ? 'New items are yours!' : 'Keep going to unlock'}
            </p>
          </div>
        </div>
        <div
          className={`
            px-3 py-1.5 rounded-xl text-sm font-bold tabular-nums shadow-sm transition-all duration-300
            ${isUnlocked
              ? 'bg-accent text-white'
              : 'bg-primary/10 text-text-muted'
            }
          `}
        >
          {isUnlocked ? 'Unlocked!' : `${current}/${required}`}
        </div>
      </div>

      {/* Content */}
      <div className="relative p-5">
        {/* Progress bar with milestone markers */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {requirementIcons[nextUnlock.requirement.type]}
              <span className="text-sm font-semibold text-primary">
                {requirementLabels[nextUnlock.requirement.type]} {required}
              </span>
            </div>
            <span className={`text-sm font-bold tabular-nums ${isUnlocked ? 'text-accent' : 'text-text-muted/60'}`}>
              {Math.round(percentage)}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="relative h-3 bg-primary/10 rounded-full overflow-hidden shadow-inner">
            {/* Grid pattern */}
            <div className="absolute inset-0 flex">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex-1 border-r border-primary/5" />
              ))}
            </div>

            {/* Animated fill */}
            <div
              className={`
                h-full rounded-full transition-all duration-500 ease-out relative overflow-hidden
                ${isUnlocked
                  ? 'bg-gradient-to-r from-accent to-accent/80'
                  : 'bg-gradient-to-r from-primary to-primary/60'
                }
              `}
              style={{ width: `${percentage}%` }}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* Leading dot */}
              {!isUnlocked && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-md" />
              )}
            </div>
          </div>

          {/* Progress message */}
          <p className="text-xs text-text-muted/60 mt-2 text-center">
            {progressMessage}
          </p>
        </div>

        {/* Unlock preview card */}
        <div
          className={`
            relative overflow-hidden rounded-2xl border-2 p-4
            transition-all duration-300
            ${isUnlocked
              ? 'bg-gradient-to-br from-accent/10 to-accent/5 border-accent/30'
              : 'bg-white/50 border-white/50'
            }
          `}
        >
          {/* Background glow for unlocked */}
          {isUnlocked && (
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
          )}

          <div className="relative flex items-center gap-4">
            {/* Icon */}
            <div
              className={`
                w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg transition-all duration-300
                ${isUnlocked
                  ? 'bg-accent/20 text-accent'
                  : 'bg-primary/10 text-text-muted grayscale'
                }
              `}
            >
              {nextUnlock.icon}
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <p className="font-display font-bold text-primary truncate text-lg">
                {nextUnlock.name}
              </p>
              <p className="text-sm text-text-muted line-clamp-1">
                {nextUnlock.description}
              </p>
            </div>

            {/* Status indicator */}
            <div
              className={`
                w-12 h-12 rounded-xl flex items-center justify-center shadow-md transition-all duration-300
                ${isUnlocked
                  ? 'bg-accent text-white'
                  : 'bg-primary/10 text-text-muted'
                }
              `}
            >
              {isUnlocked ? (
                <Award size={24} />
              ) : (
                <Lock size={24} />
              )}
            </div>
          </div>

          {/* Unlock action for unlocked state */}
          {isUnlocked && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative mt-4 pt-4 border-t border-accent/20"
            >
              <div className="flex items-center gap-2 px-3 py-2 bg-accent/10 rounded-xl border border-accent/20">
                <Sparkles size={16} className="text-accent" />
                <p className="text-xs text-accent font-medium">
                  Awesome! New furniture is ready for you!
                </p>
              </div>
            </motion.div>
          )}

          {/* Progress reminder for locked state */}
          {!isUnlocked && percentage < 100 && (
            <div className="relative mt-4 pt-4 border-t border-primary/10">
              <div className="flex items-center gap-2 text-xs text-text-muted/60">
                <Target size={14} className="text-primary/40" />
                <span>
                  Just {required - current} more {nextUnlock.requirement.type === 'total-designs' ? 'designs' : nextUnlock.requirement.type} to unlock!
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Compact variant for displaying in a sidebar
interface UnlockProgressCompactProps {
  className?: string;
}

export function UnlockProgressCompact({ className = '' }: UnlockProgressCompactProps) {
  const currentLevel = useXPStore((s) => s.currentLevel);
  const currentStreak = useStreakStore((s) => s.currentStreak);
  const totalDesigns = useUnlockStore((s) => s.totalDesigns);

  const nextUnlock = useMemo(() => {
    return getNextUnlockable(currentLevel);
  }, [currentLevel]);

  const progress = useMemo(() => {
    if (!nextUnlock) return null;
    return getUnlockProgress(nextUnlock, currentLevel, currentStreak, totalDesigns);
  }, [nextUnlock, currentLevel, currentStreak, totalDesigns]);

  if (!nextUnlock || !progress) {
    return null;
  }

  const { percentage, isUnlocked } = progress;

  return (
    <div
      className={`
        bg-white/80 backdrop-blur-sm rounded-2xl p-3.5 border-2 transition-all duration-300
        ${isUnlocked ? 'border-accent/40 shadow-lg' : 'border-white/40 shadow-sm'}
        ${className}
      `}
    >
      <div className="flex items-center gap-3 mb-2">
        <span
          className={`
            text-xl transition-all duration-300
            ${isUnlocked ? '' : 'opacity-50'}
          `}
        >
          {nextUnlock.icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-primary truncate">{nextUnlock.name}</p>
          <p className="text-[10px] text-text-muted">
            {isUnlocked ? (
              <span className="text-accent font-bold">Unlocked!</span>
            ) : (
              <span>{Math.round(percentage)}% to unlock</span>
            )}
          </p>
        </div>
        {!isUnlocked && <Lock size={14} className="text-text-muted/40 shrink-0" />}
      </div>
      <div className="h-2 bg-primary/10 rounded-full overflow-hidden">
        <div
          className={`
            h-full rounded-full transition-all duration-500 ease-out
            ${isUnlocked ? 'bg-accent' : 'bg-primary'}
          `}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

// Mini variant for very compact display
export function UnlockProgressMini({ className = '' }: { className?: string }) {
  const currentLevel = useXPStore((s) => s.currentLevel);

  const nextUnlock = useMemo(() => {
    return getNextUnlockable(currentLevel);
  }, [currentLevel]);

  if (!nextUnlock) return null;

  return (
    <div className={`flex items-center gap-2 text-xs ${className}`}>
      <span className="opacity-70">{nextUnlock.icon}</span>
      <span className="text-text-muted">Unlock: {nextUnlock.name}</span>
      <Lock size={12} className="text-text-muted/40" />
    </div>
  );
}
