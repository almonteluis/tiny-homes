import { Home } from 'lucide-react';
import { useDesignStore } from '../../stores/designStore';
import { getHouseConfig } from '../../constants/houseTypes';

export function Header() {
  const { houseType, cells, rooms } = useDesignStore();
  const config = getHouseConfig(houseType);

  const wallCount = Array.from(cells.values()).filter(c => c.type === 'wall').length;
  const totalArea = rooms.reduce((sum, r) => sum + r.area, 0);

  return (
    <div className="absolute top-4 left-4 right-20 flex items-center justify-between z-10 select-none">
      {/* Design info */}
      <div className="bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 shadow-2xl flex items-center gap-4 text-white">
        <div className="flex items-center gap-2">
          <Home size={16} className="text-blue-400" />
          <span className="font-mono font-bold tracking-wide uppercase text-sm">{config.name}</span>
        </div>

        {/* Technical Divider */}
        <div className="h-4 w-px bg-white/20" />

        <div className="text-xs text-white/70 font-mono">
          <span className="text-white">DIMS:</span> <span className="text-blue-300">{config.gridWidth}'</span> x <span className="text-blue-300">{config.gridHeight}'</span>
        </div>

        <div className="h-4 w-px bg-white/20" />

        <div className="text-xs text-white/70 font-mono">
          WALLS: <span className="text-white">{wallCount}</span>
        </div>

        <div className="h-4 w-px bg-white/20" />

        <div className="text-xs text-white/70 font-mono">
          AREA: <span className="text-green-400">{totalArea}</span> <span className="text-[10px] align-top">FT²</span>
        </div>
      </div>

      {/* Auto-save indicator */}
      <div className="bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg px-3 py-2 shadow-2xl flex items-center gap-2">
        <div className="relative flex items-center justify-center w-2 h-2">
          <div className="absolute w-full h-full bg-green-500 rounded-full animate-ping opacity-75" />
          <div className="relative w-1.5 h-1.5 bg-green-400 rounded-full" />
        </div>
        <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Auto-saved</span>
      </div>
    </div>
  );
}
