import { useState, useEffect } from 'react';
import { Lock, X, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface UnlockableItem {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface UnlockToastProps {
  item: UnlockableItem;
  onClose: () => void;
  onView?: () => void;
}

export function UnlockToast({ item, onClose, onView }: UnlockToastProps) {
  const [isVisible, setIsVisible] = useState(true);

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

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed top-40 right-6 z-50"
        >
          <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-accent/90 text-white rounded-2xl shadow-2xl min-w-[280px] max-w-sm">
            {/* Glassmorphism overlay */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm pointer-events-none" />

            {/* Content */}
            <div className="relative p-4 flex items-start gap-4">
              {/* Icon with glow */}
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl shadow-lg">
                  {item.icon}
                </div>
                {/* Animated glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-accent/50 blur-xl -z-10"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                {/* Unlocking lock animation */}
                <motion.div
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center"
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 400 }}
                >
                  <Lock size={12} className="text-white" strokeWidth={3} />
                </motion.div>
              </div>

              {/* Text content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-bold text-lg">New Unlock!</h4>
                  <button
                    onClick={handleClose}
                    className="text-white/50 hover:text-white transition-colors shrink-0"
                    aria-label="Close unlock notification"
                  >
                    <X size={16} />
                  </button>
                </div>
                <p className="font-semibold text-white/90 text-sm mb-0.5">{item.name}</p>
                <p className="text-xs text-white/70">{item.description}</p>
              </div>
            </div>

            {/* View button */}
            {onView && (
              <motion.button
                onClick={() => {
                  onView();
                  handleClose();
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="relative w-full px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors flex items-center justify-center gap-2 text-sm font-medium border-t border-white/10"
              >
                <Eye size={16} />
                View New Items
              </motion.button>
            )}

            {/* Sparkle decorations */}
            <div className="absolute top-2 right-2 text-white/20 text-xs">✨</div>
            <div className="absolute bottom-2 left-2 text-white/20 text-xs">✨</div>

            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' }}
            />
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
    <div className="fixed top-40 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast, index) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25,
              delay: index * 0.05,
            }}
            style={{ y: index * -10 }}
            className="pointer-events-auto"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-accent/90 text-white rounded-2xl shadow-xl min-w-[260px] max-w-[280px]">
              {/* Glassmorphism overlay */}
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm pointer-events-none" />

              {/* Content */}
              <div className="relative p-3 flex items-start gap-3">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl shrink-0 shadow">
                  {toast.item.icon}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <p className="text-[10px] text-white/60 uppercase tracking-wide">New Unlock</p>
                      <p className="font-semibold text-sm text-white/90">{toast.item.name}</p>
                    </div>
                    <button
                      onClick={() => onRemove(toast.id)}
                      className="text-white/40 hover:text-white transition-colors shrink-0"
                      aria-label="Close"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* View button */}
              {onView && (
                <button
                  onClick={() => {
                    onView(toast.item);
                    onRemove(toast.id);
                  }}
                  className="relative w-full px-3 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors flex items-center justify-center gap-1.5 text-xs font-medium border-t border-white/10"
                >
                  <Eye size={14} />
                  View
                </button>
              )}

              {/* Decorative sparkles */}
              <div className="absolute top-1 right-1 text-white/10 text-[10px]">✨</div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
