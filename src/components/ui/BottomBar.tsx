import { Calculator, Users, Download, Save, GraduationCap, AlertCircle } from 'lucide-react';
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

export function BottomBar({ onOpenQuestionCreator, onOpenMathChallenge, onOpenSaveLoad }: BottomBarProps) {
  const { rooms, houseType, cells, furniture, doors, windows } = useDesignStore();
  const { isOverBudget, budgetCap } = useBudgetCalculation();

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
    <div className="absolute bottom-20 sm:bottom-4 left-1/2 -translate-x-1/2 lg:bottom-4 flex items-center gap-2 z-10 select-none">
      {/* Math Challenge Button - Desktop only */}
      <div className="hidden lg:block relative group">
        <button
          onClick={() => { onOpenMathChallenge(); triggerHaptic('medium'); }}
          disabled={!canChallenge}
          className={`
            relative flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 text-sm font-display font-bold uppercase tracking-wider
            transition-all duration-200 overflow-hidden shadow-lg
            ${canChallenge
              ? 'bg-accent text-white border-accent/80 hover:bg-accent/90 hover:border-accent hover:shadow-xl hover:scale-[1.02] active:scale-95'
              : isOverBudget
                ? 'bg-red-500/10 text-red-500/70 border-red-500/30 cursor-not-allowed'
                : 'bg-primary/10 text-primary/30 border-primary/10 cursor-not-allowed'
            }
          `}
        >
          {isOverBudget && hasRooms ? (
            <AlertCircle size={16} className="animate-pulse" />
          ) : (
            <GraduationCap size={16} />
          )}
          Challenge
        </button>

        {/* Over budget tooltip */}
        {isOverBudget && hasRooms && budgetCap && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-red-500 text-white text-xs font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-red-500 rotate-45" />
            Over budget! Stay under ${budgetCap.toLocaleString()}
          </div>
        )}
      </div>

      {/* Button Group - Desktop only */}
      <div className="hidden lg:flex bg-surface/95 backdrop-blur-md border border-white/50 rounded-xl overflow-hidden divide-x divide-primary/10 shadow-lg">
        {/* Create Question Button */}
        <button
          onClick={() => { onOpenQuestionCreator(); triggerHaptic('light'); }}
          disabled={!hasRooms}
          title="Create Question"
          aria-label="Create math question"
          className={`
              p-2.5 transition-all duration-150 active:scale-95
              ${hasRooms
              ? 'text-primary/70 hover:text-primary hover:bg-primary/5'
              : 'text-primary/20 cursor-not-allowed'
            }
            `}
        >
          <Calculator size={18} aria-hidden="true" />
        </button>

        {/* Save/Load Button */}
        {onOpenSaveLoad && (
          <button
            onClick={() => { onOpenSaveLoad(); triggerHaptic('light'); }}
            title="Save / Load Design"
            aria-label="Save or load design"
            className="p-2.5 text-primary/70 hover:text-primary hover:bg-primary/5 transition-all duration-150 active:scale-95"
          >
            <Save size={18} aria-hidden="true" />
          </button>
        )}

        {/* Find Partner Button */}
        <button
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-display font-semibold uppercase tracking-wide text-primary/70 hover:text-primary hover:bg-primary/5 transition-all duration-150 active:scale-95"
          aria-label="Find building partner"
        >
          <Users size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Partner</span>
        </button>

        {/* Export Button */}
        <button
          onClick={handleExport}
          className="p-2.5 text-primary/70 hover:text-primary hover:bg-primary/5 transition-all duration-150 active:scale-95"
          title="Export Design"
          aria-label="Export design to file"
        >
          <Download size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
