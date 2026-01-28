import { useState, useEffect } from 'react';
import { X, Eye, Sparkles, Gift, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface UnlockableItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
}

// Rarity configurations for visual treatment
const RARITY_CONFIG = {
  common: { color: '#22C55E', glow: 'rgba(34, 197, 94, 0.3)', label: 'Common' },
  rare: { color: '#3B82F6', glow: 'rgba(59, 130, 246, 0.3)', label: 'Rare' },
  epic: { color: '#A855F7', glow: 'rgba(168, 85, 247, 0.3)', label: 'Epic' },
  legendary: { color: '#F59E0B', glow: 'rgba(245, 158, 11, 0.3)', label: 'Legendary' },
};

// Celebration particles
const CelebrationParticle = ({ delay, color }: { delay: number; color: string }) => (
  <motion.div
    initial={{ scale: 0, opacity: 1, y: 0, x: 0 }}
    animate={{
      scale: [0, 1, 0],
      opacity: [1, 1, 0],
      x: (Math.random() - 0.5) * 150,
      y: -100 - Math.random() * 50,
      rotate: Math.random() * 360,
    }}
    transition={{ duration: 1.2, delay, ease: 'easeOut' }}
    className="absolute w-3 h-3 pointer-events-none"
    style={{ backgroundColor: color }}
  />
);

interface UnlockToastProps {
  item: UnlockableItem;
  onClose: () => void;
  onView?: () => void;
}

export function UnlockToast({ item, onClose, onView }: UnlockToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  const rarity = item.rarity || 'common';
  const config = RARITY_CONFIG[rarity];

  useEffect(() => {
    // Auto-hide after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const handleView = () => {
    onView?.();
    handleClose();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 120, scale: 0.8, rotateY: -15 }}
          animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, x: 120, scale: 0.8, rotateY: 15 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed top-28 right-4 sm:right-6 z-50"
          style={{ perspective: 1000 }}
        >
          <div
            className="relative overflow-hidden rounded-2xl shadow-2xl min-w-[300px] max-w-sm"
            style={{
              background: `linear-gradient(135deg, ${config.color} 0%, ${config.color}cc 100%)`,
            }}
          >
            {/* Celebration particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(12)].map((_, i) => (
                <CelebrationParticle key={i} delay={i * 0.03} color={config.color} />
              ))}
            </div>

            {/* Glassmorphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm pointer-events-none" />

            {/* Animated background glow */}
            <motion.div
              className="absolute inset-0"
              style={{ background: `radial-gradient(circle at center, ${config.glow} 0%, transparent 70%)` }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Content */}
            <div className="relative p-4">
              {/* Header with close button */}
              <div className="flex items-start justify-between mb-3">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="relative"
                >
                  {/* Icon container */}
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg">
                    <span className="text-3xl">{item.icon}</span>
                  </div>

                  {/* Unlocking lock animation */}
                  <motion.div
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center bg-white/30 backdrop-blur-sm"
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.4, type: 'spring', stiffness: 400 }}
                  >
                    <motion.div
                      animate={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5, delay: 0.6, repeat: Infinity, repeatDelay: 1 }}
                    >
                      <Sparkles size={14} className="text-white" />
                    </motion.div>
                  </motion.div>
                </motion.div>

                <button
                  onClick={handleClose}
                  className="text-white/50 hover:text-white transition-colors shrink-0 p-1 hover:bg-white/20 rounded-lg"
                  aria-label="Close unlock notification"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Text content */}
              <div className="mb-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-2 mb-1"
                >
                  <Gift size={14} className="text-white/80" />
                  <span className="text-white/80 text-xs font-medium uppercase tracking-wider">
                    You Unlocked
                  </span>
                  {rarity !== 'common' && (
                    <span className="px-2 py-0.5 bg-white/20 rounded-full text-[9px] font-bold text-white">
                      {config.label}
                    </span>
                  )}
                </motion.div>

                <motion.h4
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="font-display font-bold text-xl text-white mb-1"
                >
                  {item.name}
                </motion.h4>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-white/80 text-sm"
                >
                  {item.description}
                </motion.p>
              </div>

              {/* View button */}
              {onView && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  onClick={handleView}
                  className="w-full px-4 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-white"
                >
                  <Eye size={16} />
                  View Your Rewards
                  <Zap size={14} className="ml-1 text-yellow-200" />
                </motion.button>
              )}
            </div>

            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5, ease: 'easeInOut' }}
            />

            {/* Bottom accent */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Container for managing multiple unlock toasts
interface UnlockToastContainerProps {
  toasts: Array<{ id: string; item: UnlockableItem }>;
  onRemove: (id: string) => void;
  onView?: (item: UnlockableItem) => void;
}

export function UnlockToastContainer({ toasts, onRemove, onView }: UnlockToastContainerProps) {
  return (
    <div className="fixed top-28 right-4 sm:right-6 z-50 flex flex-col gap-3 pointer-events-none max-h-[70vh] overflow-hidden">
      <AnimatePresence mode="popLayout">
        {toasts.slice(0, 4).map((toast, index) => {
          const item = toast.item;
          const rarity = item.rarity || 'common';
          const config = RARITY_CONFIG[rarity];

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 120, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: index * 4 }}
              exit={{ opacity: 0, x: 120, scale: 0.9 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 25,
                delay: index * 0.05,
              }}
              className="pointer-events-auto"
              style={{ zIndex: 50 - index }}
            >
              <div
                className="relative overflow-hidden rounded-2xl shadow-xl min-w-[260px] max-w-[280px]"
                style={{
                  background: `linear-gradient(135deg, ${config.color} 0%, ${config.color}cc 100%)`,
                }}
              >
                {/* Glass overlay */}
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm pointer-events-none" />

                {/* Content */}
                <div className="relative p-3">
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 shadow">
                      <span className="text-2xl">{item.icon}</span>
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[10px] text-white/70 uppercase tracking-wide">Unlocked</span>
                        {rarity !== 'common' && (
                          <span className="px-1.5 py-0.5 bg-white/20 rounded-full text-[8px] font-bold text-white">
                            {config.label}
                          </span>
                        )}
                      </div>
                      <p className="font-semibold text-sm text-white truncate">{item.name}</p>
                    </div>

                    {/* Close button */}
                    <button
                      onClick={() => onRemove(toast.id)}
                      className="text-white/40 hover:text-white transition-colors shrink-0 p-1 hover:bg-white/20 rounded-lg"
                      aria-label="Close"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  {/* View button */}
                  {onView && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      onClick={() => {
                        onView(item);
                        onRemove(toast.id);
                      }}
                      className="w-full mt-3 px-3 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all rounded-lg flex items-center justify-center gap-1.5 text-xs font-semibold text-white"
                    >
                      <Eye size={14} />
                      View
                    </motion.button>
                  )}
                </div>

                {/* Progress bar for auto-dismiss */}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-white/30"
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: 5, ease: 'linear' }}
                />
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Stack indicator */}
      {toasts.length > 4 && (
        <div className="pointer-events-auto px-3 py-2 bg-surface/90 backdrop-blur-md rounded-xl border border-primary/20 self-center">
          <span className="text-xs text-text-muted font-medium">
            +{toasts.length - 4} more unlock{toasts.length - 4 !== 1 ? 's' : ''}
          </span>
        </div>
      )}
    </div>
  );
}
