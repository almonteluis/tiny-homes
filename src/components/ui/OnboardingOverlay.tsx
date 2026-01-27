import { useEffect, useState } from "react";
import {
  Square,
  PaintBucket,
  CheckCircle2,
  ArrowRight,
  X,
  Sparkles,
} from "lucide-react";
import { useGameStateStore, OnboardingStep } from "../../stores/gameStateStore";
import { useDesignStore } from "../../stores/designStore";
import { useToolStore } from "../../stores/toolStore";

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    navigator.vibrate(type === 'light' ? 10 : 20);
  }
};

interface StepConfig {
  title: string;
  description: string;
  icon: React.ReactNode;
  hint: string;
}

const stepConfigs: Record<Exclude<OnboardingStep, null>, StepConfig> = {
  "draw-walls": {
    title: "Draw your first wall",
    description:
      "Tap and drag to create walls. Form any shape—a room starts with just 4 walls.",
    icon: <Square size={28} strokeWidth={1.5} />,
    hint: "Try a rectangle to start",
  },
  "select-fill": {
    title: "Make it a room",
    description:
      "Tap the paint bucket to fill your space. Watch it calculate area instantly.",
    icon: <PaintBucket size={28} strokeWidth={1.5} />,
    hint: "Tap the paint bucket icon",
  },
  "fill-room": {
    title: "Bring it to life",
    description:
      "Tap inside your walls to define the room. Costs update in real time as you build.",
    icon: <PaintBucket size={28} strokeWidth={1.5} />,
    hint: "Tap anywhere inside",
  },
  complete: {
    title: "Nice work!",
    description:
      "You've created your first room. Keep going—add more rooms, furniture, and watch your design take shape.",
    icon: <Sparkles size={28} strokeWidth={1.5} />,
    hint: "",
  },
};

export function OnboardingOverlay() {
  const {
    onboardingStep,
    setOnboardingStep,
    completeOnboarding,
    showTutorial,
  } = useGameStateStore();
  const { cells, rooms } = useDesignStore();
  const { currentTool } = useToolStore();
  const [wallCount, setWallCount] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  // Count walls when cells change
  useEffect(() => {
    let count = 0;
    cells.forEach((cell) => {
      if (cell.type === "wall") count++;
    });
    setWallCount(count);
  }, [cells]);

  // Auto-advance from draw-walls to select-fill when enough walls exist
  useEffect(() => {
    if (onboardingStep === "draw-walls" && wallCount >= 4) {
      const timer = setTimeout(() => {
        setOnboardingStep("select-fill");
        triggerHaptic('medium');
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [onboardingStep, wallCount, setOnboardingStep]);

  // Auto-advance from select-fill to fill-room when fill tool is selected
  useEffect(() => {
    if (onboardingStep === "select-fill" && currentTool === "fill") {
      setOnboardingStep("fill-room");
      triggerHaptic('medium');
    }
  }, [onboardingStep, currentTool, setOnboardingStep]);

  // Auto-advance to complete when first room is created
  useEffect(() => {
    if (onboardingStep === "fill-room" && rooms.length > 0) {
      setOnboardingStep("complete");
      setShowCelebration(true);
      triggerHaptic('medium');
    }
  }, [onboardingStep, rooms.length, setOnboardingStep]);

  // Auto-dismiss after completion (reduced time for better UX)
  useEffect(() => {
    if (onboardingStep === "complete") {
      const timer = setTimeout(() => {
        completeOnboarding();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [onboardingStep, completeOnboarding]);

  if (!onboardingStep || showTutorial) return null;

  const config = stepConfigs[onboardingStep];
  const stepNumber =
    onboardingStep === "draw-walls"
      ? 1
      : onboardingStep === "select-fill"
        ? 2
        : onboardingStep === "fill-room"
          ? 3
          : 4;

  const handleSkip = () => {
    triggerHaptic('light');
    completeOnboarding();
  };

  const handleDismiss = () => {
    triggerHaptic('medium');
    completeOnboarding();
  };

  return (
    <>
      {/* Bottom instruction card - mobile optimized */}
      <div className="absolute bottom-16 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 animate-slide-up w-full max-w-md sm:max-w-lg px-4">
        <div className="bg-surface/98 backdrop-blur-md rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl p-5 sm:p-8 relative border border-white/50 ring-1 ring-primary/5">
          {/* Close button */}
          {onboardingStep !== "complete" && (
            <button
              onClick={handleSkip}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full hover:bg-primary/5 transition-colors active:scale-95"
              aria-label="Skip tutorial"
            >
              <X
                size={16}
                className="sm:size-18 text-primary/40 hover:text-primary transition-colors"
                strokeWidth={1.5}
              />
            </button>
          )}

          <div className="flex items-start gap-4 sm:gap-6">
            {/* Icon - smaller on mobile */}
            <div
              className={`
              w-14 h-14 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-colors duration-300
              ${
                onboardingStep === "complete"
                  ? "bg-accent/10 text-accent"
                  : "bg-primary/5 text-primary"
              }
            `}
            >
              {config.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 pt-1">
              <div className="flex items-center gap-2 sm:gap-3 mb-2">
                {onboardingStep !== "complete" && (
                  <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-accent bg-accent/10 px-2 py-1 rounded-full">
                    {stepNumber} of 3
                  </span>
                )}
                <h3 className="font-display text-xl sm:text-2xl font-bold text-primary leading-tight">
                  {config.title}
                </h3>
              </div>
              <p className="font-sans text-text-muted leading-relaxed text-sm sm:text-base">
                {config.description}
              </p>
              {config.hint && (
                <div className="mt-3 sm:mt-4 flex items-center gap-2 text-primary/80 font-medium text-xs sm:text-sm bg-white/50 px-3 py-1.5 rounded-lg inline-flex border border-primary/5">
                  <ArrowRight size={12} className="sm:size-14" />
                  {config.hint}
                </div>
              )}
            </div>
          </div>

          {/* Progress bar - goal gradient effect */}
          {onboardingStep !== "complete" && (
            <div className="mt-5 sm:mt-8 flex gap-1.5 sm:gap-2">
              {["draw-walls", "select-fill", "fill-room"].map((step, idx) => {
                const isComplete = stepNumber > idx + 1;
                const isCurrent = stepNumber === idx + 1;
                return (
                  <div
                    key={step}
                    className={`
                      h-1.5 flex-1 rounded-full transition-all duration-300
                      ${
                        isComplete
                          ? "bg-gradient-to-r from-accent to-accent/80"
                          : isCurrent
                            ? "bg-gradient-to-r from-primary to-primary/80"
                            : "bg-primary/10"
                      }
                    `}
                  />
                );
              })}
            </div>
          )}

          {/* Completion button - enhanced for mobile */}
          {onboardingStep === "complete" && (
            <button
              onClick={handleDismiss}
              className="mt-4 sm:mt-6 w-full py-3.5 sm:py-4 bg-primary text-white rounded-xl font-medium tracking-wide
                hover:bg-primary/90 active:bg-primary/95 transition-all shadow-lg hover:shadow-xl active:scale-[0.98]
                flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <CheckCircle2
                size={18}
                className="sm:size-20"
              />
              Keep Building
            </button>
          )}
        </div>
      </div>

      {/* Toolbar highlight for fill tool step - hidden on mobile */}
      {onboardingStep === "select-fill" && (
        <div className="hidden lg:block absolute right-24 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="animate-pulse-soft flex items-center gap-3">
            <div className="bg-primary text-white px-4 py-2.5 rounded-xl shadow-xl text-sm font-bold tracking-wide flex items-center gap-2 font-display">
              <span className="font-sans">Select Tool</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      )}

      {/* Celebration confetti effect - optimized */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: "-20px",
                animationDelay: `${Math.random() * 0.4}s`,
                animationDuration: `${1.2 + Math.random() * 0.6}s`,
              }}
            >
              <div
                className="w-2 h-2 rounded-sm shadow-sm"
                style={{
                  backgroundColor: [
                    "#2c4a3b",
                    "#d27d56",
                    "#e8dcc8",
                    "#b2d8d8",
                    "#ecc94b",
                  ][i % 5],
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
