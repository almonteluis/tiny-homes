import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ScaffoldingStage,
  ScaffoldingProgress,
  ScaffoldedChallenge,
  ActiveChallengeSession,
  ChallengeMetrics,
} from '../types/progression';
import { SCAFFOLDED_CHALLENGES } from '../constants/scaffoldedChallenges';
import { useXPStore } from './xpStore';
import { useAchievementStore } from './achievementStore';

// Stage order for progression
const STAGE_ORDER: ScaffoldingStage[] = ['tutorial', 'guided', 'fading', 'independent'];

// Minimum proficiency required to advance to next stage (0-100)
const PROFICIENCY_THRESHOLD = 70;

// XP rewards per challenge difficulty
const XP_REWARDS: Record<string, number> = {
  easy: 30,
  medium: 60,
  hard: 90,
  expert: 120,
};

// Currency rewards per challenge difficulty
const CURRENCY_REWARDS: Record<string, number> = {
  easy: 10,
  medium: 20,
  hard: 35,
  expert: 50,
};

// Initial progress state
const initialProgress: ScaffoldingProgress = {
  currentStage: 'guided', // Start at guided since tutorial already exists
  overallProficiency: 0,
  challengesCompleted: {
    tutorial: 0,
    guided: 0,
    fading: 0,
    independent: 0,
  },
  stageUnlocked: {
    guided: true,
    fading: false,
    independent: false,
  },
  totalStarted: 0,
  totalCompleted: 0,
  totalHintsUsed: 0,
  totalTimeSpent: 0,
  totalBudgetRemaining: 0,
};

interface ScaffoldingStore {
  // Progress state
  progress: ScaffoldingProgress;

  // All available challenges with their state
  challenges: ScaffoldedChallenge[];

  // Active challenge session (if any)
  activeSession: ActiveChallengeSession | null;

  // Actions
  initializeChallenges: () => void;
  startChallenge: (id: string) => boolean;
  updateObjective: (objectiveId: string, currentValue: number) => void;
  useHint: () => boolean;
  completeChallenge: (metrics?: Partial<ChallengeMetrics>) => void;
  abandonChallenge: () => void;
  getChallenge: (id: string) => ScaffoldedChallenge | undefined;
  getActiveChallenge: () => ScaffoldedChallenge | null;
  getChallengesByStage: (stage: ScaffoldingStage) => ScaffoldedChallenge[];
  checkStageProgression: () => boolean;
  unlockStage: (stage: ScaffoldingStage) => void;
  calculateProficiency: (metrics: ChallengeMetrics) => number;
  resetProgress: () => void;
}

const initializeChallengeStates = (
  challenges: ScaffoldedChallenge[],
  progress: ScaffoldingProgress
): ScaffoldedChallenge[] => {
  return challenges.map((challenge) => {
    // Check if this stage is unlocked
    const isStageUnlocked =
      challenge.stage === 'guided' ||
      (challenge.stage === 'fading' && progress.stageUnlocked.fading) ||
      (challenge.stage === 'independent' && progress.stageUnlocked.independent);

    return {
      ...challenge,
      isLocked: !isStageUnlocked,
      isInProgress: false,
      isCompleted: false,
      hintsUsed: 0,
      objectives: challenge.objectives.map((obj) => ({
        ...obj,
        currentValue: undefined,
        completed: false,
      })),
    };
  });
};

export const useScaffoldingStore = create<ScaffoldingStore>()(
  persist(
    (set, get) => ({
      progress: initialProgress,
      challenges: initializeChallengeStates(SCAFFOLDED_CHALLENGES, initialProgress),
      activeSession: null,

      initializeChallenges: () => {
        const state = get();
        const initialized = initializeChallengeStates(SCAFFOLDED_CHALLENGES, state.progress);
        set({ challenges: initialized });
      },

      startChallenge: (id: string) => {
        const state = get();
        const challenge = state.challenges.find((c) => c.id === id);

        if (!challenge || challenge.isLocked || challenge.isInProgress) {
          return false;
        }

        // Reset objectives
        const resetObjectives = challenge.objectives.map((obj) => ({
          ...obj,
          currentValue: undefined,
          completed: false,
        }));

        // Create active session
        const session: ActiveChallengeSession = {
          challengeId: id,
          startTime: Date.now(),
          initialBudget: 0, // Will be set by budget store
          currentObjectives: resetObjectives,
          hintsUsed: 0,
          paused: false,
        };

        // Update challenges
        const updatedChallenges = state.challenges.map((c) =>
          c.id === id
            ? {
                ...c,
                isInProgress: true,
                startedAt: Date.now(),
                objectives: resetObjectives,
              }
            : c
        );

        // Update progress
        const updatedProgress = {
          ...state.progress,
          totalStarted: state.progress.totalStarted + 1,
        };

        set({
          challenges: updatedChallenges,
          activeSession: session,
          progress: updatedProgress,
        });

        return true;
      },

      updateObjective: (objectiveId: string, currentValue: number) => {
        const state = get();
        if (!state.activeSession) return;

        // Find objective in session
        const sessionObjective = state.activeSession.currentObjectives.find(
          (o) => o.id === objectiveId
        );
        if (!sessionObjective) return;

        // Check if completed
        const completed = currentValue >= sessionObjective.targetValue;

        // Update session objectives
        const updatedSessionObjectives = state.activeSession.currentObjectives.map((o) =>
          o.id === objectiveId
            ? { ...o, currentValue, completed }
            : o
        );

        // Update challenges
        const updatedChallenges = state.challenges.map((c) => {
          if (c.id !== state.activeSession?.challengeId) return c;

          return {
            ...c,
            objectives: c.objectives.map((o) =>
              o.id === objectiveId
                ? { ...o, currentValue, completed }
                : o
            ),
          };
        });

        set({
          activeSession: { ...state.activeSession, currentObjectives: updatedSessionObjectives },
          challenges: updatedChallenges,
        });

        // Check if all objectives are completed
        const allCompleted = updatedSessionObjectives.every((o) => o.completed);
        if (allCompleted) {
          // Auto-complete challenge after short delay
          setTimeout(() => {
            get().completeChallenge();
          }, 500);
        }
      },

      useHint: () => {
        const state = get();
        if (!state.activeSession) return false;

        const challenge = state.challenges.find(
          (c) => c.id === state.activeSession?.challengeId
        );
        if (!challenge) return false;

        // Check if hints available
        if (state.activeSession.hintsUsed >= challenge.hintsAvailable) {
          return false;
        }

        // Increment hint usage
        const updatedSession = {
          ...state.activeSession,
          hintsUsed: state.activeSession.hintsUsed + 1,
        };

        // Update challenge hints used
        const updatedChallenges = state.challenges.map((c) =>
          c.id === challenge.id
            ? { ...c, hintsUsed: c.hintsUsed + 1 }
            : c
        );

        set({
          activeSession: updatedSession,
          challenges: updatedChallenges,
        });

        return true;
      },

      completeChallenge: (metrics?: Partial<ChallengeMetrics>) => {
        const state = get();
        if (!state.activeSession) return;

        const challenge = state.challenges.find(
          (c) => c.id === state.activeSession?.challengeId
        );
        if (!challenge || challenge.isCompleted) return;

        const timeSpent = Date.now() - state.activeSession.startTime;

        // Calculate proficiency if metrics provided, otherwise use defaults
        const completionRate =
          metrics?.completionRate ??
          state.activeSession.currentObjectives.filter((o) => o.completed).length /
            state.activeSession.currentObjectives.length;

        const hintUsageRatio =
          metrics?.hintUsageRatio ?? state.activeSession.hintsUsed / challenge.hintsAvailable;

        const timeEfficiency = metrics?.timeEfficiency ?? 0.5;
        const budgetEfficiency = metrics?.budgetEfficiency ?? 0.5;

        const calculatedProficiency = get().calculateProficiency({
          completionRate,
          hintUsageRatio,
          timeEfficiency,
          budgetEfficiency,
          calculatedProficiency: 0,
        });

        // Update challenge
        const updatedChallenges = state.challenges.map((c) =>
          c.id === challenge.id
            ? {
                ...c,
                isCompleted: true,
                isInProgress: false,
                completedAt: Date.now(),
                hintsUsed: state.activeSession!.hintsUsed,
                bestProficiency: Math.max(c.bestProficiency ?? 0, calculatedProficiency),
              }
            : c
        );

        // Update progress
        const stage = challenge.stage;
        const updatedProgress: ScaffoldingProgress = {
          ...state.progress,
          totalCompleted: state.progress.totalCompleted + 1,
          challengesCompleted: {
            ...state.progress.challengesCompleted,
            [stage]: state.progress.challengesCompleted[stage] + 1,
          },
          totalHintsUsed: state.progress.totalHintsUsed + state.activeSession.hintsUsed,
          totalTimeSpent: state.progress.totalTimeSpent + timeSpent,
          totalBudgetRemaining: state.progress.totalBudgetRemaining + budgetEfficiency,
        };

        // Award XP
        const xpReward = XP_REWARDS[challenge.difficulty] ?? 30;
        const currencyReward = CURRENCY_REWARDS[challenge.difficulty] ?? 10;
        useXPStore.getState().addXP(xpReward, `Challenge: ${challenge.title}`);

        // Check for achievements
        const achievementStore = useAchievementStore.getState();
        achievementStore.incrementStat('designsCompleted');

        // Check for no-hints achievement
        if (state.activeSession.hintsUsed === 0) {
          // Track for "no hints needed" badge
          const noHintCount = parseInt(localStorage.getItem('no-hint-challenges') || '0', 10);
          localStorage.setItem('no-hint-challenges', String(noHintCount + 1));
          if (noHintCount + 1 >= 3) {
            // Unlock "bdg_no_hints_needed" if it exists
            try {
              achievementStore.unlockBadge('bdg_no_hints_needed');
            } catch (_e) {
              // Badge might not exist yet
            }
          }
        }

        set({
          challenges: updatedChallenges,
          progress: updatedProgress,
          activeSession: null,
        });

        // Dispatch completion event
        window.dispatchEvent(
          new CustomEvent('challenge-complete', {
            detail: {
              challengeId: challenge.id,
              xpReward,
              currencyReward,
              proficiency: calculatedProficiency,
            },
          })
        );

        // Check if stage should advance
        get().checkStageProgression();
      },

      abandonChallenge: () => {
        const state = get();
        if (!state.activeSession) return;

        const challenge = state.challenges.find(
          (c) => c.id === state.activeSession?.challengeId
        );
        if (!challenge) return;

        // Reset challenge to not in progress
        const updatedChallenges = state.challenges.map((c) =>
          c.id === challenge.id
            ? { ...c, isInProgress: false }
            : c
        );

        set({
          challenges: updatedChallenges,
          activeSession: null,
        });
      },

      getChallenge: (id: string) => {
        return get().challenges.find((c) => c.id === id);
      },

      getActiveChallenge: () => {
        const state = get();
        if (!state.activeSession) return null;
        return state.challenges.find((c) => c.id === state.activeSession?.challengeId) ?? null;
      },

      getChallengesByStage: (stage: ScaffoldingStage) => {
        return get().challenges.filter((c) => c.stage === stage);
      },

      checkStageProgression: () => {
        const state = get();
        const currentStageIndex = STAGE_ORDER.indexOf(state.progress.currentStage);

        // Calculate stage-specific proficiency
        const stageChallenges = state.challenges.filter(
          (c) => c.stage === state.progress.currentStage
        );
        const completedInStage = stageChallenges.filter((c) => c.isCompleted);

        if (completedInStage.length === 0) return false;

        // Calculate average proficiency for this stage
        const avgProficiency =
          completedInStage.reduce((sum, c) => sum + (c.bestProficiency ?? 0), 0) /
          completedInStage.length;

        // Check if we should unlock next stage
        if (avgProficiency >= PROFICIENCY_THRESHOLD && currentStageIndex < STAGE_ORDER.length - 1) {
          const nextStage = STAGE_ORDER[currentStageIndex + 1];
          get().unlockStage(nextStage);
          return true;
        }

        return false;
      },

      unlockStage: (stage: ScaffoldingStage) => {
        const state = get();

        // Update stage unlocked status
        const updatedStageUnlocked = { ...state.progress.stageUnlocked };
        if (stage === 'fading') updatedStageUnlocked.fading = true;
        if (stage === 'independent') updatedStageUnlocked.independent = true;

        // Unlock challenges in this stage
        const updatedChallenges = state.challenges.map((c) =>
          c.stage === stage ? { ...c, isLocked: false } : c
        );

        // Update current stage if advancing
        const currentStageIndex = STAGE_ORDER.indexOf(state.progress.currentStage);
        const newStageIndex = STAGE_ORDER.indexOf(stage);
        const newCurrentStage = newStageIndex > currentStageIndex ? stage : state.progress.currentStage;

        set({
          progress: {
            ...state.progress,
            stageUnlocked: updatedStageUnlocked,
            currentStage: newCurrentStage,
          },
          challenges: updatedChallenges,
        });

        // Dispatch stage unlock event
        window.dispatchEvent(
          new CustomEvent('stage-unlocked', {
            detail: { stage },
          })
        );
      },

      calculateProficiency: (metrics: ChallengeMetrics): number => {
        // Proficiency formula:
        // - Completion rate: 40% weight
        // - Hint usage (inverse): 30% weight
        // - Time efficiency: 15% weight
        // - Budget efficiency: 15% weight

        const completionScore = metrics.completionRate * 40;
        const hintScore = (1 - metrics.hintUsageRatio) * 30;
        const timeScore = metrics.timeEfficiency * 15;
        const budgetScore = metrics.budgetEfficiency * 15;

        return Math.round(completionScore + hintScore + timeScore + budgetScore);
      },

      resetProgress: () => {
        localStorage.removeItem('tiny-homes-scaffolding');
        set({
          progress: initialProgress,
          challenges: initializeChallengeStates(SCAFFOLDED_CHALLENGES, initialProgress),
          activeSession: null,
        });
      },
    }),
    {
      name: 'tiny-homes-scaffolding',
      partialize: (state) => ({
        progress: state.progress,
        challenges: state.challenges,
        activeSession: state.activeSession,
      }),
    }
  )
);

// Helper to get challenge metrics from current state
export const calculateCurrentMetrics = (
  session: ActiveChallengeSession,
  challenge: ScaffoldedChallenge,
  currentBudget: number,
  initialBudget: number
): ChallengeMetrics => {
  const completionRate =
    session.currentObjectives.filter((o) => o.completed).length /
    session.currentObjectives.length;

  const hintUsageRatio = session.hintsUsed / challenge.hintsAvailable;

  const timeEfficiency = 0.5; // Would need average completion times

  const budgetEfficiency = initialBudget > 0 ? (initialBudget - currentBudget) / initialBudget : 0;

  const calculatedProficiency = useScaffoldingStore.getState().calculateProficiency({
    completionRate,
    hintUsageRatio,
    timeEfficiency,
    budgetEfficiency,
    calculatedProficiency: 0,
  });

  return {
    completionRate,
    hintUsageRatio,
    timeEfficiency,
    budgetEfficiency,
    calculatedProficiency,
  };
};
