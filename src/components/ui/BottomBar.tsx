import {
  Calculator,
  Users,
  Download,
  Save,
  GraduationCap,
  AlertCircle,
  Sparkles,
  Trophy,
  Target,
} from "lucide-react";
import { useState } from "react";
import { useDesignStore } from "../../stores/designStore";
import { useBudgetCalculation } from "../../hooks/useBudgetCalculation";
import { downloadDesign, saveDesign } from "../../utils/storage";
import { HintButton } from "./HintButton";
import { HintModal } from "./HintModal";

// Haptic feedback helper
const triggerHaptic = (type: "light" | "medium" | "heavy" = "light") => {
  if ("vibrate" in navigator) {
    const duration = type === "light" ? 5 : type === "medium" ? 10 : 20;
    navigator.vibrate(duration);
  }
};

interface BottomBarProps {
  onOpenQuestionCreator: () => void;
  onOpenMathChallenge: () => void;
  onOpenSaveLoad?: () => void;
  onOpenAchievements?: () => void;
  onOpenChallenges?: () => void;
  onQuickSave?: () => void;
  lastSaveStatus?: "idle" | "saving" | "saved";
}

// Individual action button with refined styling
function ActionButton({
  icon: Icon,
  label,
  onClick,
  disabled,
  variant = "default",
  showTooltip,
  tooltipText,
}: {
  icon: React.ComponentType<any>;
  label?: string | null;
  onClick: () => void;
  disabled?: boolean;
  variant?: "default" | "primary" | "danger";
  showTooltip?: boolean;
  tooltipText?: string;
}) {
  const baseStyles =
    "relative flex items-center justify-center transition-all duration-300 active:scale-95";
  const variantStyles = {
    default: "text-primary/60 hover:text-primary hover:bg-primary/5",
    primary: "text-white",
    danger: "text-red-500/60 hover:text-red-500 hover:bg-red-500/5",
  };

  return (
    <div className="relative group">
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseStyles} ${variantStyles[variant]} ${disabled ? "opacity-30 cursor-not-allowed" : ""}`}
        aria-label={label || undefined}
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center">
          <Icon size={18} />
        </div>
        {label !== undefined && label !== null && (
          <span className="hidden sm:inline ml-2 text-xs font-semibold uppercase tracking-wider">
            {label}
          </span>
        )}
      </button>

      {/* Hover tooltip */}
      {showTooltip && tooltipText && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 bg-primary text-white text-[10px] font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-primary rotate-45" />
          {tooltipText}
        </div>
      )}
    </div>
  );
}

export function BottomBar({
  onOpenQuestionCreator,
  onOpenMathChallenge,
  onOpenSaveLoad,
  onOpenAchievements,
  onOpenChallenges,
  onQuickSave,
  lastSaveStatus = "idle",
}: BottomBarProps) {
  const { rooms, houseType, cells, furniture, doors, windows } =
    useDesignStore();
  const { isOverBudget, budgetCap } = useBudgetCalculation();

  const [isHintModalOpen, setIsHintModalOpen] = useState(false);

  const hasRooms = rooms.length > 0;
  const canChallenge = hasRooms && !isOverBudget;

  const handleExport = () => {
    triggerHaptic("medium");
    const designId = `design_${Date.now()}`;
    const design = saveDesign(
      designId,
      "My Tiny House",
      houseType,
      cells,
      rooms,
      furniture,
      doors,
      windows,
    );
    downloadDesign(design);
  };

  return (
    <>
      <div className="absolute bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 lg:bottom-6 z-10 select-none">
        <div className="flex items-center gap-2">
          {/* Hint Button */}
          <HintButton
            onClick={() => {
              setIsHintModalOpen(true);
              triggerHaptic("light");
            }}
          />

          {/* Challenge Button - Featured */}
          <div className="relative group">
            <button
              onClick={() => {
                onOpenMathChallenge();
                triggerHaptic("medium");
              }}
              disabled={!canChallenge}
              className={`
              relative flex items-center gap-2.5 px-5 py-3 rounded-2xl border-2 text-sm font-display font-bold uppercase tracking-wider
              transition-all duration-300 overflow-hidden shadow-lg
              ${
                canChallenge
                  ? "bg-gradient-to-r from-accent to-accent/90 text-white border-accent hover:shadow-accent/30 hover:shadow-xl hover:-translate-y-0.5"
                  : isOverBudget
                    ? "bg-red-500/10 text-red-500/70 border-red-500/30 cursor-not-allowed"
                    : "bg-primary/10 text-primary/30 border-primary/10 cursor-not-allowed"
              }
            `}
            >
              {/* Animated shine for enabled state */}
              {canChallenge && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
              )}

              {/* Decorative sparkle */}
              {canChallenge && <Sparkles size={12} className="animate-pulse" />}

              {isOverBudget && hasRooms ? (
                <AlertCircle size={16} className="animate-pulse" />
              ) : (
                <GraduationCap size={16} />
              )}
              <span>Challenge</span>
            </button>

            {/* Over budget tooltip */}
            {isOverBudget && hasRooms && budgetCap && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-2 bg-red-500 text-white text-xs font-medium rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-red-500 rotate-45" />
                Over budget! Stay under ${budgetCap.toLocaleString()}
              </div>
            )}
          </div>

          {/* Action Bar - Desktop */}
          <div className="hidden lg:flex bg-surface/90 backdrop-blur-xl border border-white/40 rounded-2xl overflow-hidden divide-x divide-primary/10 shadow-xl shadow-primary/5">
            <ActionButton
              icon={Calculator}
              label={null}
              onClick={() => {
                onOpenQuestionCreator();
                triggerHaptic("light");
              }}
              disabled={!hasRooms}
              showTooltip
              tooltipText="Create Question"
            />

            {onOpenSaveLoad && (
              <ActionButton
                icon={lastSaveStatus === "saved" ? Trophy : Save}
                label={lastSaveStatus === "saved" ? "Saved!" : null}
                onClick={() => {
                  if (onQuickSave) {
                    onQuickSave();
                  } else {
                    onOpenSaveLoad();
                  }
                  triggerHaptic("light");
                }}
                showTooltip
                tooltipText={
                  onQuickSave ? "Quick save (Ctrl+S)" : "Save / Load"
                }
              />
            )}

            <ActionButton
              icon={Users}
              label="Partner"
              onClick={() => triggerHaptic("light")}
              showTooltip
              tooltipText="Find building partner"
            />

            {onOpenAchievements && (
              <ActionButton
                icon={Trophy}
                label={null}
                onClick={() => {
                  onOpenAchievements();
                  triggerHaptic("light");
                }}
                showTooltip
                tooltipText="Achievements"
              />
            )}

            {onOpenChallenges && (
              <ActionButton
                icon={Target}
                label={null}
                onClick={() => {
                  onOpenChallenges();
                  triggerHaptic("light");
                }}
                showTooltip
                tooltipText="Scaffolded Challenges"
              />
            )}

            <ActionButton
              icon={Download}
              label={null}
              onClick={handleExport}
              showTooltip
              tooltipText="Export design"
            />
          </div>
        </div>

        {/* Corner accent dots - architectural detail */}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-30">
          <div className="w-1 h-1 rounded-full bg-primary" />
          <div className="w-1 h-1 rounded-full bg-primary" />
          <div className="w-1 h-1 rounded-full bg-primary" />
        </div>
      </div>

      {/* Hint Modal */}
      <HintModal
        isOpen={isHintModalOpen}
        onClose={() => setIsHintModalOpen(false)}
      />
    </>
  );
}
