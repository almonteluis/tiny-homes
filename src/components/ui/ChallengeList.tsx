import { memo } from 'react';
import {
  BookOpen,
  Grid3x3,
  Target,
  Lock,
  Play,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  X,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useScaffoldingStore } from '../../stores/scaffoldingStore';
import { STAGE_CONFIG as _STAGE_CONFIG } from '../../constants/scaffoldedChallenges';
import { ScaffoldingStage } from '../../types/progression';

interface ChallengeListProps {
  className?: string;
  onSelectChallenge?: (challengeId: string) => void;
  onClose?: () => void;
}

const STAGE_ORDER: ScaffoldingStage[] = ['guided', 'fading', 'independent'];

const STAGE_METADATA: Record<
  ScaffoldingStage,
  { icon: React.ReactNode; label: string; color: string; gradient: string }
> = {
  tutorial: {
    icon: <BookOpen size={16} />,
    label: 'Tutorial',
    color: '#10B981',
    gradient: 'from-emerald-500 to-green-600',
  },
  guided: {
    icon: <BookOpen size={16} />,
    label: 'Guided Practice',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-600',
  },
  fading: {
    icon: <Grid3x3 size={16} />,
    label: 'Fading Support',
    color: '#F59E0B',
    gradient: 'from-amber-500 to-orange-600',
  },
  independent: {
    icon: <Target size={16} />,
    label: 'Independent Mastery',
    color: '#8B5CF6',
    gradient: 'from-purple-500 to-violet-600',
  },
};

const DIFFICULTY_COLORS: Record<string, string> = {
  easy: 'bg-green-100 text-green-700',
  medium: 'bg-amber-100 text-amber-700',
  hard: 'bg-orange-100 text-orange-700',
  expert: 'bg-red-100 text-red-700',
};

export const ChallengeList = memo(function ChallengeList({
  className = '',
  onSelectChallenge,
  onClose,
}: ChallengeListProps) {
  const { challenges, startChallenge } = useScaffoldingStore();

  const handleStartChallenge = (challengeId: string) => {
    const success = startChallenge(challengeId);
    if (success) {
      onSelectChallenge?.(challengeId);
    }
  };

  return (
    <div className={`bg-[#F8F6F1]/95 backdrop-blur-md border border-white/50 rounded-[2rem] shadow-xl ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-primary/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-display font-semibold text-primary">
              Challenge Library
            </h2>
            <p className="text-sm text-primary/60 mt-1">
              Master skills through scaffolded progression
            </p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors"
            >
              <X size={16} className="text-primary/50" />
            </button>
          )}
        </div>
      </div>

      {/* Challenge list by stage */}
      <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
        {STAGE_ORDER.map((stage, stageIndex) => {
          const stageChallenges = challenges.filter((c) => c.stage === stage);
          const completedInStage = stageChallenges.filter((c) => c.isCompleted).length;
          const isStageUnlocked =
            stage === 'guided' ||
            (stage === 'fading' &&
              useScaffoldingStore.getState().progress.stageUnlocked.fading) ||
            (stage === 'independent' &&
              useScaffoldingStore.getState().progress.stageUnlocked.independent);
          const meta = STAGE_METADATA[stage];

          return (
            <div key={stage}>
              {/* Stage header */}
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`p-2 rounded-xl ${
                    isStageUnlocked ? 'text-white' : 'text-primary/30'
                  }`}
                  style={
                    isStageUnlocked
                      ? { backgroundColor: meta.color }
                      : { backgroundColor: `${meta.color}40` }
                  }
                >
                  {meta.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-display font-semibold text-primary">
                      {meta.label}
                    </h3>
                    {!isStageUnlocked && <Lock size={12} className="text-primary/30" />}
                  </div>
                  <p className="text-[10px] text-primary/50">
                    {completedInStage} / {stageChallenges.length} completed
                  </p>
                </div>
                {/* Progress bar */}
                {isStageUnlocked && stageChallenges.length > 0 && (
                  <div className="w-20 h-1.5 bg-primary/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: meta.color }}
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(completedInStage / stageChallenges.length) * 100}%`,
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Challenge cards */}
              <div className="grid gap-2">
                {stageChallenges.map((challenge, index) => {
                  const canStart = !challenge.isLocked && !challenge.isInProgress;
                  const isCompleted = challenge.isCompleted;

                  return (
                    <motion.div
                      key={challenge.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: stageIndex * 0.1 + index * 0.05 }}
                      className={`
                        relative p-3 rounded-xl border-2 transition-all duration-200
                        ${
                          challenge.isLocked
                            ? 'border-primary/10 bg-primary/5 opacity-60'
                            : isCompleted
                            ? 'border-green-200 bg-green-50/50'
                            : canStart
                            ? 'border-primary/20 bg-primary/5 hover:border-primary/40 hover:bg-primary/10 cursor-pointer'
                            : 'border-amber-200 bg-amber-50/50'
                        }
                      `}
                      onClick={() => canStart && handleStartChallenge(challenge.id)}
                    >
                      {/* Lock overlay */}
                      {challenge.isLocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/5 rounded-xl">
                          <Lock size={16} className="text-primary/30" />
                        </div>
                      )}

                      <div className="flex items-start gap-3">
                        {/* Status icon */}
                        <div className="flex-shrink-0 mt-0.5">
                          {isCompleted ? (
                            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                              <CheckCircle2 size={14} className="text-white fill-white" />
                            </div>
                          ) : challenge.isInProgress ? (
                            <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center">
                              <RotateCcw size={14} className="text-white" />
                            </div>
                          ) : challenge.isLocked ? (
                            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                              <Lock size={14} className="text-primary/30" />
                            </div>
                          ) : (
                            <div
                              className="w-6 h-6 rounded-full bg-gradient-to-br flex items-center justify-center"
                              style={{
                                background: `linear-gradient(135deg, ${meta.color}, ${meta.color}99)`,
                              }}
                            >
                              <Play size={12} className="text-white fill-white ml-0.5" />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-medium text-primary truncate">
                              {challenge.title}
                            </h4>
                            <span
                              className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${DIFFICULTY_COLORS[challenge.difficulty]}`}
                            >
                              {challenge.difficulty}
                            </span>
                          </div>
                          <p className="text-[11px] text-primary/60 line-clamp-2">
                            {challenge.description}
                          </p>

                          {/* Objectives preview */}
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-[9px] text-primary/40">
                              {challenge.objectives.length} objectives
                            </span>
                            <span className="text-primary/20">•</span>
                            <span className="text-[9px] text-primary/40">
                              {challenge.xpReward} XP
                            </span>
                            {challenge.hintsAvailable > 0 && (
                              <>
                                <span className="text-primary/20">•</span>
                                <span className="text-[9px] text-amber-600">
                                  {challenge.hintsAvailable} hints
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Best proficiency badge */}
                        {isCompleted && challenge.bestProficiency !== undefined && (
                          <div className="flex-shrink-0">
                            <div
                              className="px-2 py-1 rounded-lg bg-green-100 text-green-700 text-[9px] font-bold"
                            >
                              {challenge.bestProficiency}%
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer info */}
      <div className="p-4 border-t border-primary/10 bg-primary/5 rounded-b-[2rem]">
        <div className="flex items-center gap-2 text-[10px] text-primary/50">
          <Sparkles size={12} className="text-amber-500" />
          <span>
            Complete challenges with 70%+ proficiency to unlock the next stage
          </span>
        </div>
      </div>
    </div>
  );
});
