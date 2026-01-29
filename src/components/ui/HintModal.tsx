import { memo, useCallback, useState } from 'react';
import { X, Lightbulb, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useHintStore, HINT_COST } from '../../stores/hintStore';
import { useHintGenerator } from '../../hooks/useHintGenerator';
import { getHintCategoryInfo, type Hint } from '../../constants/hints';
import { useXPActions } from '../../hooks/useXPActions';
import { useXPStore } from '../../stores/xpStore';
import { PROGRESSION_CONFIG } from '../../constants/progression';

const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    const duration = type === 'light' ? 5 : 15;
    navigator.vibrate(duration);
  }
};

interface HintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Hint category gradients
const CATEGORY_GRADIENTS: Record<Hint['category'], string> = {
  placement: 'from-blue-500 to-indigo-600',
  budget: 'from-amber-500 to-orange-600',
  efficiency: 'from-green-500 to-emerald-600',
  challenge: 'from-purple-500 to-violet-600',
  general: 'from-gray-500 to-slate-600',
};

// Individual hint card component
const HintCard = memo(function HintCard({
  hint,
  onUseHint,
  isUsing,
  isFree,
}: {
  hint: Hint;
  onUseHint: () => void;
  isUsing: boolean;
  isFree: boolean;
}) {
  const categoryInfo = getHintCategoryInfo(hint.category);
  const gradientClass = CATEGORY_GRADIENTS[hint.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`
        relative group p-4 rounded-2xl border
        transition-all duration-300
        ${isUsing ? 'opacity-50 pointer-events-none' : 'hover:shadow-lg hover:-translate-y-0.5'}
        ${categoryInfo.bgColor} ${categoryInfo.borderColor}
      `}
    >
      {/* Priority indicator */}
      {hint.priority === 'high' && (
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center shadow-md">
          <Sparkles size={10} className="text-white" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        {/* Icon with gradient background */}
        <div
          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradientClass} flex items-center justify-center shadow-md shrink-0`}
        >
          <span className="text-lg">{hint.icon}</span>
        </div>

        {/* Title and category */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-base text-primary mb-0.5">
            {hint.title}
          </h3>
          <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${categoryInfo.color}`}>
            {categoryInfo.name}
          </span>
        </div>
      </div>

      {/* Content */}
      <p className="text-sm text-primary/70 leading-relaxed mb-4">
        {hint.content}
      </p>

      {/* Use hint button */}
      <button
        onClick={onUseHint}
        disabled={isUsing}
        className={`
          w-full flex items-center justify-center gap-2
          py-3 px-4 rounded-xl text-sm font-semibold
          transition-all duration-200 active:scale-95
          ${isUsing
            ? 'bg-primary/10 text-primary/30 cursor-not-allowed'
            : isFree
              ? 'bg-green-600 text-white hover:bg-green-500 shadow-md hover:shadow-lg'
              : 'bg-accent text-white hover:bg-accent/90 shadow-md hover:shadow-lg'
          }
        `}
      >
        <Lightbulb size={16} />
        <span>{isFree ? 'Use Free Hint' : `Use Hint ($${HINT_COST})`}</span>
      </button>
    </motion.div>
  );
});

export const HintModal = memo(function HintModal({ isOpen, onClose }: HintModalProps) {
  const availableHints = useHintStore((state) => state.availableHints);
  const useHintWithCost = useHintStore((state) => state.useHintWithCost);
  const totalHintCostsUsed = useHintStore((state) => state.totalHintCostsUsed);
  const { hints } = useHintGenerator();
  const { awardCustomXP } = useXPActions();
  const currentLevelId = useXPStore((state) => state.currentLevelId);
  const currentLevel = PROGRESSION_CONFIG.levels.findIndex(l => l.id === currentLevelId) + 1;

  const [isUsingHint, setIsUsingHint] = useState(false);
  const [usedHintId, setUsedHintId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [displayedHints, setDisplayedHints] = useState<Hint[]>([]);

  // Update displayed hints when modal opens
  const updateDisplayedHints = useCallback(() => {
    if (isOpen) {
      setDisplayedHints(hints.slice(0, 5));
    }
  }, [isOpen, hints]);

  // Handle using a hint
  const handleUseHint = useCallback(
    (hintId: string) => {
      setIsUsingHint(true);
      setUsedHintId(hintId);

      setTimeout(() => {
        const result = useHintWithCost();

        if (result.success) {
          triggerHaptic('medium');
          awardCustomXP(2, 'Hint Used');

          // Show appropriate toast
          if (result.costDeducted === 0) {
            setToast({ message: 'Free hint used!', type: 'success' });
          } else {
            setToast({ message: `Hint used! $${result.costDeducted} spent`, type: 'info' });
          }

          // Remove the used hint from display
          setDisplayedHints((prev) => prev.filter((h) => h.id !== hintId));

          setTimeout(() => setToast(null), 2500);
        }

        setIsUsingHint(false);
        setUsedHintId(null);
      }, 400);
    },
    [useHintWithCost, awardCustomXP]
  );

  // Close modal
  const handleClose = useCallback(() => {
    triggerHaptic('light');
    setToast(null);
    onClose();
  }, [onClose]);

  // Update hints on open
  if (isOpen && displayedHints.length === 0) {
    updateDisplayedHints();
  }

  if (!isOpen) return null;

  const hintsToShow = displayedHints.length > 0 ? displayedHints : hints.slice(0, 5);
  const nextHintIsFree = availableHints > 0;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="pointer-events-auto w-full max-w-md"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative overflow-hidden bg-[#F8F6F1]/95 backdrop-blur-md border border-white/50 rounded-[2rem] shadow-2xl">
            {/* Decorative gradient header */}
            <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-br from-amber-400/20 to-orange-500/10" />

            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors z-10"
              aria-label="Close hints"
            >
              <X size={16} className="text-primary/50" />
            </button>

            {/* Header */}
            <div className="relative p-6 pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg">
                  <Lightbulb size={24} className="text-white" />
                </div>
                <div>
                  <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-primary/40">
                    Design Assistant
                  </span>
                  <h2 className="text-xl font-display font-semibold text-primary">
                    Design Hints
                  </h2>
                </div>
              </div>

              {/* Hints available badge */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-2 bg-amber-500/10 rounded-xl px-3 py-2 border border-amber-500/20">
                  <Lightbulb size={14} className="text-amber-500" />
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-bold text-amber-600 tabular-nums">
                      {availableHints}
                    </span>
                    <span className="text-xs text-amber-600/70">
                      free hint{availableHints !== 1 ? 's' : ''} available
                    </span>
                  </div>
                </div>
                {totalHintCostsUsed > 0 && (
                  <div className="text-[10px] font-mono text-primary/40">
                    ${totalHintCostsUsed} spent
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="relative px-6 pb-6">
              <div className="max-h-[50vh] overflow-y-auto -mx-6 px-6">
                {hintsToShow.length > 0 ? (
                  <div className="space-y-3">
                    {hintsToShow.map((hint) => (
                      <HintCard
                        key={hint.id}
                        hint={hint}
                        onUseHint={() => handleUseHint(hint.id)}
                        isUsing={isUsingHint && usedHintId === hint.id}
                        isFree={nextHintIsFree}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/5 flex items-center justify-center mb-4">
                      <Sparkles size={24} className="text-primary/30" />
                    </div>
                    <p className="text-sm font-medium text-primary/50">
                      No hints available right now
                    </p>
                    <p className="text-xs text-primary/30 mt-2">
                      Start designing to get personalized tips
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="mt-4 pt-4 border-t border-primary/10">
                <div className="flex items-center justify-between text-[10px] text-primary/40">
                  <span className="font-mono">LEVEL {currentLevel}</span>
                  <span className="flex items-center gap-1">
                    <Lightbulb size={10} />
                    +1 free hint per level up
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Toast notification */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          className="fixed top-24 left-1/2 -translate-x-1/2 z-[60]"
        >
          <div
            className={`
              px-4 py-2 rounded-full shadow-lg flex items-center gap-2
              ${toast.type === 'success'
                ? 'bg-green-600 text-white'
                : 'bg-accent text-white'
              }
            `}
          >
            <Lightbulb size={14} />
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        </motion.div>
      )}
    </>
  );
});
