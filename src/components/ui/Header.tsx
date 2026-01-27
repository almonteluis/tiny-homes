import { Home } from "lucide-react";
import { useDesignStore } from "../../stores/designStore";
import { getHouseConfig } from "../../constants/houseTypes";

export function Header() {
  const { houseType, cells, rooms } = useDesignStore();
  const config = getHouseConfig(houseType);

  const wallCount = Array.from(cells.values()).filter(
    (c) => c.type === "wall",
  ).length;
  const totalArea = rooms.reduce((sum, r) => sum + r.area, 0);

  return (
    <div className="absolute top-4 left-4 right-4 lg:top-6 lg:left-6 lg:right-24 flex flex-col lg:flex-row items-center justify-between gap-4 z-10 select-none pointer-events-none">
      {/* Design info Card */}
      <div className="pointer-events-auto bg-surface/95 backdrop-blur-md border border-white/50 rounded-[1.5rem] lg:rounded-[2rem] px-4 py-2 lg:px-8 lg:py-3 shadow-xl ring-1 ring-primary/5 flex items-center gap-4 lg:gap-8 text-primary animate-fade-in">
        {/* Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Home size={16} className="stroke-[2]" />
          </div>
          <span className="font-display font-bold tracking-tight text-lg text-primary">
            {config.name}
          </span>
        </div>

        {/* Divider */}
        <div className="h-6 w-px bg-primary/10 hidden sm:block" />

        {/* Stats Group */}
        <div className="hidden sm:flex items-center gap-4 lg:gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5">
              Dimensions
            </span>
            <span className="font-sans text-sm font-medium text-primary">
              <span className="text-accent font-bold">{config.gridWidth}'</span>{" "}
              ×{" "}
              <span className="text-accent font-bold">
                {config.gridHeight}'
              </span>
            </span>
          </div>

          <div className="w-px h-6 bg-primary/5" />

          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5">
              Walls
            </span>
            <span className="font-sans text-sm font-bold text-primary">
              {wallCount}
            </span>
          </div>

          <div className="w-px h-6 bg-primary/5" />

          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5">
              Total Area
            </span>
            <span className="font-sans text-sm font-medium text-primary">
              <span className="text-accent font-bold">{totalArea}</span>{" "}
              <span className="text-[10px] text-text-muted">FT²</span>
            </span>
          </div>
        </div>
      </div>

      {/* Auto-save indicator - smaller on mobile */}
      <div className="pointer-events-auto bg-surface/90 backdrop-blur-sm border border-white/50 rounded-full px-3 py-1.5 lg:px-4 lg:py-2 shadow-sm flex items-center gap-2">
        <div className="relative flex items-center justify-center w-2 h-2">
          <div className="absolute w-full h-full bg-emerald-500 rounded-full animate-ping opacity-75" />
          <div className="relative w-1.5 h-1.5 bg-emerald-500 rounded-full" />
        </div>
        <span className="hidden sm:block text-[10px] font-bold text-primary/40 uppercase tracking-widest font-display">
          Auto-saved
        </span>
      </div>
    </div>
  );
}
