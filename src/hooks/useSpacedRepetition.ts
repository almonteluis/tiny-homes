/**
 * Spaced Repetition Hook
 *
 * Implements the spaced repetition algorithm for mastery progression.
 * Handles review scheduling, interval calculations, and review history tracking.
 */

import { useCallback, useMemo } from 'react';
import { useMasteryStore } from '../stores/masteryStore';
import {
  REVIEW_INTERVALS,
  type MasteryStage,
  type MasteryConcept,
} from '../constants/masteryTopics';

/**
 * Review schedule information for a concept
 */
export interface ReviewSchedule {
  concept: MasteryConcept;
  currentStage: MasteryStage;
  lastReviewAt: number;
  nextReviewAt: number;
  daysUntilNextReview: number;
  isOverdue: boolean;
  overdueDays: number;
  reviewInterval: number; // Days in current interval
}

/**
 * Review session result
 */
export interface ReviewResult {
  concept: MasteryConcept;
  previousStage: MasteryStage;
  newStage: MasteryStage;
  stageAdvanced: boolean;
  accuracy: number;
  xpEarned: number;
  nextReviewDate: Date;
}

/**
 * Spaced repetition configuration
 */
export interface SpacedRepetitionConfig {
  // Minimum accuracy to maintain current stage
  maintenanceThreshold: number;

  // Minimum accuracy to advance to next stage
  advancementThreshold: number;

  // Accuracy below which stage decreases
  regressionThreshold: number;

  // Penalty multiplier for missed reviews (interval increases by this factor)
  missedReviewPenalty: number;

  // Bonus for early review (completing before due date)
  earlyReviewBonus: number;
}

/**
 * Default spaced repetition configuration
 */
const DEFAULT_CONFIG: SpacedRepetitionConfig = {
  maintenanceThreshold: 0.6, // 60% to stay at current stage
  advancementThreshold: 0.8, // 80% to advance (matches MASTERY_ACCURACY_THRESHOLD)
  regressionThreshold: 0.4, // Below 40%, drop back a stage
  missedReviewPenalty: 1.5, // Interval increases by 50% if review is late
  earlyReviewBonus: 0.8, // Interval reduces by 20% if reviewed early
};

/**
 * Calculate days between two timestamps
 */
function daysBetween(from: number, to: number): number {
  return Math.floor((to - from) / (24 * 60 * 60 * 1000));
}

/**
 * Calculate next review date using spaced repetition algorithm
 */
export function calculateNextReviewDate(
  currentStage: MasteryStage,
  lastReviewDate: Date,
  completedOnTime: boolean,
  config: SpacedRepetitionConfig = DEFAULT_CONFIG
): Date {
  const baseInterval = REVIEW_INTERVALS[currentStage];

  // Adjust interval based on timing
  let interval: number;
  if (completedOnTime) {
    interval = baseInterval;
  } else {
    // Apply penalty for late completion
    interval = baseInterval * config.missedReviewPenalty;
  }

  const nextReview = new Date(lastReviewDate);
  nextReview.setDate(nextReview.getDate() + Math.ceil(interval));

  return nextReview;
}

/**
 * Determine if a stage change should occur based on performance
 */
export function determineStageChange(
  currentStage: MasteryStage,
  accuracy: number,
  config: SpacedRepetitionConfig = DEFAULT_CONFIG
): MasteryStage {
  const stages: MasteryStage[] = ['introduced', 'practicing', 'applying', 'mastered'];
  const currentIndex = stages.indexOf(currentStage);

  if (accuracy < config.regressionThreshold && currentIndex > 0) {
    // Drop back a stage
    return stages[currentIndex - 1];
  }

  if (accuracy >= config.advancementThreshold && currentIndex < stages.length - 1) {
    // Advance to next stage
    return stages[currentIndex + 1];
  }

  // Stay at current stage
  return currentStage;
}

/**
 * Format review date for display
 */
export function formatReviewDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const daysDiff = daysBetween(now.getTime(), date.getTime());

  if (daysDiff === 0) return 'Today';
  if (daysDiff === 1) return 'Tomorrow';
  if (daysDiff === -1) return 'Yesterday';
  if (daysDiff < -1) return `${Math.abs(daysDiff)} days overdue`;
  if (daysDiff <= 7) return `In ${daysDiff} days`;
  return date.toLocaleDateString();
}

/**
 * Get stage color for UI display
 */
export function getStageColor(stage: MasteryStage): string {
  const colors = {
    'introduced': 'bg-blue-500',
    'practicing': 'bg-amber-500',
    'applying': 'bg-purple-500',
    'mastered': 'bg-emerald-500',
  };
  return colors[stage];
}

/**
 * Hook for spaced repetition functionality
 */
export function useSpacedRepetition(config: SpacedRepetitionConfig = DEFAULT_CONFIG) {
  const {
    conceptMasteries,
    updateMastery,
    initializeConcept,
    getDueForReview,
    isDueForReview,
    getConceptMastery,
    calculateNextReview,
    getConceptMasteryLevel,
  } = useMasteryStore();

  /**
   * Get all review schedules for initialized concepts
   */
  const reviewSchedules = useMemo((): ReviewSchedule[] => {
    const now = Date.now();

    return conceptMasteries.map((mastery) => {
      const daysUntilNextReview = daysBetween(now, mastery.nextReviewAt);
      const isOverdue = mastery.nextReviewAt < now;
      const overdueDays = isOverdue ? Math.abs(daysUntilNextReview) : 0;

      return {
        concept: mastery.concept,
        currentStage: mastery.stage,
        lastReviewAt: mastery.lastReviewAt,
        nextReviewAt: mastery.nextReviewAt,
        daysUntilNextReview: Math.max(0, daysUntilNextReview),
        isOverdue,
        overdueDays,
        reviewInterval: REVIEW_INTERVALS[mastery.stage],
      };
    });
  }, [conceptMasteries]);

  /**
   * Get concepts currently due for review
   */
  const dueConcepts = useMemo(() => {
    return getDueForReview();
  }, [conceptMasteries]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Get upcoming reviews (not yet due, sorted by soonest)
   */
  const upcomingReviews = useMemo((): ReviewSchedule[] => {
    const now = Date.now();
    return reviewSchedules
      .filter((schedule) => schedule.nextReviewAt > now)
      .sort((a, b) => a.nextReviewAt - b.nextReviewAt);
  }, [reviewSchedules]);

  /**
   * Get overdue reviews
   */
  const overdueReviews = useMemo((): ReviewSchedule[] => {
    return reviewSchedules.filter((schedule) => schedule.isOverdue);
  }, [reviewSchedules]);

  /**
   * Start a review session for a concept
   */
  const startReview = useCallback(
    (concept: MasteryConcept) => {
      const mastery = getConceptMastery(concept);
      if (!mastery) {
        initializeConcept(concept);
      }
      return getConceptMastery(concept);
    },
    [initializeConcept, getConceptMastery]
  );

  /**
   * Complete a review session and update mastery
   */
  const completeReview = useCallback(
    (concept: MasteryConcept, correct: number, total: number): ReviewResult => {
      const previousMastery = getConceptMastery(concept);
      const previousStage = previousMastery?.stage || 'introduced';

      const result = updateMastery(concept, correct, total);

      const accuracy = correct / total;

      return {
        concept,
        previousStage,
        newStage: result.newStage,
        stageAdvanced: result.stageAdvanced,
        accuracy,
        xpEarned: result.xpEarned,
        nextReviewDate: new Date(getConceptMastery(concept)?.nextReviewAt || Date.now()),
      };
    },
    [updateMastery, getConceptMastery]
  );

  /**
   * Get predicted mastery trajectory
   * Returns estimated completion dates for each remaining stage
   */
  const getMasteryTrajectory = useCallback(
    (concept: MasteryConcept): { stage: MasteryStage; estimatedDate: Date }[] => {
      const mastery = getConceptMastery(concept);
      if (!mastery) return [];

      const stages: MasteryStage[] = ['introduced', 'practicing', 'applying', 'mastered'];
      const currentIndex = stages.indexOf(mastery.stage);
      const trajectory: { stage: MasteryStage; estimatedDate: Date }[] = [];

      let currentDate = new Date(mastery.nextReviewAt);

      for (let i = currentIndex + 1; i < stages.length; i++) {
        const stage = stages[i];
        const interval = REVIEW_INTERVALS[stages[i - 1] as MasteryStage];
        currentDate = new Date(currentDate);
        currentDate.setDate(currentDate.getDate() + interval);
        trajectory.push({ stage, estimatedDate: currentDate });
      }

      return trajectory;
    },
    [getConceptMastery]
  );

  /**
   * Calculate study streak info
   */
  const studyStreak = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let streak = 0;
    let checkDate = new Date(today);

    // Check backwards from today for consecutive days with reviews
    for (let i = 0; i < 365; i++) {
      const dayStart = checkDate.getTime();
      const dayEnd = dayStart + 24 * 60 * 60 * 1000;

      const hasReviewOnDay = conceptMasteries.some(
        (m) => m.lastReviewAt >= dayStart && m.lastReviewAt < dayEnd
      );

      if (hasReviewOnDay) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (i === 0) {
        // No review today, check if yesterday had one
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    return { currentStreak: streak, lastStudyDate: checkDate };
  }, [conceptMasteries]);

  /**
   * Get optimal review order based on urgency and importance
   */
  const getOptimalReviewOrder = useCallback((): MasteryConcept[] => {
    const now = Date.now();

    // Sort by: overdue first, then by days until due, then by stage (earlier stages first)
    return [...conceptMasteries]
      .sort((a, b) => {
        const aOverdue = now - a.nextReviewAt;
        const bOverdue = now - b.nextReviewAt;

        // Overdue items come first
        if (aOverdue > 0 && bOverdue <= 0) return -1;
        if (bOverdue > 0 && aOverdue <= 0) return 1;

        // Among overdue, most overdue first
        if (aOverdue > 0 && bOverdue > 0) return bOverdue - aOverdue;

        // Among not due, sooner due first
        if (a.nextReviewAt < b.nextReviewAt) return -1;
        if (a.nextReviewAt > b.nextReviewAt) return 1;

        // Tiebreaker: earlier stage first (more important to practice)
        const stageOrder: MasteryStage[] = ['introduced', 'practicing', 'applying', 'mastered'];
        return stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage);
      })
      .map((m) => m.concept);
  }, [conceptMasteries]);

  return {
    // State
    conceptMasteries,
    reviewSchedules,
    dueConcepts,
    upcomingReviews,
    overdueReviews,
    studyStreak,

    // Actions
    startReview,
    completeReview,
    initializeConcept,
    isDueForReview,
    getConceptMastery,
    getConceptMasteryLevel,
    calculateNextReview,
    getMasteryTrajectory,
    getOptimalReviewOrder,

    // Config
    config,
  };
}
