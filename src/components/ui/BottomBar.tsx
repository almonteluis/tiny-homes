import { Calculator, Users, Download, Save, GraduationCap, AlertCircle, Sparkles, ChevronDown, ChevronUp, X, Minus } from 'lucide-react';
import { useState } from 'react';
import { useDesignStore } from '../../stores/designStore';
import { useBudgetCalculation } from '../../hooks/useBudgetCalculation';
import { downloadDesign, saveDesign } from '../../utils/storage';

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' | 'heavy' = 'light') => {
  if ('vibrate' in navigator) {
    const duration = type === 'light' ? 5 : type === 'medium' ? 10 : 20;
    navigator.vibrate(duration);
  }
};

interface BottomBarProps {
  onOpenQuestionCreator: () => void;
  onOpenMathChallenge: () => void;
  onOpenSaveLoad?: () => void;
}

// Individual action button with refined styling
function ActionButton({
  icon: Icon,
  label,
  onClick,
  disabled,
  variant = 'default',
  showTooltip,
  tooltipText,
}: {
  icon: React.ComponentType<any>;
  label?: string | null;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'default' | 'primary' | 'danger';
  showTooltip?: boolean;
  tooltipText?: string;
}) {
  const baseStyles = 'relative flex items-center justify-center transition-all duration-300 active:scale-95';
  const variantStyles = {
    default: 'text-primary/60 hover:text-primary hover:bg-primary/5',
    primary: 'text-white',
    danger: 'text-red-500/60 hover:text-red-500 hover:bg-red-500/5',
  };

  return (
    <div className="relative group">
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseStyles} ${variantStyles[variant]} ${disabled ? 'opacity-30 cursor-not-allowed' : ''}`}
        aria-label={label || undefined}
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center sm:hidden">
          <Icon size={18} />
        </div>
        {label !== undefined && label !== null && (
          <span className="hidden sm:inline ml-2 text-xs font-semibold uppercase tracking-wider">
            {label}
          </span>
        )}
      </button>

      {/* Hover tooltip - Desktop only */}
      {showTooltip && tooltipText && (
        <div className="hidden sm:block absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 bg-primary text-white text-[10px] font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-primary rotate-45" />
          {tooltipText}
        </div>
      )}
    </div>
  );
}

export function BottomBar({ onOpenQuestionCreator, onOpenMathChallenge, onOpenSaveLoad }: BottomBarProps) {
  const { rooms, houseType, cells, furniture, doors, windows } = useDesignStore();
  const { isOverBudget, budgetCap } = useBudgetCalculation();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const hasRooms = rooms.length > 0;
  const canChallenge = hasRooms && !isOverBudget;

  const handleExport = () => {
    triggerHaptic('medium');
    const designId = `design_${Date.now()}`;
    const design = saveDesign(
      designId,
      'My Tiny House',
      houseType,
      cells,
      rooms,
      furniture,
      doors,
      windows
    );
    downloadDesign(design);
  };

  return (
    <div className="absolute bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 lg:bottom-6 z-10 select-none">
      <div className="flex items-center gap-2">
        {/* Challenge Button - Featured */}
        <div className="relative group">
          <button
            onClick={() => { onOpenMathChallenge(); triggerHaptic('medium'); }}
            disabled={!canChallenge}
            className={`
              relative flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border-2 text-xs sm:text-sm font-display font-bold uppercase tracking-wider
              transition-all duration-300 overflow-hidden shadow-lg
              ${canChallenge
                ? 'bg-gradient-to-r from-accent to-accent/90 text-white border-accent hover:shadow-accent/30 hover:shadow-xl hover:-translate-y-0.5'
                : isOverBudget
                  ? 'bg-red-500/10 text-red-500/70 border-red-500/30 cursor-not-allowed'
                  : 'bg-primary/10 text-primary/30 border-primary/10 cursor-not-allowed'
              }
            `}
          >
            {/* Animated shine for enabled state */}
            {canChallenge && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
            )}

            {/* Decorative sparkle */}
            {canChallenge && (
              <Sparkles size={12} className="animate-pulse" />
            )}

            {isOverBudget && hasRooms ? (
              <AlertCircle size={14} className="sm:size-16 animate-pulse" />
            ) : (
              <GraduationCap size={14} className="sm:size-16" />
            )}
            <span className="hidden xs:inline">Challenge</span>
            <span className="xs:hidden text-[10px]">Go</span>
          </button>

          {/* Over budget tooltip - Desktop only */}
          {isOverBudget && hasRooms && budgetCap && (
            <div className="hidden sm:block absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-2 bg-red-500 text-white text-xs font-medium rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-red-500 rotate-45" />
              Over budget! Stay under ${budgetCap.toLocaleString()}
            </div>
          )}
        </div>

        {/* Desktop Action Bar */}
        <div className="hidden lg:flex bg-surface/90 backdrop-blur-xl border border-white/40 rounded-2xl overflow-hidden divide-x divide-primary/10 shadow-xl shadow-primary/5">
          <ActionButton
            icon={Calculator}
            label={null}
            onClick={() => { onOpenQuestionCreator(); triggerHaptic('light'); }}
            disabled={!hasRooms}
            showTooltip
            tooltipText="Create Question"
          />

          {onOpenSaveLoad && (
            <ActionButton
              icon={Save}
              label={null}
              onClick={() => { onOpenSaveLoad(); triggerHaptic('light'); }}
              showTooltip
              tooltipText="Save / Load"
            />
          )}

          <ActionButton
            icon={Users}
            label="Partner"
            onClick={() => triggerHaptic('light')}
            showTooltip
            tooltipText="Find building partner"
          />

          <ActionButton
            icon={Download}
            label={null}
            onClick={handleExport}
            showTooltip
            tooltipText="Export design"
          />
        </div>

        {/* Mobile More Actions Button */}
        <button
          onClick={() => { setShowMobileMenu(!showMobileMenu); triggerHaptic('light'); }}
          className={`
            lg:hidden p-2.5 sm:p-3 rounded-xl transition-all duration-200
            ${showMobileMenu
              ? 'bg-accent/20 text-accent shadow-md'
              : 'bg-surface/90 backdrop-blur-xl border border-white/40 text-primary/60 hover:text-primary shadow-lg'
            }
          `}
          aria-label={showMobileMenu ? "Close menu" : "More actions"}
        >
          {showMobileMenu ? <X size={18} /> : <Minus size={18} />}
        </button>
      </div>

      {/* Mobile Actions Menu */}
      {showMobileMenu && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 lg:hidden"
            onClick={() => setShowMobileMenu(false)}
          />

          {/* Menu */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-[calc(100vw-2rem)] sm:w-auto bg-surface/95 backdrop-blur-xl border border-white/40 rounded-2xl shadow-2xl overflow-hidden z-30 animate-slide-up">
            {/* Menu Header */}
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-primary/5">
              <span className="text-xs font-mono font-bold text-primary/60 uppercase tracking-wider">Actions</span>
              <div className="flex gap-1">
                <div className="w-1 h-1 rounded-full bg-primary/20" />
                <div className="w-1 h-1 rounded-full bg-primary/20" />
                <div className="w-1 h-1 rounded-full bg-primary/20" />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-2">
              {/* Calculator / Create Question */}
              <button
                onClick={() => { onOpenQuestionCreator(); setShowMobileMenu(false); triggerHaptic('medium'); }}
                disabled={!hasRooms}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                  ${hasRooms
                    ? 'active:bg-primary/10 text-primary'
                    : 'opacity-30 cursor-not-allowed text-primary/30'
                  }
                `}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calculator size={18} />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm font-semibold">Create Question</div>
                  <div className="text-xs text-primary/50">Generate math from design</div>
                </div>
              </button>

              {/* Save/Load */}
              {onOpenSaveLoad && (
                <button
                  onClick={() => { onOpenSaveLoad(); setShowMobileMenu(false); triggerHaptic('medium'); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all active:bg-primary/10 text-primary"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Save size={18} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold">Save / Load</div>
                    <div className="text-xs text-primary/50">Manage your designs</div>
                  </div>
                </button>
              )}

              {/* Export */}
              <button
                onClick={() => { handleExport(); setShowMobileMenu(false); triggerHaptic('medium'); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all active:bg-primary/10 text-primary"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Download size={18} />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm font-semibold">Export Design</div>
                  <div className="text-xs text-primary/50">Download as JSON</div>
                </div>
              </button>

              {/* Partner - Coming Soon */}
              <button
                onClick={() => { triggerHaptic('light'); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all active:bg-primary/10 text-primary/50"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center">
                  <Users size={18} />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm font-semibold">Find Partner</div>
                  <div className="text-xs text-primary/30">Coming soon</div>
                </div>
              </button>
            </div>

            {/* Menu Footer */}
            <div className="px-4 py-2 bg-primary/5 border-t border-white/10 flex items-center justify-center gap-2">
              <Minus size={10} className="text-primary/20" />
              <span className="text-[10px] text-primary/40 font-medium">Tap outside to close</span>
              <Minus size={10} className="text-primary/20" />
            </div>
          </div>
        </>
      )}

      {/* Corner accent dots - architectural detail */}
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-30">
        <div className="w-1 h-1 rounded-full bg-primary" />
        <div className="w-1 h-1 rounded-full bg-primary" />
        <div className="w-1 h-1 rounded-full bg-primary" />
      </div>
    </div>
  );
}
