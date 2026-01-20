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
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
      {/* Math Challenge Button */}
      <button
        onClick={onOpenMathChallenge}
        disabled={!hasRooms}
        className={`
          flex items-center gap-2 px-5 py-3 rounded-xl font-medium shadow-lg
          transition-all duration-200 cursor-pointer
          ${hasRooms
            ? 'bg-primary text-white hover:bg-primary/90 hover:-translate-y-0.5'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }
        `}
      >
        <GraduationCap size={20} />
        Math Challenge
      </button>

      {/* Create Question Button */}
      <button
        onClick={onOpenQuestionCreator}
        disabled={!hasRooms}
        className={`
          flex items-center gap-2 px-4 py-3 rounded-xl font-medium shadow-lg
          transition-all duration-200 cursor-pointer
          ${hasRooms
            ? 'bg-white text-text-primary hover:bg-gray-50 hover:-translate-y-0.5 border border-gray-200'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed border border-gray-200'
          }
        `}
      >
        <Calculator size={20} />
      </button>

      {/* Find Partner Button */}
      <button
        className="flex items-center gap-2 px-5 py-3 rounded-xl font-medium shadow-lg
          bg-white text-text-primary hover:bg-gray-50 hover:-translate-y-0.5
          transition-all duration-200 cursor-pointer border border-gray-200"
      >
        <Users size={20} />
        Find a Partner
      </button>

      {/* Export Button */}
      <button
        onClick={handleExport}
        className="flex items-center gap-2 px-4 py-3 rounded-xl font-medium shadow-lg
          bg-white text-text-primary hover:bg-gray-50 hover:-translate-y-0.5
          transition-all duration-200 cursor-pointer border border-gray-200"
        title="Export Design"
      >
        <Download size={20} />
      </button>
    </div>
  );
}
