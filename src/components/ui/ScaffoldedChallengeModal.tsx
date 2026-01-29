import { memo, useState, useEffect } from 'react';
import {
  X,
  Target,
  Lightbulb,
  Lock,
  Sparkles,
  BookOpen,
  Grid3x3,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScaffoldingStore } from '../../stores/scaffoldingStore';
import { STAGE_CONFIG, STAGE_DESCRIPTIONS } from '../../constants/scaffoldedChallenges';

interface ScaffoldedChallengeModalProps {
  challengeId?: string;
  isOpen?: boolean;
  onClose?: () => void;
  onAccept?: () => void;
}

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' | 'heavy' = 'light') => {
  if ('vibrate' in navigator) {
    const duration = type === 'light' ? 5 : type === 'medium' ? 15 : 25;
    navigator.vibrate(duration);
  }
};

const STAGE_ICONS: Record<string, React.ReactNode> = {
  guided: <BookOpen size={20} />,
  fading: <Grid3x3 size={20} />,
  independent: <Target size={20} />,
};

export const ScaffoldedChallengeModal = memo(function ScaffoldedChallengeModal({
  challengeId,
  isOpen: controlledIsOpen,
  onClose,
  onAccept,
}: ScaffoldedChallengeModalProps) {
  const { challenges, startChallenge } = useScaffoldingStore();

  // Find the challenge
  const challenge = challengeId
    ? challenges.find((c) => c.id === challengeId)
    : challenges.find((c) => !c.isCompleted && !c.isLocked && !c.isInProgress);

  const [internalIsOpen, setInternalIsOpen] = useState(false);

  const isOpen = controlledIsOpen ?? internalIsOpen;
  const handleClose = onClose ?? (() => setInternalIsOpen(false));

  useEffect(() => {
    // Auto-open if a new challenge becomes available and no active challenge
    const hasNoActiveChallenge = !challenges.some((c) => c.isInProgress);
    const hasAvailableChallenge = challenges.some(
      (c) => !c.isCompleted && !c.isLocked && !c.isInProgress
    );

    if (hasNoActiveChallenge && hasAvailableChallenge && !challengeId && !controlledIsOpen) {
      setInternalIsOpen(true);
    }
  }, [challenges, challengeId, controlledIsOpen]);

  if (!challenge || challenge.isLocked) {
    return null;
  }

  const stageConfig = STAGE_CONFIG[challenge.stage];
  const stageInfo = STAGE_DESCRIPTIONS[challenge.stage];

  const handleAccept = () => {
    const success = startChallenge(challenge.id);
    if (success) {
      triggerHaptic('medium');
      handleClose();
      onAccept?.();
    }
  };

  const handleDismiss = () => {
    triggerHaptic('light');
    handleClose();
  };

  const stageColors: Record<string, string> = {
    guided: 'from-blue-500 to-indigo-600',
    fading: 'from-amber-500 to-orange-600',
    independent: 'from-purple-500 to-violet-600',
  };

  const gradientClass = stageColors[challenge.stage] || stageColors.guided;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
              onClick={handleDismiss}
            />

            {/* Modal */}
            <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="pointer-events-auto w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative overflow-hidden bg-[#F8F6F1]/95 backdrop-blur-md border border-white/50 rounded-[2rem] shadow-2xl p-6">
                  {/* Decorative header */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-24 bg-gradient-to-br ${gradientClass} opacity-10`}
                  />

                  {/* Close button */}
                  <button
                    onClick={handleDismiss}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors"
                    aria-label="Close challenge"
                  >
                    <X size={16} className="text-primary/50" />
                  </button>

                  {/* Stage badge */}
                  <div className="relative mb-4">
                    <div className="flex items-center gap-2">
                      <div
                        className={`px-3 py-1 rounded-full bg-gradient-to-r ${gradientClass} flex items-center gap-1.5 text-white`}
                      >
                        {STAGE_ICONS[challenge.stage]}
                        <span className="text-[10px] font-bold uppercase">
                          {stageInfo.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-primary/50">
                        <Lock size={12} />
                        <span className="text-[9px] font-mono uppercase">
                          {challenge.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Title and description */}
                  <div className="relative mb-6">
                    <h2 className="text-2xl font-display font-semibold text-primary mb-2">
                      {challenge.title}
                    </h2>
                    <p className="text-primary/70 text-sm leading-relaxed">
                      {challenge.description}
                    </p>
                  </div>

                  {/* Objectives */}
                  <div className="relative mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Target size={16} className="text-primary/50" />
                      <span className="text-[10px] font-mono font-bold uppercase text-primary/40">
                        Objectives
                      </span>
                    </div>
                    <div className="space-y-2">
                      {challenge.objectives.map((objective, index) => (
                        <div
                          key={objective.id}
                          className="flex items-center gap-3 p-2.5 bg-primary/5 rounded-xl"
                        >
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary/60">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <div className="text-xs font-medium text-primary/80">
                              {objective.description}
                            </div>
                          </div>
                          <div className="text-[10px] font-mono text-primary/50">
                            {objective.targetValue}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Scaffolding support indicators */}
                  <div className="relative mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles size={16} className="text-primary/50" />
                      <span className="text-[10px] font-mono font-bold uppercase text-primary/40">
                        Support Available
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div
                        className={`p-2 rounded-lg text-center ${
                          stageConfig.hintsAvailable > 0
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-primary/5 text-primary/40'
                        }`}
                      >
                        <Lightbulb size={14} className="mx-auto mb-1" />
                        <div className="text-[9px] font-medium">
                          {stageConfig.hintsAvailable > 0
                            ? `${stageConfig.hintsAvailable} Hints`
                            : 'No Hints'}
                        </div>
                      </div>
                      <div
                        className={`p-2 rounded-lg text-center ${
                          stageConfig.hasTemplate
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-primary/5 text-primary/40'
                        }`}
                      >
                        <Grid3x3 size={14} className="mx-auto mb-1" />
                        <div className="text-[9px] font-medium">
                          {stageConfig.hasTemplate ? 'Template' : 'No Template'}
                        </div>
                      </div>
                      <div
                        className={`p-2 rounded-lg text-center ${
                          stageConfig.hasGuide
                            ? 'bg-green-100 text-green-700'
                            : 'bg-primary/5 text-primary/40'
                        }`}
                      >
                        <BookOpen size={14} className="mx-auto mb-1" />
                        <div className="text-[9px] font-medium">
                          {stageConfig.hasGuide ? 'Guide' : 'No Guide'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Rewards */}
                  <div className="relative mb-6">
                    <div
                      className={`bg-gradient-to-r ${gradientClass} rounded-2xl p-4 flex items-center gap-3`}
                    >
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Sparkles size={20} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <span className="text-white/70 text-xs">Rewards</span>
                        <div className="flex items-baseline gap-3">
                          <div className="flex items-baseline gap-1">
                            <span className="text-xl font-bold text-white tabular-nums">
                              +{challenge.xpReward}
                            </span>
                            <span className="text-white/80 text-sm">XP</span>
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-xl font-bold text-white tabular-nums">
                              +{challenge.currencyReward}
                            </span>
                            <span className="text-white/80 text-sm">Coins</span>
                          </div>
                        </div>
                      </div>
                    </div>
              </div>

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={handleDismiss}
                      className="flex-1 px-4 py-3 rounded-xl bg-black/5 hover:bg-black/10 text-primary/60 hover:text-primary font-medium text-sm transition-all duration-200"
                    >
                      Maybe Later
                    </button>
                    <button
                      onClick={handleAccept}
                      className={`flex-1 px-4 py-3 rounded-xl bg-gradient-to-r ${gradientClass} text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95`}
                    >
                      Start Challenge
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
});
