import { create } from 'zustand';
import type { Room } from '../types';
import { useXPStore } from './xpStore';
import { useAchievementStore } from './achievementStore';
import { useStreakStore } from './streakStore';

export interface MathQuestion {
  id: string;
  type: 'area' | 'perimeter';
  roomId: string;
  roomLabel: string;
  roomColor: string;
  prompt: string;
  hint: string;
  correctAnswer: number;
  unit: string;
  userAnswer: number | null;
  isCorrect: boolean | null;
  showHint: boolean;
}

export interface MathChallenge {
  id: string;
  questions: MathQuestion[];
  currentQuestionIndex: number;
  isComplete: boolean;
  score: number;
  totalQuestions: number;
  startedAt: number;
  completedAt: number | null;
}

interface QuestionStore {
  currentChallenge: MathChallenge | null;
  challengeHistory: MathChallenge[];

  // Actions
  startChallenge: (rooms: Room[]) => void;
  addCustomQuestion: (room: Room, type: 'area' | 'perimeter') => void;
  submitAnswer: (questionIndex: number, answer: number) => void;
  toggleHint: (questionIndex: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  completeChallenge: () => void;
  resetChallenge: () => void;
}

const generateAreaQuestion = (room: Room, index: number): MathQuestion => {
  const roomLabel = room.label || `Room ${index + 1}`;
  return {
    id: `area_${room.id}_${Date.now()}`,
    type: 'area',
    roomId: room.id,
    roomLabel,
    roomColor: room.color,
    prompt: `Calculate the area of the ${roomLabel.toLowerCase()}. The room contains ${room.cells.length} square feet cells.`,
    hint: `Area is calculated by counting the total number of square feet. Each cell is 1 ft × 1 ft = 1 ft².`,
    correctAnswer: room.area,
    unit: 'ft²',
    userAnswer: null,
    isCorrect: null,
    showHint: false,
  };
};

const generatePerimeterQuestion = (room: Room, index: number): MathQuestion => {
  const roomLabel = room.label || `Room ${index + 1}`;
  return {
    id: `perimeter_${room.id}_${Date.now()}`,
    type: 'perimeter',
    roomId: room.id,
    roomLabel,
    roomColor: room.color,
    prompt: `Calculate the perimeter of the ${roomLabel.toLowerCase()}. Count the outer edges of the room.`,
    hint: `Perimeter is the total length around the outside of the room. Count each exposed edge (1 ft each) on the boundary of the room.`,
    correctAnswer: room.perimeter,
    unit: 'ft',
    userAnswer: null,
    isCorrect: null,
    showHint: false,
  };
};

export const useQuestionStore = create<QuestionStore>((set, get) => ({
  currentChallenge: null,
  challengeHistory: [],

  startChallenge: (rooms) => {
    if (rooms.length === 0) return;

    // Select a random room (or first room if only one)
    const roomIndex = rooms.length > 1 ? Math.floor(Math.random() * rooms.length) : 0;
    const selectedRoom = rooms[roomIndex];

    // Generate both area and perimeter questions for the same room
    const questions: MathQuestion[] = [
      generateAreaQuestion(selectedRoom, roomIndex),
      generatePerimeterQuestion(selectedRoom, roomIndex),
    ];

    const challenge: MathChallenge = {
      id: `challenge_${Date.now()}`,
      questions,
      currentQuestionIndex: 0,
      isComplete: false,
      score: 0,
      totalQuestions: questions.length,
      startedAt: Date.now(),
      completedAt: null,
    };

    set({ currentChallenge: challenge });
  },

  submitAnswer: (questionIndex, answer) => {
    const { currentChallenge } = get();
    if (!currentChallenge) return;

    const question = currentChallenge.questions[questionIndex];
    if (!question) return;

    const isCorrect = answer === question.correctAnswer;

    const updatedQuestions = [...currentChallenge.questions];
    updatedQuestions[questionIndex] = {
      ...question,
      userAnswer: answer,
      isCorrect,
    };

    const newScore = updatedQuestions.filter(q => q.isCorrect === true).length;

    set({
      currentChallenge: {
        ...currentChallenge,
        questions: updatedQuestions,
        score: newScore,
      },
    });
  },

  toggleHint: (questionIndex) => {
    const { currentChallenge } = get();
    if (!currentChallenge) return;

    const updatedQuestions = [...currentChallenge.questions];
    const question = updatedQuestions[questionIndex];
    if (question) {
      updatedQuestions[questionIndex] = {
        ...question,
        showHint: !question.showHint,
      };

      set({
        currentChallenge: {
          ...currentChallenge,
          questions: updatedQuestions,
        },
      });
    }
  },

  nextQuestion: () => {
    const { currentChallenge } = get();
    if (!currentChallenge) return;

    const nextIndex = Math.min(
      currentChallenge.currentQuestionIndex + 1,
      currentChallenge.questions.length - 1
    );

    set({
      currentChallenge: {
        ...currentChallenge,
        currentQuestionIndex: nextIndex,
      },
    });
  },

  previousQuestion: () => {
    const { currentChallenge } = get();
    if (!currentChallenge) return;

    const prevIndex = Math.max(currentChallenge.currentQuestionIndex - 1, 0);

    set({
      currentChallenge: {
        ...currentChallenge,
        currentQuestionIndex: prevIndex,
      },
    });
  },

  completeChallenge: () => {
    const { currentChallenge, challengeHistory } = get();
    if (!currentChallenge) return;

    const completedChallenge: MathChallenge = {
      ...currentChallenge,
      isComplete: true,
      completedAt: Date.now(),
    };

    set({
      currentChallenge: completedChallenge,
      challengeHistory: [...challengeHistory, completedChallenge],
    });

    // Progression Integration
    const score = completedChallenge.score;
    // Award 50 XP base + 10 XP per correct answer
    const xpEarned = 50 + (score * 10);

    useXPStore.getState().addXP(xpEarned, 'Challenge Complete');
    useAchievementStore.getState().incrementStat('levelsCompletedCount');

    // Daily Challenge Verification: MATH_QUIZ
    // Check if there's an active daily challenge for math quizzes
    const streakStore = useStreakStore.getState();
    const dailyChallenge = streakStore.dailyChallenge;

    if (dailyChallenge && !dailyChallenge.isCompleted && dailyChallenge.type === 'MATH_QUIZ') {
      // Increment progress with the number of correct answers (score)
      const result = streakStore.incrementChallengeProgress(score, 'MATH_QUIZ', false);

      console.log('[QuestionStore] MATH_QUIZ Challenge Progress:', {
        score,
        currentProgress: result.currentProgress,
        target: result.target,
        didComplete: result.didComplete
      });

      // If challenge is completed, award the daily challenge rewards
      if (result.didComplete) {
        useXPStore.getState().addXP(dailyChallenge.reward.xp, 'Daily Challenge Complete');
        // TODO: Add currency when currency store is implemented
        // useCurrencyStore?.getState()?.addCurrency(dailyChallenge.reward.currency, 'Daily Challenge');
      }
    }
  },

  resetChallenge: () => {
    set({ currentChallenge: null });
  },

  addCustomQuestion: (room, type) => {
    const { currentChallenge } = get();

    // Generate the custom question
    const roomIndex = 0; // Custom questions are single room focused
    const newQuestion = type === 'area'
      ? generateAreaQuestion(room, roomIndex)
      : generatePerimeterQuestion(room, roomIndex);

    // Update the prompt to be more concise for custom questions
    newQuestion.prompt = type === 'area'
      ? `What is the area of this ${room.label?.toLowerCase() || 'room'}?`
      : `What is the perimeter of this ${room.label?.toLowerCase() || 'room'}?`;

    if (!currentChallenge) {
      // Start a new challenge with this single question
      const challenge: MathChallenge = {
        id: `custom_challenge_${Date.now()}`,
        questions: [newQuestion],
        currentQuestionIndex: 0,
        isComplete: false,
        score: 0,
        totalQuestions: 1,
        startedAt: Date.now(),
        completedAt: null,
      };

      set({ currentChallenge: challenge });
    } else {
      // Add question to existing challenge
      const updatedQuestions = [...currentChallenge.questions, newQuestion];

      set({
        currentChallenge: {
          ...currentChallenge,
          questions: updatedQuestions,
          totalQuestions: updatedQuestions.length,
        },
      });
    }
  },
}));
