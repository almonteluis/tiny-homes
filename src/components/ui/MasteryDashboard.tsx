/**
 * Mastery Dashboard Component
 *
 * Visual display of mastery progress across all math concepts.
 * Shows progress bars, due reviews, and overall mastery percentage.
 * Uses glassmorphism design matching the app's aesthetic.
 */

import { useMemo } from 'react';
import { Trophy, Clock, TrendingUp, CheckCircle2, XCircle } from 'lucide-react';
import { useMasteryStore } from '../../stores/masteryStore';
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
    <div className="absolute top-1/2 right-20 -translate-y-1/2 w-96 bg-surface/95 backdrop-blur-md rounded-[2rem] shadow-xl overflow-hidden z-30 max-h-[85vh] overflow-y-auto border border-white/50">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-primary to-primary/80 text-white sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Trophy size={24} className="text-white" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-lg">Mastery</h3>
            <p className="text-xs text-white/80">
              {stats.masteredCount}/{stats.totalConcepts} Mastered
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          aria-label="Close mastery dashboard"
        >
          <XCircle size={20} className="text-white" />
        </button>
      </div>

      {/* Overall Progress */}
      <div className="px-6 py-4 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-primary">Overall Mastery</span>
          <span className="text-lg font-bold text-primary">{overallMastery}%</span>
        </div>
        <div className="relative h-3 bg-white/30 rounded-full overflow-hidden shadow-inner">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out"
            style={{ width: `${overallMastery}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-3 text-xs">
          <div className="flex items-center gap-1.5 text-primary">
            <TrendingUp size={14} />
            <span>{stats.averageAccuracy}% Avg Accuracy</span>
          </div>
          <div className="flex items-center gap-1.5 text-primary">
            <Clock size={14} />
            <span>{studyStreak.currentStreak} Day Streak</span>
          </div>
        </div>
      </div>

      {/* Due for Review Section */}
      {(stats.dueCount > 0 || stats.overdueCount > 0) && (
        <div className="px-6 py-4 bg-accent/10 border-b border-accent/20">
          <div className="flex items-center gap-2 mb-3">
            <Clock size={18} className="text-accent" />
            <h4 className="font-semibold text-accent">
              {stats.overdueCount > 0 ? `Overdue Reviews (${stats.overdueCount})` : 'Due for Review'}
            </h4>
          </div>
          <div className="space-y-2">
            {optimalOrder.slice(0, 5).map((conceptId) => {
              const mastery = conceptMasteries.find((m) => m.concept === conceptId);
              const topic = MASTERY_TOPICS.find((t) => t.id === conceptId);
              if (!mastery || !topic) return null;

              const isOverdue = new Date(mastery.nextReviewAt) < new Date();
              const stageInfo = getMasteryStageInfo(mastery.stage);

              return (
                <div
                  key={conceptId}
                  className={`flex items-center justify-between p-3 rounded-xl ${
                    isOverdue ? 'bg-accent/20 border border-accent/30' : 'bg-white/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{topic.icon}</span>
                    <div>
                      <p className="font-medium text-sm text-primary">{topic.name}</p>
                      <p className="text-xs text-text-muted">{stageInfo.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        isOverdue ? 'bg-accent text-white' : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {isOverdue ? 'Overdue' : 'Due'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Concepts Grid */}
      <div className="p-6">
        <h4 className="font-semibold text-primary mb-4 flex items-center gap-2">
          <CheckCircle2 size={18} />
          All Concepts
        </h4>
        <div className="space-y-4">
          {MASTERY_TOPICS.map((topic) => {
            const mastery = conceptMasteries.find((m) => m.concept === topic.id);
            const masteryLevel = mastery ? getConceptMasteryLevel(topic.id) : 0;
            const stage = mastery?.stage || 'introduced';
            const stageInfo = getMasteryStageInfo(stage);

            return (
              <div
                key={topic.id}
                className="p-4 bg-white/50 rounded-2xl border border-primary/10 hover:border-primary/30 transition-colors"
              >
                {/* Topic Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full ${stageInfo.bgColor} flex items-center justify-center`}
                    >
                      <span className="text-xl">{topic.icon}</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-primary text-sm">{topic.name}</h5>
                      <p className={`text-xs ${stageInfo.textColor} flex items-center gap-1`}>
                        <span>{stageInfo.icon}</span>
                        {stageInfo.name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-primary">{masteryLevel}%</span>
                    {mastery && (
                      <p className="text-[10px] text-text-muted">
                        {mastery.reviewCount} reviews
                      </p>
                    )}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-2 bg-primary/10 rounded-full overflow-hidden mb-2">
                  <div
                    className={`absolute top-0 left-0 h-full bg-gradient-to-r ${stageInfo.color} transition-all duration-500 ease-out`}
                    style={{ width: `${masteryLevel}%` }}
                  />
                </div>

                {/* Stage Progress Indicators */}
                <div className="flex items-center justify-between mt-3">
                  {(['introduced', 'practicing', 'applying', 'mastered'] as MasteryStage[]).map(
                    (s, idx) => {
                      const stageOrder = ['introduced', 'practicing', 'applying', 'mastered'] as MasteryStage[];
                      const isComplete = stageOrder.indexOf(s) <= stageOrder.indexOf(stage);
                      const isCurrent = s === stage;

                      return (
                        <div key={s} className="flex flex-col items-center gap-1">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] transition-all ${
                              isComplete
                                ? `bg-primary text-white`
                                : 'bg-primary/10 text-primary/40'
                            } ${isCurrent ? 'ring-2 ring-accent ring-offset-2' : ''}`}
                          >
                            {idx + 1}
                          </div>
                          <span className={`text-[8px] uppercase ${isComplete ? 'text-primary' : 'text-primary/40'}`}>
                            {s.slice(0, 4)}
                          </span>
                        </div>
                      );
                    }
                  )}
                </div>

                {/* Next Review Date */}
                {mastery && (
                  <div className="mt-3 pt-3 border-t border-primary/10 flex items-center justify-between">
                    <span className="text-xs text-text-muted">Next review</span>
                    <span className="text-xs font-medium text-primary">
                      {formatReviewDate(mastery.nextReviewAt)}
                    </span>
                  </div>
                )}

                {/* Streak Info */}
                {mastery && mastery.streakDays > 0 && (
                  <div className="mt-2 flex items-center gap-1">
                    <TrendingUp size={12} className="text-accent" />
                    <span className="text-xs text-accent">
                      {mastery.streakDays} review streak
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Empty State */}
          {conceptMasteries.length === 0 && (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">🌱</div>
              <p className="text-sm text-text-muted mb-1">No mastery data yet</p>
              <p className="text-xs text-text-muted">
                Complete challenges to start tracking your progress
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Help */}
      <div className="px-6 py-4 bg-primary/5 border-t border-primary/10 text-xs text-text-muted">
        <p className="flex items-center gap-2">
          <Trophy size={14} className="text-primary" />
          Complete reviews on time to progress through mastery stages and earn bonus XP
        </p>
      </div>
    </div>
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
        className={`${sizeClasses.container} rounded-full ${stageInfo.bgColor} flex items-center justify-center border-2 ${mastery && new Date(mastery.nextReviewAt) < new Date() ? 'border-accent' : 'border-transparent'}`}
        title={`${topic.name}: ${stageInfo.name} (${masteryLevel}%)`}
      >
        <span className={sizeClasses.icon}>{topic.icon}</span>
      </div>
      {showLabel && (
        <span className={sizeClasses.label + ' font-medium text-primary'}>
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
  width?: number; // Width in pixels, or full width if not specified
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
          className={`h-full bg-gradient-to-r ${stageInfo.color} transition-all duration-500`}
          style={{ width: `${masteryLevel}%` }}
        />
      </div>
      <span className="text-xs font-medium text-primary min-w-[3rem] text-right">
        {masteryLevel}%
      </span>
    </div>
  );
}
