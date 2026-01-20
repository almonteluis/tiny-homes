import { useState, useEffect } from 'react';
import {
  X,
  Calculator,
  Ruler,
  Lightbulb,
  ChevronRight,
  ChevronLeft,
  Check,
  XCircle,
  Trophy,
  RefreshCw,
  HelpCircle,
} from 'lucide-react';
import { useQuestionStore, type MathQuestion } from '../../stores/questionStore';
import { useDesignStore } from '../../stores/designStore';

interface MathChallengeProps {
  isOpen: boolean;
  onClose: () => void;
}

function QuestionCard({ question, onSubmit, onToggleHint }: {
  question: MathQuestion;
  onSubmit: (answer: number) => void;
  onToggleHint: () => void;
}) {
  const [inputValue, setInputValue] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // Reset when question changes
  useEffect(() => {
    setInputValue(question.userAnswer?.toString() || '');
    setHasSubmitted(question.userAnswer !== null);
  }, [question.id, question.userAnswer]);

  const handleSubmit = () => {
    const answer = parseFloat(inputValue);
    if (!isNaN(answer)) {
      onSubmit(answer);
      setHasSubmitted(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !hasSubmitted) {
      handleSubmit();
    }
  };

  const isArea = question.type === 'area';

  return (
    <div className="space-y-6">
      {/* Question Type Badge */}
      <div className="flex items-center gap-3">
        <div
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
            ${isArea ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}
          `}
        >
          {isArea ? <Calculator size={18} /> : <Ruler size={18} />}
          {isArea ? 'Area Question' : 'Perimeter Question'}
        </div>
        <div
          className="w-6 h-6 rounded-full border-2 border-gray-200"
          style={{ backgroundColor: question.roomColor }}
          title={question.roomLabel}
        />
      </div>

      {/* Question Prompt */}
      <div className="p-6 bg-gray-50 rounded-2xl">
        <p className="text-lg text-gray-800 leading-relaxed">
          {question.prompt}
        </p>
      </div>

      {/* Hint Section */}
      <div>
        <button
          onClick={onToggleHint}
          className="flex items-center gap-2 text-sm text-amber-600 hover:text-amber-700 transition-colors cursor-pointer"
        >
          <Lightbulb size={16} />
          {question.showHint ? 'Hide Hint' : 'Need a Hint?'}
        </button>
        {question.showHint && (
          <div className="mt-3 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
            <div className="flex items-start gap-2">
              <Lightbulb size={16} className="flex-shrink-0 mt-0.5" />
              <p>{question.hint}</p>
            </div>
          </div>
        )}
      </div>

      {/* Answer Input */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">
          Your Answer
        </label>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={hasSubmitted}
            placeholder="Enter your answer"
            className={`
              flex-1 px-4 py-3 text-lg rounded-xl border-2 outline-none transition-all
              ${hasSubmitted
                ? question.isCorrect
                  ? 'border-green-300 bg-green-50'
                  : 'border-red-300 bg-red-50'
                : 'border-gray-200 focus:border-primary'
              }
              ${hasSubmitted ? 'cursor-not-allowed' : ''}
            `}
          />
          <span className="text-lg font-medium text-gray-600">{question.unit}</span>
        </div>

        {!hasSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={!inputValue}
            className={`
              w-full py-3 rounded-xl font-medium transition-all cursor-pointer
              ${inputValue
                ? 'bg-primary text-white hover:bg-primary/90'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            Check Answer
          </button>
        ) : (
          <div
            className={`
              p-4 rounded-xl flex items-center gap-3
              ${question.isCorrect ? 'bg-green-100' : 'bg-red-100'}
            `}
          >
            {question.isCorrect ? (
              <>
                <Check size={24} className="text-green-600" />
                <div>
                  <p className="font-medium text-green-800">Correct!</p>
                  <p className="text-sm text-green-700">Great job!</p>
                </div>
              </>
            ) : (
              <>
                <XCircle size={24} className="text-red-600" />
                <div>
                  <p className="font-medium text-red-800">Not quite right</p>
                  <p className="text-sm text-red-700">
                    The correct answer is <strong>{question.correctAnswer} {question.unit}</strong>
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ChallengeResults({ onClose, onRestart }: {
  onClose: () => void;
  onRestart: () => void;
}) {
  const { currentChallenge } = useQuestionStore();

  if (!currentChallenge) return null;

  const { score, totalQuestions, questions } = currentChallenge;
  const percentage = Math.round((score / totalQuestions) * 100);
  const isPerfect = score === totalQuestions;

  return (
    <div className="text-center space-y-6">
      {/* Trophy Icon */}
      <div
        className={`
          w-20 h-20 mx-auto rounded-full flex items-center justify-center
          ${isPerfect ? 'bg-yellow-100' : 'bg-blue-100'}
        `}
      >
        <Trophy
          size={40}
          className={isPerfect ? 'text-yellow-500' : 'text-blue-500'}
        />
      </div>

      {/* Score */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          {isPerfect ? 'Perfect Score!' : 'Challenge Complete!'}
        </h2>
        <p className="text-lg text-gray-600 mt-2">
          You got <span className="font-bold text-primary">{score}</span> out of{' '}
          <span className="font-bold">{totalQuestions}</span> correct
        </p>
        <div className="mt-4 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${isPerfect ? 'bg-yellow-500' : 'bg-primary'}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-gray-500">{percentage}%</p>
      </div>

      {/* Question Summary */}
      <div className="space-y-3">
        {questions.map((q) => (
          <div
            key={q.id}
            className={`
              p-4 rounded-xl flex items-center justify-between
              ${q.isCorrect ? 'bg-green-50' : 'bg-red-50'}
            `}
          >
            <div className="flex items-center gap-3">
              {q.type === 'area' ? (
                <Calculator size={20} className="text-gray-500" />
              ) : (
                <Ruler size={20} className="text-gray-500" />
              )}
              <span className="font-medium text-gray-700">
                {q.type === 'area' ? 'Area' : 'Perimeter'} Question
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                {q.userAnswer} {q.unit}
              </span>
              {q.isCorrect ? (
                <Check size={20} className="text-green-600" />
              ) : (
                <XCircle size={20} className="text-red-600" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <button
          onClick={onClose}
          className="flex-1 py-3 rounded-xl border-2 border-gray-200 font-medium text-gray-700
            hover:bg-gray-50 transition-colors cursor-pointer"
        >
          Back to Design
        </button>
        <button
          onClick={onRestart}
          className="flex-1 py-3 rounded-xl bg-primary text-white font-medium
            hover:bg-primary/90 transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <RefreshCw size={18} />
          Try Again
        </button>
      </div>
    </div>
  );
}

export function MathChallenge({ isOpen, onClose }: MathChallengeProps) {
  const { rooms } = useDesignStore();
  const {
    currentChallenge,
    startChallenge,
    submitAnswer,
    toggleHint,
    nextQuestion,
    previousQuestion,
    completeChallenge,
    resetChallenge,
  } = useQuestionStore();

  // Start challenge when opened with rooms available
  useEffect(() => {
    if (isOpen && !currentChallenge && rooms.length > 0) {
      startChallenge(rooms);
    }
  }, [isOpen, currentChallenge, rooms, startChallenge]);

  const handleClose = () => {
    resetChallenge();
    onClose();
  };

  const handleRestart = () => {
    resetChallenge();
    startChallenge(rooms);
  };

  if (!isOpen) return null;

  // No rooms created yet
  if (rooms.length === 0) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-4">
            <HelpCircle size={32} className="text-amber-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No Rooms Yet</h2>
          <p className="text-gray-600 mb-6">
            Use the Fill tool to create rooms in your tiny house design before starting a math challenge.
          </p>
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-primary text-white font-medium
              hover:bg-primary/90 transition-colors cursor-pointer"
          >
            Back to Design
          </button>
        </div>
      </div>
    );
  }

  // Loading state
  if (!currentChallenge) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="mt-4 text-gray-600">Loading challenge...</p>
        </div>
      </div>
    );
  }

  const { questions, currentQuestionIndex, isComplete } = currentChallenge;
  const currentQuestion = questions[currentQuestionIndex];
  const allAnswered = questions.every(q => q.userAnswer !== null);
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Calculator className="text-primary" size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">Math Challenge</h2>
              <p className="text-sm text-gray-500">
                {isComplete
                  ? 'Challenge Complete!'
                  : `Question ${currentQuestionIndex + 1} of ${questions.length}`}
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Progress Dots */}
        {!isComplete && (
          <div className="flex justify-center gap-2 py-3 border-b border-gray-100 flex-shrink-0">
            {questions.map((q, index) => (
              <div
                key={q.id}
                className={`
                  w-3 h-3 rounded-full transition-all
                  ${index === currentQuestionIndex
                    ? 'bg-primary scale-125'
                    : q.userAnswer !== null
                      ? q.isCorrect
                        ? 'bg-green-400'
                        : 'bg-red-400'
                      : 'bg-gray-300'
                  }
                `}
              />
            ))}
          </div>
        )}

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {isComplete ? (
            <ChallengeResults onClose={handleClose} onRestart={handleRestart} />
          ) : (
            <QuestionCard
              question={currentQuestion}
              onSubmit={(answer) => submitAnswer(currentQuestionIndex, answer)}
              onToggleHint={() => toggleHint(currentQuestionIndex)}
            />
          )}
        </div>

        {/* Navigation Footer */}
        {!isComplete && (
          <div className="px-6 py-4 border-t border-gray-100 flex gap-3 flex-shrink-0">
            <button
              onClick={previousQuestion}
              disabled={isFirstQuestion}
              className={`
                px-4 py-2 rounded-xl font-medium flex items-center gap-1 transition-all cursor-pointer
                ${isFirstQuestion
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <div className="flex-1" />

            {isLastQuestion ? (
              <button
                onClick={completeChallenge}
                disabled={!allAnswered}
                className={`
                  px-6 py-2 rounded-xl font-medium flex items-center gap-2 transition-all cursor-pointer
                  ${allAnswered
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }
                `}
              >
                <Trophy size={18} />
                Finish
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="px-4 py-2 rounded-xl bg-primary text-white font-medium
                  hover:bg-primary/90 transition-all cursor-pointer flex items-center gap-1"
              >
                Next
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
