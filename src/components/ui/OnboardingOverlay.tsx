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

interface StepConfig {
  title: string;
  description: string;
  icon: React.ReactNode;
  hint: string;
}

const stepConfigs: Record<Exclude<OnboardingStep, null>, StepConfig> = {
  "draw-walls": {
    title: "Draw Walls",
    description:
      "Click and drag on the grid to create your enclosure. Form a complete shape with at least 4 walls.",
    icon: <Square size={32} strokeWidth={1.5} />,
    hint: "Start with a simple rectangle",
  },
  "select-fill": {
    title: "Select Fill Tool",
    description:
      "Select the paint bucket tool from the toolbar to begin defining your interior spaces.",
    icon: <PaintBucket size={32} strokeWidth={1.5} />,
    hint: "Locate the paint bucket icon",
  },
  "fill-room": {
    title: "Define Room",
    description:
      "Click inside your enclosed walls to establish a room. We'll automatically calculate area and perimeter.",
    icon: <PaintBucket size={32} strokeWidth={1.5} />,
    hint: "Click inside the walls",
  },
  complete: {
    title: "Room Created",
    description:
      "Excellent work. Your space is now defined. Continue building to expand your architectural vision.",
    icon: <Sparkles size={32} strokeWidth={1.5} />,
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
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [onboardingStep, wallCount, setOnboardingStep]);

  // Auto-advance from select-fill to fill-room when fill tool is selected
  useEffect(() => {
    if (onboardingStep === "select-fill" && currentTool === "fill") {
      setOnboardingStep("fill-room");
    }
  }, [onboardingStep, currentTool, setOnboardingStep]);

  // Auto-advance to complete when first room is created
  useEffect(() => {
    if (onboardingStep === "fill-room" && rooms.length > 0) {
      setOnboardingStep("complete");
      setShowCelebration(true);
    }
  }, [onboardingStep, rooms.length, setOnboardingStep]);

  // Auto-dismiss after completion
  useEffect(() => {
    if (onboardingStep === "complete") {
      const timer = setTimeout(() => {
        completeOnboarding();
      }, 4000);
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
    completeOnboarding();
  };

  const handleDismiss = () => {
    completeOnboarding();
  };

  return (
    <>
      {/* Bottom instruction card */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-slide-up w-full max-w-lg px-4">
        <div className="bg-surface/95 backdrop-blur-md rounded-[2rem] shadow-2xl p-8 relative border border-white/50 ring-1 ring-primary/5">
          {/* Close button */}
          {onboardingStep !== "complete" && (
            <button
              onClick={handleSkip}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-primary/5 transition-colors cursor-pointer group"
              title="Skip tutorial"
            >
              <X
                size={18}
                className="text-primary/40 group-hover:text-primary transition-colors"
                strokeWidth={1.5}
              />
            </button>
          )}

          <div className="flex items-start gap-6">
            {/* Icon */}
            <div
              className={`
              w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-colors duration-500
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
              <div className="flex items-center gap-3 mb-2">
                {onboardingStep !== "complete" && (
                  <span className="text-[10px] font-bold tracking-widest uppercase text-accent bg-accent/10 px-2 py-1 rounded-full">
                    Step {stepNumber}/3
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold text-primary">
                  {config.title}
                </h3>
              </div>
              <p className="font-sans text-text-muted leading-relaxed text-base">
                {config.description}
              </p>
              {config.hint && (
                <div className="mt-4 flex items-center gap-2 text-primary/80 font-medium text-sm bg-white/50 px-3 py-1.5 rounded-lg inline-flex border border-primary/5">
                  <ArrowRight size={14} />
                  {config.hint}
                </div>
              )}
            </div>
          </div>

          {/* Progress bar */}
          {onboardingStep !== "complete" && (
            <div className="mt-8 flex gap-2">
              {["draw-walls", "select-fill", "fill-room"].map((step, idx) => {
                const isComplete = stepNumber > idx + 1;
                const isCurrent = stepNumber === idx + 1;
                return (
                  <div
                    key={step}
                    className={`
                      h-1 flex-1 rounded-full transition-all duration-500
                      ${
                        isComplete
                          ? "bg-accent"
                          : isCurrent
                            ? "bg-primary"
                            : "bg-primary/10"
                      }
                    `}
                  />
                );
              })}
            </div>
          )}

          {/* Completion button */}
          {onboardingStep === "complete" && (
            <button
              onClick={handleDismiss}
              className="mt-6 w-full py-4 bg-primary text-white rounded-xl font-medium tracking-wide
                hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 
                flex items-center justify-center gap-2 cursor-pointer group"
            >
              <CheckCircle2
                size={20}
                className="group-hover:scale-110 transition-transform"
              />
              Start Designing
            </button>
          )}
        </div>
      </div>

      {/* Toolbar highlight for fill tool step */}
      {onboardingStep === "select-fill" && (
        <div className="absolute right-24 top-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="animate-pulse-soft flex items-center gap-3">
            <div className="bg-primary text-white px-4 py-2.5 rounded-xl shadow-xl text-sm font-bold tracking-wide flex items-center gap-2 font-display">
              <span className="font-sans">Select Tool</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      )}

      {/* Celebration confetti effect */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-30">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: "-20px",
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1.5 + Math.random()}s`,
              }}
            >
              <div
                className="w-2.5 h-2.5 rounded-sm shadow-sm"
                style={{
                  backgroundColor: [
                    "#2c4a3b", // Primary
                    "#d27d56", // Accent
                    "#e8dcc8", // Sand
                    "#b2d8d8", // Teal
                    "#ecc94b", // Yellow/Gold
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
