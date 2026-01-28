import { memo, useState } from 'react';
import { Lightbulb, Sparkles } from 'lucide-react';
import { useHintStore } from '../../stores/hintStore';
import { useBudgetCalculation } from '../../hooks/useBudgetCalculation';

const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    const duration = type === 'light' ? 5 : 10;
    navigator.vibrate(duration);
  }
};

interface HintButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export const HintButton = memo(function HintButton({ onClick, disabled = false }: HintButtonProps) {
  const availableHints = useHintStore((state) => state.availableHints);
  const { isOverBudget } = useBudgetCalculation();
  const [isPressed, setIsPressed] = useState(false);

  // Button is disabled if over budget and no free hints
  const isDisabled = disabled || (isOverBudget && availableHints === 0);

  const handleClick = () => {
    if (!isDisabled) {
      setIsPressed(true);
      triggerHaptic('medium');
      setTimeout(() => setIsPressed(false), 150);
      onClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isDisabled}
      className={`
        relative flex items-center justify-center
        w-12 h-12 sm:w-14 sm:h-14
        rounded-2xl
        transition-all duration-300
        ${isPressed ? 'scale-95' : 'active:scale-95'}
        ${isDisabled
          ? 'opacity-40 cursor-not-allowed bg-surface/60 border-primary/10'
          : 'bg-surface/95 border-primary/20 hover:bg-surface hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5'
        }
        border-2 shadow-lg backdrop-blur-md
      `}
      aria-label={`Hints available: ${availableHints}`}
    >
      {/* Background glow effect */}
      {!isDisabled && availableHints > 0 && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-200/20 to-orange-200/10 animate-pulse-slow" />
      )}

      {/* Lightbulb icon */}
      <div className="relative z-10">
        <Lightbulb
          size={20}
          className={`transition-colors duration-200 ${
            isDisabled
              ? 'text-primary/30'
              : availableHints > 0
                ? 'text-amber-500'
                : 'text-primary/50'
          }`}
          strokeWidth={2.5}
          fill={availableHints > 0 ? 'currentColor' : 'none'}
          fillOpacity={availableHints > 0 ? 0.2 : 0}
        />
      </div>

      {/* Sparkle effects for available hints */}
      {!isDisabled && availableHints > 0 && (
        <>
          <Sparkles size={8} className="absolute -top-1 -right-1 text-amber-400 animate-pulse" />
          <Sparkles size={6} className="absolute -bottom-0.5 -left-0.5 text-orange-400 animate-pulse delay-100" />
        </>
      )}

      {/* Hints count badge */}
      <div
        className={`
          absolute -top-1 -right-1
          flex items-center justify-center
          w-5 h-5 sm:w-6 sm:h-6
          rounded-full
          text-[10px] sm:text-xs font-bold font-mono
          transition-all duration-200
          ${availableHints > 0
            ? 'bg-accent text-white shadow-md'
            : 'bg-primary/20 text-primary/40'
          }
        `}
      >
        {availableHints}
      </div>

      {/* Disabled overlay */}
      {isDisabled && (
        <div className="absolute inset-0 rounded-2xl bg-black/5" />
      )}
    </button>
  );
});
