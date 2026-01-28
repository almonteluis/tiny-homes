/**
 * Mastery Dashboard Component - Redesigned
 *
 * Visual display of mastery progress across all math concepts with exceptional visual quality.
 * Shows progress bars, due reviews, and overall mastery percentage.
 * Uses glassmorphism design matching the "Modern Ecological Architect" aesthetic.
 */

import { useMemo } from 'react';
import { Trophy, Clock, X, Brain, Sparkles, Target, Award, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMasteryStore, type ConceptMastery } from '../../stores/masteryStore';
import { useSpacedRepetition, formatReviewDate } from '../../hooks/useSpacedRepetition';
import {
  MASTERY_TOPICS,
  getMasteryStageInfo,
  type MasteryConcept,
  type MasteryStage,
} from '../../constants/masteryTopics';

interface MasteryDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

// Persuasive messaging for mastery system - Enhanced with motivational framing
const MASTERY_MESSAGES = {
  noData: {
    title: 'Start Your Mastery Journey',
    description: 'Complete challenges to begin tracking your progress',
    icon: 'seedling',
  },
  progress: {
    early: 'Great start! Every design makes you better.',
    midway: "You're halfway there! Keep pushing forward!",
    almost: 'So close to mastery! One final push!',
    mastered: 'Amazing work! You\'ve truly mastered this!',
  },
  review: {
    due: 'Time to review! Strengthen your memory now.',
    overdue: 'Review due now! Quick practice keeps it fresh.',
    upcoming: 'Review coming soon. Stay on top of your game!',
  },
};

// Stage progress indicator component
const StageProgressIndicator = ({
  currentStage,
  targetStage,
}: {
  currentStage: MasteryStage;
  targetStage: MasteryStage;
}) => {
  const stages: MasteryStage[] = ['introduced', 'practicing', 'applying', 'mastered'];
  const stageIndex = stages.indexOf(currentStage);

  return (
    <div className="flex items-center justify-between gap-1">
      {stages.map((stage, idx) => {
        const isComplete = idx <= stageIndex;
        const isCurrent = stage === currentStage;
        const isTarget = stage === targetStage && idx > stageIndex;

        return (
          <div key={stage} className="flex flex-col items-center gap-1">
            <div
              className={`
                w-6 h-6 rounded-full flex items-center justify-center text-[10px] transition-all duration-300
                ${isComplete
                  ? 'bg-gradient-to-br from-primary to-accent text-white shadow-md'
                  : isTarget
                    ? 'bg-accent/30 text-accent border-2 border-accent/50'
                    : 'bg-primary/10 text-primary/40 border border-primary/20'
                }
                ${isCurrent ? 'ring-2 ring-accent ring-offset-2' : ''}
              `}
            >
              {idx + 1}
            </div>
            <span className={`text-[8px] uppercase font-medium ${isComplete || isTarget ? 'text-primary' : 'text-text-muted/40'}`}>
              {stage.slice(0, 3)}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// Concept mastery card with improved visuals
const ConceptMasteryCard = ({
  topic,
  mastery,
  masteryLevel,
  stage,
  stageInfo,
  index,
}: {
  topic: (typeof MASTERY_TOPICS)[number];
  mastery: ConceptMastery | undefined;
  masteryLevel: number;
  stage: MasteryStage;
  stageInfo: ReturnType<typeof getMasteryStageInfo>;
  index: number;
}) => {
  const isOverdue = mastery && new Date(mastery.nextReviewAt) < new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`
        relative p-4 bg-white/50 rounded-2xl border-2 transition-all duration-300
        ${isOverdue
          ? 'border-accent/40 shadow-lg shadow-accent/10'
          : 'border-primary/10 hover:border-primary/20 hover:shadow-md'
        }
      `}
    >
      {/* Overdue indicator */}
      {isOverdue && (
        <div className="absolute -top-1 -right-1">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="px-2 py-1 bg-accent text-white text-[9px] font-bold rounded-full flex items-center gap-1"
          >
            <Clock size={8} />
            Due Now!
          </motion.div>
        </div>
      )}

      {/* Topic Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div
            className={`
              w-12 h-12 rounded-xl ${stageInfo.bgColor} flex items-center justify-center shadow-sm
              transition-all duration-300
              ${isOverdue ? 'animate-pulse-soft' : ''}
            `}
          >
            <span className="text-xl">{topic.icon}</span>
          </div>

          <div>
            <h3 className="font-display font-bold text-primary text-base">{topic.name}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-xs ${stageInfo.textColor} flex items-center gap-1`}>
                {stageInfo.icon}
                {stageInfo.name}
              </span>
              {mastery && mastery.streakDays >= 3 && (
                <span className="px-1.5 py-0.5 bg-accent/20 text-accent text-[9px] font-bold rounded-full flex items-center gap-0.5">
                  <Flame size={8} />
                  {mastery.streakDays}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Mastery Level */}
        <div className="text-right">
          <span className="text-xl font-display font-bold text-primary">{masteryLevel}%</span>
          {mastery && (
            <p className="text-[10px] text-text-muted/60">
              {mastery.reviewCount} review{mastery.reviewCount !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2.5 bg-primary/10 rounded-full overflow-hidden mb-3">
        {/* Grid pattern */}
        <div className="absolute inset-0 flex">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex-1 border-r border-primary/5" />
          ))}
        </div>

        {/* Animated fill */}
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out relative overflow-hidden ${
            masteryLevel >= 100 ? 'animate-pulse-glow' : ''
          }`}
          style={{
            width: `${Math.min(masteryLevel, 100)}%`,
            background: `linear-gradient(90deg, ${stageInfo.color} 0%, ${stageInfo.color}cc 100%)`,
          }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>
      </div>

      {/* Stage Progress */}
      <div className="mb-3">
        <StageProgressIndicator currentStage={stage} targetStage={'mastered'} />
      </div>

      {/* Next Review Date */}
      {mastery && (
        <div className={`
          flex items-center justify-between px-3 py-2 rounded-xl border
          ${isOverdue
            ? 'bg-accent/10 border-accent/30'
            : 'bg-primary/5 border-primary/10'
          }
        `}>
          <div className="flex items-center gap-2">
            <Clock size={14} className={isOverdue ? 'text-accent' : 'text-text-muted/50'} />
            <span className={`text-xs font-medium ${isOverdue ? 'text-accent' : 'text-text-muted/60'}`}>
              {isOverdue ? 'Overdue!' : 'Next review'}
            </span>
          </div>
          <span className={`text-xs font-medium ${isOverdue ? 'text-accent' : 'text-text-muted'}`}>
            {formatReviewDate(mastery.nextReviewAt)}
          </span>
        </div>
      )}
    </motion.div>
  );
};

export function MasteryDashboard({ isOpen, onClose }: MasteryDashboardProps) {
  const {
    conceptMasteries,
    dueConcepts,
    overdueReviews,
    getConceptMasteryLevel,
    getOptimalReviewOrder,
    studyStreak,
  } = useSpacedRepetition();

  const overallMastery = useMasteryStore((s) => s.getOverallMasteryPercentage());

  // Calculate stats
  const stats = useMemo(() => {
    const masteredCount = conceptMasteries.filter((m) => m.stage === 'mastered').length;
    const totalConcepts = MASTERY_TOPICS.length;
    const dueCount = dueConcepts.length;
    const overdueCount = overdueReviews.length;
    const averageAccuracy =
      conceptMasteries.length > 0
        ? conceptMasteries.reduce((sum, m) => {
            const acc = m.totalAttempts > 0 ? m.correctAnswers / m.totalAttempts : 0;
            return sum + acc;
          }, 0) / conceptMasteries.length
        : 0;

    return {
      masteredCount,
      totalConcepts,
      dueCount,
      overdueCount,
      averageAccuracy: Math.round(averageAccuracy * 100),
    };
  }, [conceptMasteries, dueConcepts, overdueReviews]);

  if (!isOpen) return null;

  const optimalOrder = getOptimalReviewOrder();

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="pointer-events-auto w-full max-w-2xl max-h-[85vh] flex flex-col"
        >
          <div className="bg-surface/95 backdrop-blur-md border-2 border-white/50 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-primary to-primary/80 text-white shrink-0 relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="w-full h-full" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                  backgroundSize: '16px 16px',
                }} />
              </div>

              <div className="relative flex items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Trophy size={28} className="text-white" />
                  </div>
                  {/* Animated glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-white/30 blur-xl"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl text-white">Mastery Dashboard</h3>
                  <p className="text-sm text-white/80">
                    {stats.masteredCount}/{stats.totalConcepts} Skills Mastered
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2.5 hover:bg-white/20 rounded-xl transition-all hover:scale-105 active:scale-95"
                aria-label="Close mastery dashboard"
              >
                <X size={22} className="text-white/70" />
              </button>
            </div>

            {/* Overall Progress */}
            <div className="px-6 py-5 bg-gradient-to-r from-primary/10 to-accent/10 border-b border-white/20">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-primary">Your Mastery Level</span>
                <span className="text-3xl font-display font-bold text-primary">{overallMastery}%</span>
              </div>

              {/* Main Progress Bar */}
              <div className="relative h-4 bg-white/30 rounded-full overflow-hidden shadow-inner mb-4">
                {/* Ticks */}
                <div className="absolute inset-0 flex">
                  {[...Array(25)].map((_, i) => (
                    <div key={i} className="flex-1 border-r border-white/30" />
                  ))}
                </div>

                {/* Animated fill */}
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out relative overflow-hidden"
                  style={{
                    width: `${overallMastery}%`,
                    background: 'linear-gradient(90deg, #2D5A3D 0%, #3D7A4D 50%, #C67B4E 100%)',
                  }}
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4">
                {/* Accuracy */}
                <div className="bg-white/50 rounded-2xl p-4 text-center border border-primary/10">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Target size={18} className="text-primary" />
                    <span className="text-2xl font-display font-bold text-primary">
                      {stats.averageAccuracy}%
                    </span>
                  </div>
                  <p className="text-xs text-text-muted">Accuracy</p>
                </div>

                {/* Study Streak */}
                <div className="bg-white/50 rounded-2xl p-4 text-center border border-primary/10">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Flame size={18} className="text-accent" />
                    <span className="text-2xl font-display font-bold text-accent">
                      {studyStreak.currentStreak}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted">Day Streak</p>
                </div>

                {/* Mastered */}
                <div className="bg-white/50 rounded-2xl p-4 text-center border border-primary/10">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Award size={18} className="text-primary" />
                    <span className="text-2xl font-display font-bold text-primary">
                      {stats.masteredCount}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted">Mastered</p>
                </div>
              </div>
            </div>

            {/* Due for Review Section - Loss aversion */}
            {(stats.dueCount > 0 || stats.overdueCount > 0) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`
                  px-6 py-4 border-b border-white/20
                  ${stats.overdueCount > 0 ? 'bg-accent/10' : 'bg-primary/5'}
                `}
              >
                <div className="flex items-center gap-3 mb-3">
                  {stats.overdueCount > 0 ? (
                    <>
                      <Clock size={20} className="text-accent" />
                      <h4 className="font-semibold text-accent">
                        Overdue Reviews ({stats.overdueCount})
                      </h4>
                    </>
                  ) : (
                    <>
                      <Clock size={20} className="text-primary" />
                      <h4 className="font-semibold text-primary">
                        Due for Review ({stats.dueCount})
                      </h4>
                    </>
                  )}
                </div>

                <div className="space-y-2">
                  {optimalOrder.slice(0, 4).map((conceptId: MasteryConcept) => {
                    const mastery = conceptMasteries.find((m) => m.concept === conceptId);
                    const topic = MASTERY_TOPICS.find((t) => t.id === conceptId);
                    if (!mastery || !topic) return null;

                    const isOverdue = new Date(mastery.nextReviewAt) < new Date();
                    const stageInfo = getMasteryStageInfo(mastery.stage);

                    return (
                      <div
                        key={conceptId}
                        className={`
                          flex items-center justify-between p-3 rounded-xl border-2 transition-all duration-200
                          ${isOverdue
                            ? 'bg-accent/20 border-accent/40'
                            : 'bg-white/50 border-primary/20 hover:border-primary/30'
                          }
                        `}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{topic.icon}</span>
                          <div>
                            <p className="font-medium text-sm text-primary">{topic.name}</p>
                            <p className="text-[10px] text-text-muted/60">
                              {stageInfo.name}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {isOverdue ? (
                            <span className="px-2 py-1 bg-accent text-white text-[10px] font-bold rounded-full">
                              Review Now
                            </span>
                          ) : (
                            <span className="text-[10px] text-text-muted">
                              {formatReviewDate(mastery.nextReviewAt)}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Motivational message */}
                <div className="mt-3 p-3 bg-primary/5 rounded-xl border border-primary/10">
                  <p className="text-xs text-text-muted/70 text-center">
                    {stats.overdueCount > 0
                      ? 'Quick reviews now save time later. Keep your progress!'
                      : 'Stay consistent! Reviews strengthen your learning.'
                    }
                  </p>
                </div>
              </motion.div>
            )}

            {/* Concepts Grid */}
            <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-primary flex items-center gap-2">
                  <Brain size={18} />
                  All Concepts
                </h4>
                <span className="text-xs text-text-muted/60">
                  {MASTERY_TOPICS.length} Total
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MASTERY_TOPICS.map((topic, index) => {
                  const mastery = conceptMasteries.find((m) => m.concept === topic.id);
                  const masteryLevel = mastery ? getConceptMasteryLevel(topic.id) : 0;
                  const stage = mastery?.stage || 'introduced';
                  const stageInfo = getMasteryStageInfo(stage);

                  return (
                    <ConceptMasteryCard
                      key={topic.id}
                      topic={topic}
                      mastery={mastery}
                      masteryLevel={masteryLevel}
                      stage={stage}
                      stageInfo={stageInfo}
                      index={index}
                    />
                  );
                })}
              </div>

              {/* Empty State */}
              {conceptMasteries.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 mx-auto rounded-full bg-primary/5 flex items-center justify-center mb-4">
                    <Brain size={40} className="text-primary/20" />
                  </div>
                  <h3 className="text-lg font-display text-primary mb-2">
                    {MASTERY_MESSAGES.noData.title}
                  </h3>
                  <p className="text-sm text-text-muted mb-4 max-w-[250px] mx-auto">
                    {MASTERY_MESSAGES.noData.description}
                  </p>
                  <button
                    onClick={onClose}
                    className="px-6 py-3 bg-primary text-white rounded-xl font-sans font-semibold hover:bg-primary/90 transition-all"
                  >
                    Begin Learning Now
                  </button>
                </motion.div>
              )}
            </div>

            {/* Footer with motivational message */}
            <div className="px-6 py-4 bg-primary/5 border-t border-white/20 shrink-0">
              <div className="flex items-center justify-center gap-2 text-xs text-text-muted/60">
                <Sparkles size={14} className="text-accent" />
                <span>
                  {stats.masteredCount === 0
                    ? 'Every expert started as a beginner. Begin today!'
                    : stats.masteredCount < stats.totalConcepts / 2
                      ? MASTERY_MESSAGES.progress.early
                      : stats.masteredCount < stats.totalConcepts
                        ? MASTERY_MESSAGES.progress.midway
                        : MASTERY_MESSAGES.progress.mastered
                  }
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

/**
 * Compact Mastery Badge for display in other components
 */
export interface MasteryBadgeProps {
  concept: MasteryConcept;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function MasteryBadge({ concept, showLabel = true, size = 'md' }: MasteryBadgeProps) {
  const mastery = useMasteryStore((s) => s.getConceptMastery(concept));
  const masteryLevel = useMasteryStore((s) => s.getConceptMasteryLevel(concept));

  const topic = MASTERY_TOPICS.find((t) => t.id === concept);
  const stage = mastery?.stage || 'introduced';
  const stageInfo = getMasteryStageInfo(stage);

  const sizeClasses = {
    sm: { container: 'w-8 h-8', icon: 'text-sm', label: 'text-[10px]' },
    md: { container: 'w-10 h-10', icon: 'text-base', label: 'text-xs' },
    lg: { container: 'w-12 h-12', icon: 'text-lg', label: 'text-sm' },
  }[size];

  if (!topic) return null;

  return (
    <div className="flex items-center gap-2">
      <div
        className={`
          ${sizeClasses.container} rounded-full flex items-center justify-center border-2 transition-all duration-300
          ${stageInfo.bgColor} ${mastery && new Date(mastery.nextReviewAt) < new Date() ? 'border-accent animate-pulse-soft' : 'border-transparent'}
        `}
        title={`${topic.name}: ${stageInfo.name} (${masteryLevel}%)`}
      >
        <span className={sizeClasses.icon}>{topic.icon}</span>
      </div>
      {showLabel && (
        <span className={`${sizeClasses.label} font-medium text-primary`}>
          {topic.name}
        </span>
      )}
    </div>
  );
}

/**
 * Mastery Progress Bar Component
 */
export interface MasteryProgressBarProps {
  concept: MasteryConcept;
  width?: number;
}

export function MasteryProgressBar({ concept, width }: MasteryProgressBarProps) {
  const masteryLevel = useMasteryStore((s) => s.getConceptMasteryLevel(concept));
  const mastery = useMasteryStore((s) => s.getConceptMastery(concept));
  const stage = mastery?.stage || 'introduced';
  const stageInfo = getMasteryStageInfo(stage);

  const style = width !== undefined ? { width: `${width}px` } : {};

  return (
    <div className="flex items-center gap-2" style={style}>
      <div className="flex-1 h-2 bg-primary/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            masteryLevel >= 100 ? 'animate-pulse-glow' : ''
          }`}
          style={{
            width: `${masteryLevel}%`,
            background: `linear-gradient(90deg, ${stageInfo.color} 0%, ${stageInfo.color}cc 100%)`,
          }}
        />
      </div>
      <span className="text-xs font-medium text-primary min-w-[3rem] text-right">
        {masteryLevel}%
      </span>
    </div>
  );
}
