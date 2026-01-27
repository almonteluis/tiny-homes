import { useState } from 'react';
import { Trophy, X } from 'lucide-react';
import { useAchievementStore } from '../../stores/achievementStore';

interface AchievementPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AchievementPanel({ isOpen, onClose }: AchievementPanelProps) {
  const { achievements } = useAchievementStore();
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  if (!isOpen) return null;

  const filteredAchievements = achievements.filter((a) => {
    if (filter === 'all') return true;
    if (filter === 'unlocked') return a.unlocked;
    if (filter === 'locked') return !a.unlocked;
    return true;
  });

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const progressPercent = Math.round((unlockedCount / achievements.length) * 100);

  return (
    <div className="absolute top-1/2 right-20 -translate-y-1/2 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden z-30 animate-fade-in max-h-[85vh] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 bg-primary text-white sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center" aria-hidden="true">
            <Trophy size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold">Achievements</h3>
            <p className="text-xs text-white/80">{unlockedCount}/{achievements.length} Unlocked</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
          aria-label="Close achievements panel"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="px-5 py-3 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="relative h-2 bg-white/30 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-primary font-medium mt-1">{progressPercent}% Complete</p>
      </div>

      {/* Filter Buttons */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-primary/10" role="tablist" aria-label="Achievement filters">
        {(['all', 'unlocked', 'locked'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-label={`Show ${f} achievements`}
            aria-pressed={filter === f}
            role="tab"
            className={`
              px-4 py-1.5 rounded-lg text-xs font-medium uppercase tracking-wide transition-all
              ${filter === f
                ? 'bg-primary text-white'
                : 'bg-primary/10 text-primary hover:bg-primary/20'
              }
            `}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Achievements Grid */}
      <div className="p-5 grid grid-cols-2 gap-3">
        {filteredAchievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`
              relative p-4 rounded-xl border-2 transition-all
              ${achievement.unlocked
                ? 'bg-gradient-to-br from-primary/5 to-accent/5 border-primary/30'
                : 'bg-gray-50 border-gray-200 opacity-60'
              }
            `}
          >
            {/* Status Badge */}
            {achievement.unlocked && (
              <div className="absolute top-2 right-2">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <Trophy size={12} className="text-white" />
                </div>
              </div>
            )}

            {/* Icon */}
            <div className={`
              text-4xl mb-2
              ${achievement.unlocked ? '' : 'grayscale opacity-40'}
            `}>
              {achievement.icon}
            </div>

            {/* Name & Description */}
            <div>
              <h4 className="font-semibold text-sm text-primary mb-1">
                {achievement.name}
              </h4>
              <p className={`
                text-xs leading-relaxed
                ${achievement.unlocked ? 'text-text-muted' : 'text-gray-400'}
              `}>
                {achievement.description}
              </p>
            </div>

            {/* Progress Bar (for achievements with progress) */}
            {achievement.progress !== undefined && achievement.maxProgress !== undefined && (
              <div className="mt-3">
                <div className="relative h-1.5 bg-primary/20 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-full bg-primary transition-all duration-300"
                    style={{ width: `${Math.min((achievement.progress / achievement.maxProgress) * 100, 100)}%` }}
                  />
                </div>
                <p className="text-[10px] text-text-muted mt-1">
                  {Math.min(achievement.progress, achievement.maxProgress)} / {achievement.maxProgress}
                </p>
              </div>
            )}

            {/* Unlocked Date */}
            {achievement.unlocked && achievement.unlockedAt && (
              <p className="text-[10px] text-text-muted mt-2">
                Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Help Text */}
      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 text-xs text-text-muted">
        Complete challenges and design efficiently to unlock achievements
      </div>
    </div>
  );
}
