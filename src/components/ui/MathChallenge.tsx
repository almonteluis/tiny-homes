import { useEffect, useRef } from 'react';
import { HelpCircle } from 'lucide-react';
import { useQuestionStore } from '../../stores/questionStore';
import { useDesignStore } from '../../stores/designStore';

interface MathChallengeProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MathChallenge({ isOpen, onClose }: MathChallengeProps) {
  const { rooms } = useDesignStore();
  const {
    currentChallenge,
    startChallenge,
  } = useQuestionStore();

  const hasStartedRef = useRef(false);

  // Reset ref when closed
  useEffect(() => {
    if (!isOpen) {
      hasStartedRef.current = false;
    }
  }, [isOpen]);

  // Start challenge when opened with rooms available
  useEffect(() => {
    if (isOpen && !currentChallenge && rooms.length > 0 && !hasStartedRef.current) {
      startChallenge(rooms);
      hasStartedRef.current = true;
    }
  }, [isOpen, currentChallenge, rooms, startChallenge]);

  // Sync close state: if challenge is finished/cancelled externally (like from 3D UI),
  // we need to know. But actually, App.tsx controls isOpen. 
  // If useQuestionStore clears the challenge, we don't automatically close the "isOpen" state in App. 
  // We can listen for !currentChallenge while isOpen is true, but that might cause loops if not careful.
  // For now, let's rely on the 3D UI calling `resetChallenge`. 
  // If the user clicks "Close" in 3D UI, currentChallenge becomes null. 
  // We can stick to a simple rule: This component is just the trigger.

  // Watch for external reset (e.g. from 3D Close button) to sync parent state
  useEffect(() => {
    if (isOpen && rooms.length > 0 && !currentChallenge) {
      // Challenge was closed (presumably by 3D UI or completion)
      // We should tell App to close "isOpen"
      const timer = setTimeout(() => onClose(), 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, currentChallenge, rooms.length, onClose]);


  if (!isOpen) return null;

  // No rooms created yet - Show Helper Modal
  if (rooms.length === 0) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fade-in">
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

  // If rooms exist and challenge is running, render NOTHING.
  // The 3D component in the Scene will handle the UI.
  return null;
}
