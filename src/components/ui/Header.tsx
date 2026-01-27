import { Home, ChevronRight } from "lucide-react";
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
    <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 lg:top-6 lg:left-6 lg:right-24 flex flex-col lg:flex-row items-center justify-between gap-3 sm:gap-4 z-10 select-none pointer-events-none">
      {/* Design info Card - mobile optimized */}
      <div className="pointer-events-auto bg-surface/95 backdrop-blur-md border border-white/50 rounded-xl sm:rounded-[1.5rem] lg:rounded-[2rem] px-3 py-2 sm:px-4 sm:py-2 lg:px-8 lg:py-3 shadow-xl ring-1 ring-primary/5 flex items-center gap-2 sm:gap-4 lg:gap-8 text-primary animate-fade-in w-full sm:w-auto">
        {/* Title */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0" aria-hidden="true">
            <Home size={14} className="sm:size-16 stroke-[2]" />
          </div>
          <span className="font-display font-bold tracking-tight text-base sm:text-lg text-primary truncate">
            {config.name}
          </span>
        </div>

        {/* Mobile stats - condensed */}
        <div className="flex items-center gap-1 sm:hidden ml-auto">
          <div className="flex items-center gap-1 px-2 py-1 bg-primary/5 rounded-lg">
            <span className="text-[10px] text-text-muted">Area</span>
            <ChevronRight size={10} className="text-primary/40" />
            <span className="text-[10px] font-bold text-accent">{totalArea}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-5 sm:h-6 w-px bg-primary/10 hidden sm:block" />

        {/* Desktop Stats Group */}
        <div className="hidden sm:flex items-center gap-3 lg:gap-6">
          <div className="flex flex-col">
            <span className="text-[9px] sm:text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5">
              Size
            </span>
            <span className="font-sans text-sm font-medium text-primary">
              <span className="text-accent font-bold">{config.gridWidth}'</span>
              {" × "}
              <span className="text-accent font-bold">{config.gridHeight}'</span>
            </span>
          </div>

          <div className="w-px h-5 bg-primary/5" />

          <div className="flex flex-col">
            <span className="text-[9px] sm:text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5">
              Walls
            </span>
            <span className="font-sans text-sm font-bold text-primary">
              {wallCount}
            </span>
          </div>

          <div className="w-px h-5 bg-primary/5" />

          <div className="flex flex-col">
            <span className="text-[9px] sm:text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5">
              Area
            </span>
            <span className="font-sans text-sm font-medium text-primary">
              <span className="text-accent font-bold">{totalArea}</span>
              <span className="text-[10px] text-text-muted ml-0.5">ft²</span>
            </span>
          </div>
        </div>
      </div>

      {/* Auto-save indicator - smaller on mobile */}
      <div className="pointer-events-auto bg-surface/90 backdrop-blur-sm border border-white/50 rounded-full px-2 py-1 sm:px-3 sm:py-1.5 lg:px-4 lg:py-2 shadow-sm flex items-center gap-1.5 sm:gap-2 shrink-0">
        <div className="relative flex items-center justify-center w-1.5 h-1.5 sm:w-2 sm:h-2">
          <div className="absolute w-full h-full bg-emerald-500 rounded-full animate-ping opacity-75" />
          <div className="relative w-1 sm:w-1.5 h-1 sm:h-1.5 bg-emerald-500 rounded-full" />
        </div>
        <span className="hidden sm:block text-[9px] sm:text-[10px] font-bold text-primary/40 uppercase tracking-widest font-display">
          Saved
        </span>
      </div>
    </div>
  );
}
