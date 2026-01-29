import { memo, useEffect, useRef, useState } from "react";
import { Sparkles, TrendingUp, Lightbulb } from "lucide-react";
import { useXPStore } from "../../stores/xpStore";
import { useHintStore } from "../../stores/hintStore";
import { useJuice } from "../../hooks/useJuice";
import { PROGRESSION_CONFIG } from "../../constants/progression";

interface XPBarProps {
  className?: string;
  compact?: boolean;
}

// Animated number component
const AnimatedXPNumber = memo(function AnimatedXPNumber({
  value,
}: {
  value: number;
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValue = useRef(value);
  const animationRef = useRef<number>();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const startValue = previousValue.current;
    const endValue = value;
    const duration = 300;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(
        startValue + (endValue - startValue) * easeOut,
      );

      setDisplayValue(currentValue);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
    previousValue.current = value;

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [value]);

  return <span className="tabular-nums">{displayValue}</span>;
});

export const XPBar = memo(function XPBar({
  className = "",
  compact = false,
}: XPBarProps) {
  const { totalXP, currentLevelId, xpInCurrentLevel, xpToNextLevel, addXP } =
    useXPStore();
  const addFreeHints = useHintStore((s) => s.addFreeHints);
  const { trigger } = useJuice();
  const [showAdd, setShowAdd] = useState(false);
  const [addedXP, setAddedXP] = useState(0);
  const [showHintAward, setShowHintAward] = useState(false);

  // Listen for XP gain events
  useEffect(() => {
    const handleXPGain = (
      event: CustomEvent<{ amount: number; source: string }>,
    ) => {
      setAddedXP(event.detail.amount);
      setShowAdd(true);
      addXP(event.detail.amount, event.detail.source);

      setTimeout(() => {
        setShowAdd(false);
      }, 1500);
    };

    window.addEventListener("xp-gain" as any, handleXPGain);
    return () => window.removeEventListener("xp-gain" as any, handleXPGain);
  }, [addXP]);

  // Listen for level-up events to award hints
  useEffect(() => {
    const handleLevelUp = (_event: CustomEvent<{ newLevelId: string }>) => {
      // Trigger multi-sensory feedback
      trigger("level_up");
      addFreeHints(1);
      setShowHintAward(true);

      setTimeout(() => {
        setShowHintAward(false);
      }, 3000);
    };

    window.addEventListener("level-up" as any, handleLevelUp);
    return () => window.removeEventListener("level-up" as any, handleLevelUp);
  }, [addFreeHints, trigger]);

  const progressPercentage =
    xpToNextLevel > 0 ? (xpInCurrentLevel / xpToNextLevel) * 100 : 100;

  const currentIdx = PROGRESSION_CONFIG.levels.findIndex(
    (l) => l.id === currentLevelId,
  );
  const currentLevelDef = PROGRESSION_CONFIG.levels[currentIdx];
  const nextLevelDef = PROGRESSION_CONFIG.levels[currentIdx + 1];

  if (compact) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div className="relative">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "rgba(45, 90, 61, 0.1)" }}
          >
            <Sparkles size={14} className="text-primary" strokeWidth={2} />
          </div>
          {/* XP popup animation */}
          {showAdd && (
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-accent animate-bounce">
              +{addedXP}
            </div>
          )}
          {/* Hint award popup */}
          {showHintAward && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-0.5">
              <div className="flex items-center gap-1 text-xs font-bold text-amber-500 animate-bounce">
                <Lightbulb size={10} className="fill-amber-500" />
                <span>+1 Hint</span>
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-[8px] font-mono text-primary/40 uppercase tracking-wider">
            {currentLevelDef?.title || "Apprentice"}
          </span>
          <span className="text-xs font-bold text-primary tabular-nums">
            {totalXP} XP
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`
        relative bg-[#F8F6F1]/95 backdrop-blur-sm
        border border-white/50
        rounded-2xl px-4 py-2.5
        shadow-lg
        transition-all duration-300
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "rgba(45, 90, 61, 0.1)" }}
          >
            <Sparkles size={16} className="text-primary" strokeWidth={2} />
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-primary/40">
              Level {currentIdx + 1}
            </span>
            <span className="text-sm font-display font-semibold text-primary">
              {currentLevelDef?.title || "Apprentice"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <TrendingUp size={12} className="text-primary/30" />
          <span className="text-sm font-bold tabular-nums text-primary">
            <AnimatedXPNumber value={totalXP} />
          </span>
          <span className="text-xs text-primary/40">XP</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative h-2.5 bg-primary/10 rounded-full overflow-hidden">
        {/* Ticks */}
        <div className="absolute inset-0 flex">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex-1 border-r border-primary/10" />
          ))}
        </div>

        {/* Animated progress fill */}
        <div
          className="h-full transition-all duration-500 ease-out relative overflow-hidden"
          style={{
            width: `${Math.min(progressPercentage, 100)}%`,
            background: `linear-gradient(90deg, ${currentLevelDef?.rewards.themeColor || "#CD7F32"} 0%, ${
              nextLevelDef?.rewards.themeColor || "#C0C0C0"
            } 100%)`,
          }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* XP popup */}
        {showAdd && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-bold text-white drop-shadow-lg animate-bounce">
              +{addedXP}
            </span>
          </div>
        )}

        {/* Hint award popup */}
        {showHintAward && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-500 rounded-full animate-bounce">
              <Lightbulb size={8} className="text-white fill-white" />
              <span className="text-[9px] font-bold text-white">+1 Hint</span>
            </div>
          </div>
        )}
      </div>

      {/* Progress text with hint award */}
      <div className="flex justify-between mt-1.5">
        <span className="text-[8px] font-mono text-primary/30 tabular-nums">
          {xpInCurrentLevel} / {xpToNextLevel} XP
        </span>
        <div className="flex items-center gap-2">
          {showHintAward && (
            <span className="text-[8px] font-mono text-amber-500 flex items-center gap-1">
              <Lightbulb size={8} className="fill-amber-500" />
              +1 Hint
            </span>
          )}
          {nextLevelDef && (
            <span className="text-[8px] font-mono text-primary/30">
              Next: {nextLevelDef.title}
            </span>
          )}
        </div>
      </div>
    </div>
  );
});
