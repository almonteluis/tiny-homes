import { Home } from 'lucide-react';
import { useDesignStore } from '../../stores/designStore';
import { getHouseConfig } from '../../constants/houseTypes';

export function Header() {
  const { houseType, cells, rooms } = useDesignStore();
  const config = getHouseConfig(houseType);

  const wallCount = Array.from(cells.values()).filter(c => c.type === 'wall').length;
  const totalArea = rooms.reduce((sum, r) => sum + r.area, 0);

  return (
    <div className="absolute top-4 left-4 right-20 flex items-center justify-between z-10">
      {/* Design info */}
      <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Home size={20} className="text-primary" />
          <span className="font-semibold text-text-primary">{config.name}</span>
        </div>
        <div className="h-6 w-px bg-gray-200" />
        <div className="text-sm text-gray-600">
          <span className="font-medium">{config.gridWidth} x {config.gridHeight}</span> ft
        </div>
        <div className="h-6 w-px bg-gray-200" />
        <div className="text-sm text-gray-600">
          Walls: <span className="font-medium">{wallCount}</span>
        </div>
        <div className="h-6 w-px bg-gray-200" />
        <div className="text-sm text-gray-600">
          Area: <span className="font-medium">{totalArea}</span> ft²
        </div>
      </div>

      {/* Auto-save indicator */}
      <div className="bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg flex items-center gap-2">
        <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
        <span className="text-xs text-gray-600">Auto-saved</span>
      </div>
    </div>
  );
}
