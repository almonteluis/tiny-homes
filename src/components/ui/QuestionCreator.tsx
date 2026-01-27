import { useState, useEffect } from 'react';
import { Calculator, Ruler, X, Check, HelpCircle, ChevronRight, AlertCircle } from 'lucide-react';
import { useDesignStore } from '../../stores/designStore';
import { useQuestionStore } from '../../stores/questionStore';
import type { QuestionType, Room } from '../../types';

interface QuestionCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onChallengeReady?: () => void;
}

export function QuestionCreator({ isOpen, onClose, onChallengeReady }: QuestionCreatorProps) {
  const { rooms } = useDesignStore();
  const { addCustomQuestion } = useQuestionStore();
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [questionType, setQuestionType] = useState<QuestionType>('area');
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Reset state when modal closes and reopens
  useEffect(() => {
    if (isOpen) {
      setSelectedRoom(null);
      setQuestionType('area');
      setShowAnswer(false);
      setSuccessMessage(false);
      setErrorMessage(null);
      setIsCreating(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCreateQuestion = () => {
    if (!selectedRoom) {
      setErrorMessage('Please select a room first');
      setTimeout(() => setErrorMessage(null), 3000);
      return;
    }

    setIsCreating(true);
    setErrorMessage(null);

    try {
      // Add the custom question to the question store
      addCustomQuestion(selectedRoom, questionType);

      // Show success feedback
      setSuccessMessage(true);
      setShowAnswer(true);

      // Auto-close after short delay and notify parent
      setTimeout(() => {
        onClose();
        onChallengeReady?.();
      }, 1200);

    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to create question');
      setIsCreating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Calculator className="text-primary" size={24} />
            <h2 className="text-xl font-bold text-text-primary">Create Question</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Room Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select a Room
            </label>
            {rooms.length === 0 ? (
              <div className="p-4 bg-warning/10 rounded-lg text-warning text-sm flex items-center gap-2">
                <HelpCircle size={16} />
                Use the Fill tool to create rooms first
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {rooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`
                      p-3 rounded-lg border-2 text-left transition-all cursor-pointer
                      ${selectedRoom?.id === room.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <div
                      className="w-6 h-6 rounded mb-1"
                      style={{ backgroundColor: room.color }}
                    />
                    <div className="text-sm font-medium text-gray-800">
                      {room.label || `Room ${rooms.indexOf(room) + 1}`}
                    </div>
                    <div className="text-xs text-gray-500">
                      {room.area} ft² • {room.perimeter} ft perimeter
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Question Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Question Type
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => setQuestionType('area')}
                className={`
                  flex-1 p-4 rounded-xl border-2 transition-all cursor-pointer
                  ${questionType === 'area'
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <Calculator size={24} className={questionType === 'area' ? 'text-primary' : 'text-gray-400'} />
                <div className="mt-2 font-medium text-gray-800">Area</div>
                <div className="text-xs text-gray-500">Square feet (ft²)</div>
              </button>

              <button
                onClick={() => setQuestionType('perimeter')}
                className={`
                  flex-1 p-4 rounded-xl border-2 transition-all cursor-pointer
                  ${questionType === 'perimeter'
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <Ruler size={24} className={questionType === 'perimeter' ? 'text-primary' : 'text-gray-400'} />
                <div className="mt-2 font-medium text-gray-800">Perimeter</div>
                <div className="text-xs text-gray-500">Linear feet (ft)</div>
              </button>
            </div>
          </div>

          {/* Preview */}
          {selectedRoom && (
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="text-sm font-medium text-gray-700 mb-2">Question Preview</div>
              <div className="text-gray-800">
                {questionType === 'area'
                  ? `What is the area of this ${selectedRoom.label || 'room'}?`
                  : `What is the perimeter of this ${selectedRoom.label || 'room'}?`
                }
              </div>
              {showAnswer && (
                <div className="mt-2 p-2 bg-success/10 rounded-lg text-success font-medium">
                  Answer: {questionType === 'area' ? selectedRoom.area : selectedRoom.perimeter}{' '}
                  {questionType === 'area' ? 'ft²' : 'ft'}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
          <button
            onClick={onClose}
            disabled={isCreating}
            className="flex-1 py-3 rounded-xl border-2 border-gray-200 font-medium text-gray-700
              hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={handleCreateQuestion}
            disabled={!selectedRoom || isCreating}
            className={`
              flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2
              transition-colors cursor-pointer
              ${selectedRoom && !isCreating
                ? 'bg-primary text-white hover:bg-primary/90'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {successMessage ? (
              <>
                <Check size={20} />
                Created!
              </>
            ) : isCreating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <ChevronRight size={20} />
                Start Challenge
              </>
            )}
          </button>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="px-6 pb-4">
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
              <AlertCircle size={16} />
              {errorMessage}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
