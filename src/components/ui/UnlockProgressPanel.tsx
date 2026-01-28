import { useMemo } from 'react';
import { Lock, TrendingUp, Award, Flame, Home } from 'lucide-react';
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

  return (
    <div className={`bg-surface/95 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
            <Lock size={18} />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-primary">Next Unlock</h3>
            <p className="text-[10px] text-gray-500">Progress toward new items</p>
          </div>
        </div>
        <div
          className={`px-2 py-1 rounded-md text-xs font-medium ${
            isUnlocked
              ? 'bg-accent/20 text-accent'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          {isUnlocked ? 'Unlocked!' : `${current}/${required}`}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Progress bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-gray-700 flex items-center gap-1.5">
              {requirementIcons[nextUnlock.requirement.type]}
              {requirementLabels[nextUnlock.requirement.type]} {required}
            </span>
            <span className="text-xs text-gray-500">{Math.round(percentage)}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                isUnlocked
                  ? 'bg-gradient-to-r from-accent to-primary'
                  : 'bg-gradient-to-r from-primary/60 to-primary'
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Unlock preview */}
        <div className="bg-white/50 rounded-xl p-3 border border-white/50">
          <div className="flex items-center gap-3">
            {/* Icon */}
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                isUnlocked
                  ? 'bg-accent/20 text-accent'
                  : 'bg-gray-200 text-gray-400 grayscale'
              }`}
            >
              {nextUnlock.icon}
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-gray-800 truncate">{nextUnlock.name}</p>
              <p className="text-xs text-gray-500 line-clamp-1">{nextUnlock.description}</p>
            </div>

            {/* Lock indicator */}
            {isUnlocked ? (
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                <Award size={16} />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
                <Lock size={16} />
              </div>
            )}
          </div>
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
    <div className={`bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-white/50 ${className}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{nextUnlock.icon}</span>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-gray-700 truncate">{nextUnlock.name}</p>
          <p className="text-[10px] text-gray-500">
            {isUnlocked ? 'Unlocked!' : `Progress: ${Math.round(percentage)}%`}
          </p>
        </div>
        {!isUnlocked && <Lock size={14} className="text-gray-400 shrink-0" />}
      </div>
      <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            isUnlocked ? 'bg-accent' : 'bg-primary'
          }`}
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
      <span className="text-gray-600">Next: {nextUnlock.name}</span>
      <Lock size={12} className="text-gray-400" />
    </div>
  );
}
