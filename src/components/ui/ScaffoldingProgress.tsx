import { memo, useEffect, useState } from 'react';
import { BookOpen, Grid3x3, Target, TrendingUp, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScaffoldingStore } from '../../stores/scaffoldingStore';
import { STAGE_CONFIG as _STAGE_CONFIG } from '../../constants/scaffoldedChallenges';
import { ScaffoldingStage } from '../../types/progression';

interface ScaffoldingProgressProps {
  className?: string;
  compact?: boolean;
}

const STAGE_ORDER: ScaffoldingStage[] = ['tutorial', 'guided', 'fading', 'independent'];

const STAGE_METADATA: Record<
  ScaffoldingStage,
  { icon: React.ReactNode; label: string; color: string; description: string }
> = {
  tutorial: {
    icon: <BookOpen size={14} />,
    label: 'Tutorial',
    color: '#10B981',
    description: 'Learn the basics',
  },
  guided: {
    icon: <BookOpen size={14} />,
    label: 'Guided',
    color: '#3B82F6',
    description: 'Practice with support',
  },
  fading: {
    icon: <Grid3x3 size={14} />,
    label: 'Fading',
    color: '#F59E0B',
    description: 'Building confidence',
  },
  independent: {
    icon: <Target size={14} />,
    label: 'Independent',
    color: '#8B5CF6',
    description: 'Mastery mode',
  },
};

export const ScaffoldingProgress = memo(function ScaffoldingProgress({
  className = '',
  compact = false,
}: ScaffoldingProgressProps) {
  const { progress, getChallengesByStage } = useScaffoldingStore();
  const [showTooltip, setShowTooltip] = useState(false);

  // Get challenges per stage
  const guidedChallenges = getChallengesByStage('guided');
  const fadingChallenges = getChallengesByStage('fading');
  const independentChallenges = getChallengesByStage('independent');

  // Calculate stage progress
  const guidedComplete = guidedChallenges.filter((c) => c.isCompleted).length;
  const fadingComplete = fadingChallenges.filter((c) => c.isCompleted).length;
  const independentComplete = independentChallenges.filter((c) => c.isCompleted).length;

  // Determine current stage index
  const currentStageIndex = STAGE_ORDER.indexOf(progress.currentStage);

  // Listen for stage unlock events
  useEffect(() => {
    const handleStageUnlock = (_event: CustomEvent<{ stage: ScaffoldingStage }>) => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 3000);
    };

    window.addEventListener('stage-unlocked' as any, handleStageUnlock);
    return () => window.removeEventListener('stage-unlocked' as any, handleStageUnlock);
  }, []);

  if (compact) {
    // Compact version - shows just current stage badge
    const currentStageMeta = STAGE_METADATA[progress.currentStage];
    const totalInStage = getChallengesByStage(progress.currentStage).length;
    const completedInStage = progress.challengesCompleted[progress.currentStage];

    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div
          className="px-2 py-1 rounded-lg flex items-center gap-1.5 text-white"
          style={{ backgroundColor: currentStageMeta.color }}
        >
          {currentStageMeta.icon}
          <span className="text-[9px] font-bold uppercase">{currentStageMeta.label}</span>
        </div>
        <div className="text-[9px] font-mono text-primary/50">
          {completedInStage}/{totalInStage}
        </div>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-[9px] font-bold text-accent"
          >
            New stage unlocked!
          </motion.div>
        )}
      </div>
    );
  }

  // Full version - shows progress through all stages
  return (
    <div
      className={`
        relative bg-[#F8F6F1]/95 backdrop-blur-sm
        border border-white/50
        rounded-2xl px-4 py-3
        shadow-lg
        transition-all duration-300
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className="text-primary/50" />
          <span className="text-[8px] font-mono font-bold uppercase text-primary/40">
            Learning Progress
          </span>
        </div>
        <div className="text-[9px] font-mono text-primary/50">
          {progress.overallProficiency}% proficient
        </div>
      </div>

      {/* Stage progression */}
      <div className="flex items-center gap-1.5 mb-3">
        {STAGE_ORDER.slice(1).map((stage, index) => {
          const stageIndex = STAGE_ORDER.indexOf(stage);
          const isUnlocked =
            stage === 'guided' ||
            (stage === 'fading' && progress.stageUnlocked.fading) ||
            (stage === 'independent' && progress.stageUnlocked.independent);
          const isCurrent = stage === progress.currentStage;
          const isPast = stageIndex < currentStageIndex;
          const meta = STAGE_METADATA[stage];

          // Get completion for this stage
          let completed = 0;
          let total = 0;
          if (stage === 'guided') {
            completed = guidedComplete;
            total = guidedChallenges.length;
          } else if (stage === 'fading') {
            completed = fadingComplete;
            total = fadingChallenges.length;
          } else if (stage === 'independent') {
            completed = independentComplete;
            total = independentChallenges.length;
          }

          return (
            <motion.div
              key={stage}
              className="flex-1 relative"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Connector line */}
              {index > 0 && (
                <div
                  className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full w-3 h-0.5 ${
                    isPast || isCurrent ? 'bg-primary/40' : 'bg-primary/10'
                  }`}
                  style={{ left: '-6px' }}
                />
              )}

              {/* Stage indicator */}
              <div
                className={`
                  relative p-2 rounded-xl border-2 transition-all duration-300
                  ${isUnlocked ? 'cursor-pointer hover:scale-105' : 'opacity-50'}
                  ${
                    isCurrent
                      ? 'border-primary bg-primary/10 shadow-md'
                      : isPast
                      ? 'border-primary/30 bg-primary/5'
                      : 'border-primary/10 bg-primary/5'
                  }
                `}
                style={
                  isCurrent
                    ? { borderColor: meta.color, backgroundColor: `${meta.color}15` }
                    : isPast
                    ? { borderColor: `${meta.color}40` }
                    : {}
                }
              >
                {/* Lock icon for locked stages */}
                {!isUnlocked && (
                  <div className="absolute top-1 right-1">
                    <Lock size={8} className="text-primary/30" />
                  </div>
                )}

                {/* Icon and label */}
                <div className="flex items-center gap-1.5 mb-1">
                  <div
                    className={`p-1 rounded-lg ${
                      isUnlocked ? 'text-white' : 'text-primary/30'
                    }`}
                    style={
                      isUnlocked ? { backgroundColor: meta.color } : { backgroundColor: `${meta.color}40` }
                    }
                  >
                    {meta.icon}
                  </div>
                  <div>
                    <div className="text-[9px] font-bold text-primary">{meta.label}</div>
                    <div className="text-[8px] text-primary/50">{meta.description}</div>
                  </div>
                </div>

                {/* Progress within stage */}
                {isUnlocked && total > 0 && (
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="flex-1 h-1 bg-primary/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: meta.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(completed / total) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                    <span className="text-[8px] font-mono text-primary/50">
                      {completed}/{total}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Proficiency bar to next stage */}
      {progress.currentStage !== 'independent' && (
        <div className="relative">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[8px] font-mono text-primary/40">
              Progress to next stage
            </span>
            <span className="text-[8px] font-mono text-primary/50">
              {progress.overallProficiency >= 70 ? (
                <span className="text-green-600 font-bold">Ready!</span>
              ) : (
                `${Math.round(progress.overallProficiency)}%`
              )}
            </span>
          </div>
          <div className="h-1.5 bg-primary/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-accent"
              initial={{ width: 0 }}
              animate={{
                width: `${Math.min(progress.overallProficiency, 100)}%`,
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      )}

      {/* Stage unlock notification */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-2 p-2 bg-accent/20 rounded-lg text-center"
          >
            <div className="text-[9px] font-bold text-accent flex items-center justify-center gap-1">
              <Target size={10} />
              New stage unlocked!
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
