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
          relative group flex items-center gap-2 px-6 py-2.5 rounded-lg border text-sm font-mono uppercase tracking-wider
          transition-all duration-200 overflow-hidden
          ${hasRooms
            ? 'bg-blue-500/20 text-blue-300 border-blue-500/50 hover:bg-blue-500/30 hover:border-blue-400 hover:text-white'
            : 'bg-slate-900/50 text-white/20 border-white/5 cursor-not-allowed'
          }
        `}
      >
        <div className={`absolute top-0 right-0 w-1.5 h-1.5 border-t border-r transition-colors duration-200 ${hasRooms ? 'border-blue-400' : 'border-white/10'}`} />
        <div className={`absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l transition-colors duration-200 ${hasRooms ? 'border-blue-400' : 'border-white/10'}`} />

        <GraduationCap size={16} />
        Challenge
      </button>

      {/* Button Group */}
      <div className="flex bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden divide-x divide-white/10">

        {/* Create Question Button */}
        <button
          onClick={onOpenQuestionCreator}
          disabled={!hasRooms}
          title="Create Question"
          className={`
              p-2.5 transition-colors
              ${hasRooms
              ? 'text-white/70 hover:text-white hover:bg-white/5'
              : 'text-white/20 cursor-not-allowed'
            }
            `}
        >
          <Calculator size={18} />
        </button>

        {/* Find Partner Button */}
        <button
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wide text-white/70 hover:text-white hover:bg-white/5 transition-colors"
        >
          <Users size={16} />
          <span className="hidden sm:inline">Partner</span>
        </button>

        {/* Export Button */}
        <button
          onClick={handleExport}
          className="p-2.5 text-white/70 hover:text-white hover:bg-white/5 transition-colors"
          title="Export Design"
        >
          <Download size={18} />
        </button>
      </div>
    </div>
  );
}
