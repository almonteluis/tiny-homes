import { memo, useEffect, useState } from 'react';
import { CheckCircle2, Circle, Lightbulb, Target, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScaffoldingStore } from '../../stores/scaffoldingStore';
import { useScaffoldedChallenge } from '../../hooks/useScaffoldedChallenge';

interface ObjectiveTrackerProps {
  className?: string;
}

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' | 'heavy' = 'light') => {
  if ('vibrate' in navigator) {
    const duration = type === 'light' ? 5 : type === 'medium' ? 15 : 25;
    navigator.vibrate(duration);
  }
};

export const ObjectiveTracker = memo(function ObjectiveTracker({
  className = '',
}: ObjectiveTrackerProps) {
  const activeChallenge = useScaffoldingStore((s) => s.getActiveChallenge());
  const activeSession = useScaffoldingStore((s) => s.activeSession);
  const abandonChallenge = useScaffoldingStore((s) => s.abandonChallenge);

  const { getChallengeSummary, hasActiveChallenge } = useScaffoldedChallenge();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showHintUsed, setShowHintUsed] = useState(false);

  const summary = getChallengeSummary();

  // Handle hint usage
  const handleUseHint = () => {
    if (!activeChallenge) return;
    const success = useScaffoldingStore((s) => s.useHint());
    if (success) {
      setShowHintUsed(true);
      triggerHaptic('light');
      setTimeout(() => setShowHintUsed(false), 1500);
    }
  };

  // Handle abandon
  const handleAbandon = () => {
    if (confirm('Are you sure you want to abandon this challenge?')) {
      abandonChallenge();
      triggerHaptic('medium');
    }
  };

  // Auto-collapse after completion
  useEffect(() => {
    if (summary && summary.completed === summary.total && summary.total > 0) {
      setTimeout(() => setIsCollapsed(true), 2000);
    }
  }, [summary]);

  if (!hasActiveChallenge || !activeChallenge || !activeSession) {
    return null;
  }

  const hintsRemaining = Math.max(0, activeChallenge.hintsAvailable - activeSession.hintsUsed);
  const total = summary?.total ?? 0;
  const completed = summary?.completed ?? 0;
  const allCompleted = completed === total && total > 0;
  const progressPercentage = summary ? summary.percentage : 0;

  // Get stage color
  const stageColors: Record<string, string> = {
    guided: 'from-blue-500 to-indigo-600',
    fading: 'from-amber-500 to-orange-600',
    independent: 'from-purple-500 to-violet-600',
  };

  const gradientClass = stageColors[activeChallenge.stage] || stageColors.guided;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className={`fixed top-4 right-4 z-40 ${className}`}
      >
        <div className="bg-[#F8F6F1]/95 backdrop-blur-md border border-white/50 rounded-2xl shadow-xl overflow-hidden min-w-[280px] max-w-[320px]">
          {/* Header */}
          <div
            className={`px-4 py-3 bg-gradient-to-r ${gradientClass} text-white flex items-center justify-between`}
          >
            <div className="flex items-center gap-2">
              <Target size={16} />
              <div>
                <div className="text-[8px] font-mono font-bold uppercase opacity-80">
                  {activeChallenge.stage}
                </div>
                <div className="text-sm font-display font-semibold truncate max-w-[180px]">
                  {activeChallenge.title}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                aria-label={isCollapsed ? 'Expand' : 'Collapse'}
              >
                <motion.span
                  animate={{ rotate: isCollapsed ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  ▼
                </motion.span>
              </button>
              <button
                onClick={handleAbandon}
                className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                aria-label="Abandon challenge"
              >
                <X size={12} />
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="px-4 pt-3 pb-2">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[8px] font-mono font-bold uppercase text-primary/40">
                Progress
              </span>
              <span className="text-[8px] font-mono text-primary/60">
                {summary?.completed ?? 0} / {summary?.total ?? 0}
              </span>
            </div>
            <div className="h-1.5 bg-primary/10 rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${gradientClass}`}
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Objectives list - collapsible */}
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ height: 'auto', opacity: 1 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-3 space-y-2">
                  {activeSession.currentObjectives.map((objective, index) => {
                    const isCompleted = objective.completed;
                    const currentValue = objective.currentValue ?? 0;

                    return (
                      <motion.div
                        key={objective.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                          isCompleted
                            ? 'bg-green-100/80'
                            : 'bg-primary/5'
                        }`}
                      >
                        <div
                          className={`flex-shrink-0 ${
                            isCompleted ? 'text-green-600' : 'text-primary/30'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 size={16} className="fill-green-600" />
                          ) : (
                            <Circle size={16} />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div
                            className={`text-xs font-medium truncate ${
                              isCompleted ? 'text-green-700' : 'text-primary/70'
                            }`}
                          >
                            {objective.description}
                          </div>
                          <div className="flex items-center justify-between mt-0.5">
                            <div className="flex-1 h-1 bg-primary/10 rounded-full overflow-hidden mr-2">
                              <motion.div
                                className={`h-full ${
                                  isCompleted
                                    ? 'bg-green-500'
                                    : `bg-gradient-to-r ${gradientClass}`
                                }`}
                                initial={{ width: 0 }}
                                animate={{
                                  width: `${Math.min(
                                    (currentValue / objective.targetValue) * 100,
                                    100
                                  )}%`,
                                }}
                                transition={{ duration: 0.3 }}
                              />
                            </div>
                            <span
                              className={`text-[10px] font-mono tabular-nums ${
                                isCompleted ? 'text-green-600' : 'text-primary/50'
                              }`}
                            >
                              {currentValue} / {objective.targetValue}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer - Hints */}
          <div className="px-4 py-2 bg-primary/5 border-t border-primary/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lightbulb
                size={14}
                className={hintsRemaining > 0 ? 'text-amber-500' : 'text-primary/30'}
              />
              <span className="text-[10px] font-medium text-primary/60">
                {hintsRemaining} hints remaining
              </span>
              {showHintUsed && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-[9px] font-bold text-amber-600"
                >
                  -1
                </motion.span>
              )}
            </div>
            {hintsRemaining > 0 && !isCollapsed && (
              <button
                onClick={handleUseHint}
                className="px-2 py-1 bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-medium rounded-lg transition-colors"
              >
                Use Hint
              </button>
            )}
          </div>

          {/* Completion banner */}
          <AnimatePresence>
            {allCompleted && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className={`bg-gradient-to-r ${gradientClass} px-4 py-2 text-white text-center`}
              >
                <div className="text-xs font-semibold flex items-center justify-center gap-2">
                  <CheckCircle2 size={14} className="fill-white" />
                  Challenge Complete!
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
});
