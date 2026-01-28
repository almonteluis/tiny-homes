import { memo, useCallback, useState } from 'react';
import { X, Lightbulb, ChevronRight, Sparkles } from 'lucide-react';
import { useHintStore, HINT_COST } from '../../stores/hintStore';
import { useHintGenerator } from '../../hooks/useHintGenerator';
import { getHintCategoryInfo, type Hint } from '../../constants/hints';
import { useXPActions } from '../../hooks/useXPActions';
import { useXPStore } from '../../stores/xpStore';

const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    const duration = type === 'light' ? 5 : 10;
    navigator.vibrate(duration);
  }
};

interface HintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Individual hint card component
const HintCard = memo(function HintCard({
  hint,
  index,
  onUseHint,
  isUsing,
}: {
  hint: Hint;
  index: number;
  onUseHint: (index: number) => void;
  isUsing: boolean;
}) {
  const categoryInfo = getHintCategoryInfo(hint.category);

  return (
    <div
      className={`
        relative group p-4 rounded-2xl border-2
        transition-all duration-300
        ${categoryInfo.bgColor} ${categoryInfo.borderColor}
        hover:shadow-lg hover:-translate-y-0.5
        ${isUsing ? 'opacity-50 pointer-events-none' : ''}
      `}
    >
      {/* Priority indicator */}
      {hint.priority === 'high' && (
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
          <Sparkles size={10} className="text-white" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-3 mb-2">
        {/* Icon */}
        <div className={`w-10 h-10 rounded-xl ${categoryInfo.bgColor} flex items-center justify-center text-lg shrink-0`}>
          {hint.icon}
        </div>

        {/* Title and category */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-sm text-primary mb-0.5">
            {hint.title}
          </h3>
          <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${categoryInfo.color}`}>
            {categoryInfo.name}
          </span>
        </div>
      </div>

      {/* Content */}
      <p className="text-xs text-primary/70 leading-relaxed mb-3">
        {hint.content}
      </p>

      {/* Use hint button */}
      <button
        onClick={() => onUseHint(index)}
        disabled={isUsing}
        className={`
          w-full flex items-center justify-center gap-2
          py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider
          transition-all duration-200 active:scale-95
          ${isUsing
            ? 'bg-primary/10 text-primary/30 cursor-not-allowed'
            : 'bg-accent text-white hover:bg-accent/90 shadow-md hover:shadow-lg'
          }
        `}
      >
        <Lightbulb size={12} />
        <span>Use Hint (${HINT_COST})</span>
        <ChevronRight size={12} />
      </button>
    </div>
  );
});

export const HintModal = memo(function HintModal({ isOpen, onClose }: HintModalProps) {
  const availableHints = useHintStore((state) => state.availableHints);
  const useHint = useHintStore((state) => state.useHint);
  const { hints } = useHintGenerator();
  const { awardCustomXP } = useXPActions();
  const currentLevel = useXPStore((state) => state.currentLevel);
  const [isUsingHint, setIsUsingHint] = useState(false);
  const [usedHintIndex, setUsedHintIndex] = useState<number | null>(null);

  // Filter hints to only show unused ones
  const [displayedHints, setDisplayedHints] = useState<Hint[]>([]);

  // Update displayed hints when modal opens
  const updateDisplayedHints = useCallback(() => {
    if (isOpen) {
      setDisplayedHints(hints.slice(0, 5));
    }
  }, [isOpen, hints]);

  // Handle using a hint
  const handleUseHint = useCallback(
    (index: number) => {
      setIsUsingHint(true);
      setUsedHintIndex(index);

      setTimeout(() => {
        // Check if user has free hints or budget
        const hintUsed = useHint();

        if (hintUsed) {
          triggerHaptic('medium');
          // Award small XP for using hints (learning)
          awardCustomXP(2, 'Hint Used');

          // Remove the used hint from display
          setDisplayedHints((prev) => prev.filter((_, i) => i !== index));
        } else {
          triggerHaptic('light');
          // TODO: Show budget warning
        }

        setIsUsingHint(false);
        setUsedHintIndex(null);
      }, 500);
    },
    [useHint, awardCustomXP]
  );

  // Close modal
  const handleClose = useCallback(() => {
    triggerHaptic('light');
    onClose();
  }, [onClose]);

  // Update hints on open
  if (isOpen && displayedHints.length === 0) {
    updateDisplayedHints();
  }

  if (!isOpen) return null;

  // Determine which hints to show
  const hintsToShow = displayedHints.length > 0 ? displayedHints : hints.slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-surface/95 backdrop-blur-xl rounded-2xl border border-white/50 shadow-2xl animate-scale-in">
        {/* Blueprint corner decorations */}
        <div className="absolute -top-1 -left-1 w-4 h-4">
          <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-primary/20" />
          <div className="absolute top-1 left-1 w-1 h-1 border-l border-t border-primary/10" />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4">
          <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-primary/20" />
          <div className="absolute top-1 right-1 w-1 h-1 border-r border-t border-primary/10" />
        </div>
        <div className="absolute -bottom-1 -left-1 w-4 h-4">
          <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 border-primary/20" />
          <div className="absolute bottom-1 left-1 w-1 h-1 border-l border-b border-primary/10" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-4 h-4">
          <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-primary/20" />
          <div className="absolute bottom-1 right-1 w-1 h-1 border-r border-b border-primary/10" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-primary/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Lightbulb size={18} className="text-amber-500" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-primary">Design Hints</h2>
              <p className="text-[10px] text-primary/50 font-mono uppercase tracking-wider">
                {availableHints} free hint{availableHints !== 1 ? 's' : ''} available
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg bg-primary/5 hover:bg-primary/10 flex items-center justify-center transition-colors active:scale-95"
            aria-label="Close hints"
          >
            <X size={16} className="text-primary/60" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 max-h-[60vh] overflow-y-auto">
          {hintsToShow.length > 0 ? (
            <div className="space-y-3">
              {hintsToShow.map((hint, index) => (
                <HintCard
                  key={`${hint.id}-${index}`}
                  hint={hint}
                  index={index}
                  onUseHint={handleUseHint}
                  isUsing={isUsingHint && usedHintIndex === index}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/5 flex items-center justify-center mb-3">
                <Sparkles size={24} className="text-primary/30" />
              </div>
              <p className="text-sm text-primary/50 font-medium">
                No hints available right now
              </p>
              <p className="text-xs text-primary/30 mt-1">
                Start designing to get personalized tips
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-primary/10 bg-primary/5 rounded-b-2xl">
          <div className="flex items-center justify-between text-[10px] text-primary/50">
            <span className="font-mono">LEVEL {currentLevel}</span>
            <span>+1 free hint per level up</span>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 0.9; }
        }
        .animate-fade-in {
          animation: fade-in 200ms ease-out;
        }
        .animate-scale-in {
          animation: scale-in 250ms ease-out;
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        .delay-100 {
          animation-delay: 100ms;
        }
      `}</style>
    </div>
  );
});
