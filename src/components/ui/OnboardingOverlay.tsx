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
    title: "Step 1: Draw Walls",
    description:
      "Click and drag on the grid to draw walls. Create an enclosed shape (like a rectangle) with at least 4 walls.",
    icon: <Square size={32} className="text-primary" />,
    hint: "Tip: Draw a simple rectangle shape to start!",
  },
  "select-fill": {
    title: "Step 2: Select Fill Tool",
    description:
      "Great! Now click the Fill tool (paint bucket icon) in the toolbar on the right.",
    icon: <PaintBucket size={32} className="text-primary" />,
    hint: "Look for the paint bucket icon in the toolbar →",
  },
  "fill-room": {
    title: "Step 3: Fill Your Room",
    description:
      "Click inside your enclosed walls to create a room. The area will fill with color!",
    icon: <PaintBucket size={32} className="text-primary" />,
    hint: "Click anywhere inside your walls!",
  },
  complete: {
    title: "You Created a Room!",
    description:
      "Awesome! Your first room is complete. The room's area and perimeter are now calculated. Keep building to create more rooms!",
    icon: <Sparkles size={32} className="text-yellow-500" />,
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
      // Small delay to let user see their walls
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

  // Don't show onboarding while tutorial is showing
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
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 animate-fade-in">
        <div className="bg-white rounded-2xl shadow-xl p-4 max-w-md relative">
          {/* Close button */}
          {onboardingStep !== "complete" && (
            <button
              onClick={handleSkip}
              className="absolute -top-2 -right-2 p-1.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors cursor-pointer"
              title="Skip tutorial"
            >
              <X size={14} className="text-gray-500" />
            </button>
          )}

          <div className="flex items-start gap-4">
            {/* Icon */}
            <div
              className={`
              w-16 h-16 rounded-xl flex items-center justify-center shrink-0
              ${onboardingStep === "complete" ? "bg-yellow-100" : "bg-primary/10"}
            `}
            >
              {config.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {onboardingStep !== "complete" && (
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    {stepNumber}/3
                  </span>
                )}
                <h3 className="font-bold text-text-primary">{config.title}</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {config.description}
              </p>
              {config.hint && (
                <p className="text-xs text-primary font-medium mt-2 flex items-center gap-1">
                  <ArrowRight size={12} />
                  {config.hint}
                </p>
              )}
            </div>
          </div>

          {/* Progress bar */}
          {onboardingStep !== "complete" && (
            <div className="mt-4 flex gap-1.5">
              {["draw-walls", "select-fill", "fill-room"].map((step, idx) => {
                const isComplete = stepNumber > idx + 1;
                const isCurrent = stepNumber === idx + 1;
                return (
                  <div
                    key={step}
                    className={`
                      h-1.5 flex-1 rounded-full transition-colors
                      ${isComplete ? "bg-primary" : isCurrent ? "bg-primary/50" : "bg-gray-200"}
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
              className="mt-4 w-full py-2.5 bg-primary text-white rounded-xl font-medium
                hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 size={18} />
              Got it, let's build!
            </button>
          )}
        </div>
      </div>

      {/* Toolbar highlight for fill tool step */}
      {onboardingStep === "select-fill" && (
        <div className="absolute right-20 top-1/2 -translate-y-1/2 -mt-28 z-20 pointer-events-none">
          <div className="animate-pulse">
            <div className="bg-primary text-white px-3 py-2 rounded-lg shadow-lg text-sm font-medium flex items-center gap-2">
              Click here
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      )}

      {/* Celebration confetti effect */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: "-20px",
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            >
              <div
                className="w-3 h-3 rounded-sm"
                style={{
                  backgroundColor: [
                    "#3B82F6",
                    "#10B981",
                    "#F59E0B",
                    "#EF4444",
                    "#8B5CF6",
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
