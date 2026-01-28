import { useState, useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface XPRewardToastProps {
  amount: number;
  source: string;
  onClose: () => void;
}

export function XPRewardToast({ amount, source, onClose }: XPRewardToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 2000);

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
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed top-32 right-6 z-50"
        >
          <div
            className="
              relative overflow-hidden
              bg-gradient-to-r from-primary to-accent
              rounded-2xl shadow-2xl
              p-4 flex items-center gap-3
              min-w-[200px]
            "
          >
            {/* Sparkle decorations */}
            <div className="absolute top-2 right-2">
              <Sparkles size={14} className="text-white/40 animate-pulse-soft" />
            </div>

            {/* Icon */}
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-inner">
                <Sparkles size={24} className="text-white" />
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-white/30 blur-xl -z-10" />
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-white font-bold text-lg tabular-nums">+{amount}</span>
                <span className="text-white/80 text-sm font-medium">XP</span>
              </div>
              <p className="text-white/70 text-xs capitalize">{source}</p>
            </div>

            {/* Close button */}
            <button
              onClick={handleClose}
              className="text-white/50 hover:text-white transition-colors shrink-0"
              aria-label="Close XP reward notification"
            >
              <X size={16} />
            </button>

            {/* Shimmer effect */}
            <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Container for managing multiple toasts
interface XPToastContainerProps {
  toasts: Array<{ id: string; amount: number; source: string }>;
  onRemove: (id: string) => void;
}

export function XPToastContainer({ toasts, onRemove }: XPToastContainerProps) {
  return (
    <div className="fixed top-32 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast, index) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25,
              delay: index * 0.05,
            }}
            style={{ y: index * -10 }}
            className="pointer-events-auto"
          >
            <div
              className="
                relative overflow-hidden
                bg-gradient-to-r from-primary to-accent
                rounded-2xl shadow-2xl
                p-3 flex items-center gap-3
                min-w-[180px]
              "
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                <Sparkles size={18} className="text-white" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-white font-bold text-base tabular-nums">+{toast.amount}</span>
                  <span className="text-white/70 text-xs">XP</span>
                </div>
                <p className="text-white/60 text-[10px] truncate capitalize">{toast.source}</p>
              </div>

              {/* Close button */}
              <button
                onClick={() => onRemove(toast.id)}
                className="text-white/40 hover:text-white transition-colors shrink-0"
                aria-label="Close"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
