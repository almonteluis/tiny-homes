import { useState, useEffect, memo } from "react";
import { Flame, X, Sparkles, Calendar, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useStreakStore } from "../../stores/streakStore";

interface DailyChallengeModalProps {
  onAccept?: () => void;
  onDismiss?: () => void;
}

// Haptic feedback helper
const triggerHaptic = (type: "light" | "medium" | "heavy" = "light") => {
  if ("vibrate" in navigator) {
    const duration = type === "light" ? 5 : type === "medium" ? 15 : 25;
    navigator.vibrate(duration);
  }
};

export const DailyChallengeModal = memo(function DailyChallengeModal({
  onAccept,
  onDismiss,
}: DailyChallengeModalProps) {
  const { dailyChallenge, currentStreak } = useStreakStore();
  const [isOpen, setIsOpen] = useState(false);
  const [hasShownToday, setHasShownToday] = useState(false);

  // Check if we should show the modal
  useEffect(() => {
    console.log("[DailyChallengeModal] useEffect running", { dailyChallenge: !!dailyChallenge, isOpen });

    const today = new Date().toISOString().split("T")[0];
    const lastShown = localStorage.getItem("tiny-homes-daily-challenge-shown");

    // Debug logging
    console.log("[DailyChallengeModal] Check:", {
      dailyChallenge,
      hasShownToday,
      lastShown,
      today,
      shouldShow: dailyChallenge && !hasShownToday && lastShown !== today && !dailyChallenge.isCompleted,
    });

    // Only proceed if we have a challenge
    if (!dailyChallenge) return;

    if (!hasShownToday && lastShown !== today && !dailyChallenge.isCompleted) {
      console.log("[DailyChallengeModal] Setting timeout to open modal");
      // Small delay for dramatic effect
      const timer = setTimeout(() => {
        console.log("[DailyChallengeModal] Timeout fired, setting isOpen to true");
        setIsOpen(true);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      console.log("[DailyChallengeModal] Modal NOT showing because:", {
        hasShownToday,
        lastShown,
        isCompleted: dailyChallenge.isCompleted,
        condition: !hasShownToday && lastShown !== today && !dailyChallenge.isCompleted,
      });
    }
  }, [dailyChallenge, hasShownToday]);

  const handleAccept = () => {
    const today = new Date().toISOString().split("T")[0];
    localStorage.setItem("tiny-homes-daily-challenge-shown", today);
    setHasShownToday(true);
    setIsOpen(false);
    triggerHaptic("medium");
    onAccept?.();
  };

  const handleDismiss = () => {
    const today = new Date().toISOString().split("T")[0];
    localStorage.setItem("tiny-homes-daily-challenge-shown", today);
    setHasShownToday(true);
    setIsOpen(false);
    triggerHaptic("light");
    onDismiss?.();
  };

  if (!dailyChallenge) return null;

  // Debug: Log when component renders with isOpen state
  console.log("[DailyChallengeModal] Render:", { isOpen, dailyChallenge: dailyChallenge.title });

  const challengeTypeColors: Record<string, string> = {
    BUDGET_SAVING: "from-amber-500 to-orange-600",
    MATH_QUIZ: "from-blue-500 to-indigo-600",
    BRICK_PLACEMENT: "from-green-500 to-emerald-600",
    LOGIN: "from-purple-500 to-violet-600",
    // Fallbacks for compatibility
    "budget-cap": "from-amber-500 to-orange-600",
    constraint: "from-blue-500 to-indigo-600",
    speed: "from-green-500 to-emerald-600",
    theme: "from-purple-500 to-violet-600",
  };

  const gradientClass =
    challengeTypeColors[dailyChallenge.type] ||
    challengeTypeColors["constraint"] ||
    "from-gray-500 to-slate-600";

  // TEMP: Debug - render without AnimatePresence
  console.log("[DailyChallengeModal] Returning JSX, isOpen:", isOpen);

  return (
    <>
      {/* TEMP: Debug - render without AnimatePresence to test */}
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
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="pointer-events-auto w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="
                  relative overflow-hidden
                  bg-[#F8F6F1]/95 backdrop-blur-md
                  border border-white/50
                  rounded-[2rem] shadow-2xl
                  p-6
                "
              >
                {/* Decorative header */}
                <div
                  className={`absolute top-0 left-0 right-0 h-24 bg-gradient-to-br ${gradientClass} opacity-10`}
                />

                {/* Close button */}
                <button
                  onClick={handleDismiss}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors"
                  aria-label="Close daily challenge"
                >
                  <X size={16} className="text-primary/50" />
                </button>

                {/* Header */}
                <div className="relative mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradientClass} flex items-center justify-center shadow-lg`}
                    >
                      <Flame size={24} className="text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-primary/40">
                          Daily Challenge
                        </span>
                        <span className="px-2 py-0.5 bg-accent/10 rounded-full text-[9px] font-bold text-accent uppercase">
                          Today
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-primary/60">
                        <Calendar size={12} />
                        <span className="font-mono text-xs">
                          {new Date().toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Current streak display */}
                  {currentStreak > 0 && (
                    <div className="flex items-center gap-2 mt-4 bg-accent/10 rounded-xl px-3 py-2">
                      <Flame size={16} className="text-accent" />
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-accent tabular-nums">
                          {currentStreak}
                        </span>
                        <span className="text-xs text-accent/70">
                          day streak
                        </span>
                      </div>
                      {currentStreak >= 7 && (
                        <span className="ml-auto text-[9px] font-mono text-accent/60">
                          🔥 Hot!
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Challenge content */}
                <div className="relative mb-6">
                  <h2 className="text-2xl font-display font-semibold text-primary mb-2">
                    {dailyChallenge.title}
                  </h2>
                  <p className="text-primary/70 text-sm leading-relaxed">
                    {dailyChallenge.description}
                  </p>
                </div>

                {/* XP reward banner */}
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
                            +{dailyChallenge.reward.xp}
                          </span>
                          <span className="text-white/80 text-sm">XP</span>
                        </div>
                        {dailyChallenge.reward.currency > 0 && (
                          <div className="flex items-baseline gap-1">
                            <span className="text-xl font-bold text-white tabular-nums">
                              +{dailyChallenge.reward.currency}
                            </span>
                            <span className="text-white/80 text-sm">Coins</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <CheckCircle2 size={24} className="text-white/40" />
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleDismiss}
                    className="
                      flex-1 px-4 py-3 rounded-xl
                      bg-black/5 hover:bg-black/10
                      text-primary/60 hover:text-primary
                      font-medium text-sm
                      transition-all duration-200
                    "
                  >
                    Maybe Later
                  </button>
                  <button
                    onClick={handleAccept}
                    className={`
                      flex-1 px-4 py-3 rounded-xl
                      bg-gradient-to-r ${gradientClass}
                      text-white font-semibold text-sm
                      shadow-lg hover:shadow-xl
                      transition-all duration-200
                      active:scale-95
                    `}
                  >
                    Accept Challenge
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </>
  );
});
