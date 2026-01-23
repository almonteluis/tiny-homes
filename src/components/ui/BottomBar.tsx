import { Calculator, Users, Download, GraduationCap } from 'lucide-react';
import { useDesignStore } from '../../stores/designStore';
import { downloadDesign, saveDesign } from '../../utils/storage';

interface BottomBarProps {
  onOpenQuestionCreator: () => void;
  onOpenMathChallenge: () => void;
}

export function BottomBar({ onOpenQuestionCreator, onOpenMathChallenge }: BottomBarProps) {
  const { rooms, houseType, cells, furniture, doors, windows } = useDesignStore();

  const hasRooms = rooms.length > 0;

  const handleExport = () => {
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
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 select-none">
      {/* Math Challenge Button */}
      <button
        onClick={onOpenMathChallenge}
        disabled={!hasRooms}
        className={`
          relative group flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 text-sm font-display font-bold uppercase tracking-wider
          transition-all duration-200 overflow-hidden shadow-lg
          ${hasRooms
            ? 'bg-accent text-white border-accent/80 hover:bg-accent/90 hover:border-accent hover:shadow-xl hover:scale-[1.02]'
            : 'bg-primary/10 text-primary/30 border-primary/10 cursor-not-allowed'
          }
        `}
      >
        <GraduationCap size={16} />
        Challenge
      </button>

      {/* Button Group */}
      <div className="flex bg-surface/95 backdrop-blur-md border border-white/50 rounded-xl overflow-hidden divide-x divide-primary/10 shadow-lg">

        {/* Create Question Button */}
        <button
          onClick={onOpenQuestionCreator}
          disabled={!hasRooms}
          title="Create Question"
          className={`
              p-2.5 transition-colors
              ${hasRooms
              ? 'text-primary/70 hover:text-primary hover:bg-primary/5'
              : 'text-primary/20 cursor-not-allowed'
            }
            `}
        >
          <Calculator size={18} />
        </button>

        {/* Find Partner Button */}
        <button
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-display font-semibold uppercase tracking-wide text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors"
        >
          <Users size={16} />
          <span className="hidden sm:inline">Partner</span>
        </button>

        {/* Export Button */}
        <button
          onClick={handleExport}
          className="p-2.5 text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors"
          title="Export Design"
        >
          <Download size={18} />
        </button>
      </div>
    </div>
  );
}
