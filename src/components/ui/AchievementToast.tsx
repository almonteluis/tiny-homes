import { useState, useEffect } from 'react';
import { Trophy, X } from 'lucide-react';
import type { Achievement } from '../../stores/achievementStore';

interface AchievementToastProps {
  achievement: Achievement;
  onClose: () => void;
}

export function AchievementToast({ achievement, onClose }: AchievementToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Auto-hide after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for fade out
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-24 right-6 z-50 animate-in slide-in-from-right">
      <div className="bg-gradient-to-r from-primary to-accent text-white rounded-2xl shadow-2xl p-4 flex items-start gap-4 max-w-sm">
        {/* Icon */}
        <div className="relative">
          <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl shadow-inner">
            {achievement.icon}
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-accent/30 blur-xl -z-10" />
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h4 className="font-bold text-lg mb-0.5">Achievement Unlocked!</h4>
              <div className="text-sm font-medium text-white/90">{achievement.name}</div>
            </div>
            <button
              onClick={() => {
                setIsVisible(false);
                setTimeout(onClose, 300);
              }}
              className="text-white/60 hover:text-white transition-colors"
              aria-label="Close achievement notification"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <p className="text-xs text-white/80">{achievement.description}</p>
        </div>

        {/* Trophy icon decoration */}
        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
          <Trophy size={16} className="text-white/80" />
        </div>
      </div>

      {/* Confetti effect could go here */}
    </div>
  );
}
