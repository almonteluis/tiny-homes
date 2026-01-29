/**
 * Mastery Store
 *
 * Tracks mastery progress per math concept with spaced repetition scheduling.
 * Uses Zustand for state management with localStorage persistence.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MasteryStage, MasteryConcept } from '../constants/masteryTopics';
import {
  REVIEW_INTERVALS,
  MASTERY_ACCURACY_THRESHOLD,
  REVIEW_BONUS_XP,
} from '../constants/masteryTopics';

/**
 * Review history entry for tracking practice sessions
 */
export interface ReviewEntry {
  date: number;
  concept: MasteryConcept;
  stage: MasteryStage;
  correct: number;
  total: number;
  accuracy: number;
  stageAdvanced: boolean;
}

/**
 * Mastery progress for a single concept
 */
export interface ConceptMastery {
  concept: MasteryConcept;
  stage: MasteryStage;
  introducedAt: number; // Timestamp when first encountered
  lastReviewAt: number; // Timestamp of last review
  nextReviewAt: number; // Timestamp when next review is due
  reviewCount: number;
  correctAnswers: number;
  totalAttempts: number;
  streakDays: number; // Current streak of consecutive successful reviews
  bestStreak: number;
}

/**
 * Full mastery state
 */
interface MasteryState {
  conceptMasteries: ConceptMastery[];
  reviewHistory: ReviewEntry[];
  totalReviewsCompleted: number;
}

/**
 * Mastery store actions
 */
interface MasteryStore extends MasteryState {
  // Initialize a concept at the introduced stage
  initializeConcept: (concept: MasteryConcept) => void;

  // Update mastery after completing a challenge
  updateMastery: (
    concept: MasteryConcept,
    correct: number,
    total: number
  ) => { stageAdvanced: boolean; newStage: MasteryStage; xpEarned: number };

  // Get concepts due for review
  getDueForReview: () => ConceptMastery[];

  // Get mastery data for a specific concept
  getConceptMastery: (concept: MasteryConcept) => ConceptMastery | undefined;

  // Calculate next review date based on stage
  calculateNextReview: (concept: MasteryConcept, stage: MasteryStage) => number;

  // Check if a concept is due for review
  isDueForReview: (concept: MasteryConcept) => boolean;

  // Get overall mastery percentage across all concepts
  getOverallMasteryPercentage: () => number;

  // Get mastery level for a specific concept (0-100)
  getConceptMasteryLevel: (concept: MasteryConcept) => number;

  // Reset all mastery progress
  resetMastery: () => void;

  // Manually set stage (for testing)
  setStage: (concept: MasteryConcept, stage: MasteryStage) => void;
}

/**
 * Calculate mastery level (0-100) for a concept based on stage and performance
 */
function calculateMasteryLevel(mastery: ConceptMastery): number {
  const stageValues: Record<MasteryStage, number> = {
    'introduced': 25,
    'practicing': 50,
    'applying': 75,
    'mastered': 100,
  };

  const baseValue = stageValues[mastery.stage];

  // Adjust based on accuracy within the stage
  if (mastery.totalAttempts > 0) {
    const accuracy = mastery.correctAnswers / mastery.totalAttempts;
    const accuracyBonus = (accuracy - MASTERY_ACCURACY_THRESHOLD) * 20; // +/- 10% based on accuracy
    return Math.max(0, Math.min(100, baseValue + accuracyBonus));
  }

  return baseValue;
}

/**
 * Create the mastery store
 */
export const useMasteryStore = create<MasteryStore>()(
  persist(
    (set, get) => ({
      conceptMasteries: [],
      reviewHistory: [],
      totalReviewsCompleted: 0,

      initializeConcept: (concept: MasteryConcept) => {
        const state = get();
        const existing = state.conceptMasteries.find((m) => m.concept === concept);

        if (existing) return; // Already initialized

        const newMastery: ConceptMastery = {
          concept,
          stage: 'introduced',
          introducedAt: Date.now(),
          lastReviewAt: Date.now(),
          nextReviewAt: Date.now() + REVIEW_INTERVALS.introduced * 24 * 60 * 60 * 1000,
          reviewCount: 0,
          correctAnswers: 0,
          totalAttempts: 0,
          streakDays: 0,
          bestStreak: 0,
        };

        set({
          conceptMasteries: [...state.conceptMasteries, newMastery],
        });
      },

      updateMastery: (concept: MasteryConcept, correct: number, total: number) => {
        const state = get();
        const masteryIndex = state.conceptMasteries.findIndex((m) => m.concept === concept);

        if (masteryIndex === -1) {
          // Initialize if not exists
          get().initializeConcept(concept);
          return get().updateMastery(concept, correct, total);
        }

        const mastery = state.conceptMasteries[masteryIndex];
        const accuracy = correct / total;
        const stages: MasteryStage[] = ['introduced', 'practicing', 'applying', 'mastered'];
        const currentStageIndex = stages.indexOf(mastery.stage);

        // Determine if stage should advance
        const meetsThreshold = accuracy >= MASTERY_ACCURACY_THRESHOLD;
        const isDue = Date.now() >= mastery.nextReviewAt;

        let newStage: MasteryStage = mastery.stage;
        let stageAdvanced = false;

        if (meetsThreshold && isDue && currentStageIndex < stages.length - 1) {
          newStage = stages[currentStageIndex + 1];
          stageAdvanced = true;
        } else if (!meetsThreshold && currentStageIndex > 0) {
          // Fall back one stage if performing poorly
          newStage = stages[currentStageIndex - 1];
        }

        // Update streak
        const newStreakDays = meetsThreshold ? mastery.streakDays + 1 : 0;
        const newBestStreak = Math.max(mastery.bestStreak, newStreakDays);

        // Calculate next review date
        const nextReviewAt = get().calculateNextReview(concept, newStage);

        // Create review entry
        const reviewEntry: ReviewEntry = {
          date: Date.now(),
          concept,
          stage: mastery.stage,
          correct,
          total,
          accuracy,
          stageAdvanced,
        };

        // Calculate XP earned
        let xpEarned = REVIEW_BONUS_XP[mastery.stage];
        if (stageAdvanced) {
          xpEarned += REVIEW_BONUS_XP[newStage]; // Bonus for advancing
        }
        if (accuracy === 1) {
          xpEarned += 10; // Perfect score bonus
        }

        // Update mastery
        const updatedMastery: ConceptMastery = {
          ...mastery,
          stage: newStage,
          lastReviewAt: Date.now(),
          nextReviewAt,
          reviewCount: mastery.reviewCount + 1,
          correctAnswers: mastery.correctAnswers + correct,
          totalAttempts: mastery.totalAttempts + total,
          streakDays: newStreakDays,
          bestStreak: newBestStreak,
        };

        const updatedMasteries = [...state.conceptMasteries];
        updatedMasteries[masteryIndex] = updatedMastery;

        set({
          conceptMasteries: updatedMasteries,
          reviewHistory: [reviewEntry, ...state.reviewHistory].slice(0, 100), // Keep last 100
          totalReviewsCompleted: state.totalReviewsCompleted + 1,
        });

        return { stageAdvanced, newStage, xpEarned };
      },

      getDueForReview: () => {
        const now = Date.now();
        return get()
          .conceptMasteries.filter((m) => m.nextReviewAt <= now)
          .sort((a, b) => a.nextReviewAt - b.nextReviewAt);
      },

      getConceptMastery: (concept: MasteryConcept) => {
        return get().conceptMasteries.find((m) => m.concept === concept);
      },

      calculateNextReview: (_concept: MasteryConcept, stage: MasteryStage) => {
        const intervalDays = REVIEW_INTERVALS[stage];
        return Date.now() + intervalDays * 24 * 60 * 60 * 1000;
      },

      isDueForReview: (concept: MasteryConcept) => {
        const mastery = get().getConceptMastery(concept);
        if (!mastery) return false;
        return Date.now() >= mastery.nextReviewAt;
      },

      getOverallMasteryPercentage: () => {
        const masteries = get().conceptMasteries;
        if (masteries.length === 0) return 0;

        const totalLevel = masteries.reduce((sum, m) => sum + calculateMasteryLevel(m), 0);
        return Math.round(totalLevel / masteries.length);
      },

      getConceptMasteryLevel: (concept: MasteryConcept) => {
        const mastery = get().getConceptMastery(concept);
        if (!mastery) return 0;
        return calculateMasteryLevel(mastery);
      },

      resetMastery: () => {
        set({
          conceptMasteries: [],
          reviewHistory: [],
          totalReviewsCompleted: 0,
        });
      },

      setStage: (concept: MasteryConcept, stage: MasteryStage) => {
        const state = get();
        const masteryIndex = state.conceptMasteries.findIndex((m) => m.concept === concept);

        if (masteryIndex === -1) {
          get().initializeConcept(concept);
          get().setStage(concept, stage);
          return;
        }

        const updatedMasteries = [...state.conceptMasteries];
        updatedMasteries[masteryIndex] = {
          ...updatedMasteries[masteryIndex],
          stage,
          nextReviewAt: Date.now(), // Due immediately for testing
        };

        set({ conceptMasteries: updatedMasteries });
      },
    }),
    {
      name: 'tiny-homes-mastery',
      partialize: (state) => ({
        conceptMasteries: state.conceptMasteries,
        reviewHistory: state.reviewHistory.slice(0, 50), // Limit history in storage
        totalReviewsCompleted: state.totalReviewsCompleted,
      }),
    }
  )
);

/**
 * Selectors for common queries
 */
export const selectConceptMasteries = () => useMasteryStore.getState().conceptMasteries;
export const selectDueForReview = () => useMasteryStore.getState().getDueForReview();
export const selectOverallMastery = () => useMasteryStore.getState().getOverallMasteryPercentage();
