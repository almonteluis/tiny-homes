import { Home, ChevronRight, FileText } from "lucide-react";
import { useDesignStore } from "../../stores/designStore";
import { getHouseConfig } from "../../constants/houseTypes";
import { StreakDisplay } from "./StreakDisplay";
import { FloorSelector } from "./FloorSelector";

export function Header() {
  const { houseType, cells, rooms } = useDesignStore();
  const config = getHouseConfig(houseType);

  const wallCount = Array.from(cells.values()).filter(
    (c) => c.type === "wall",
  ).length;
  const totalArea = rooms.reduce((sum, r) => sum + r.area, 0);

  // Current date in architectural format
  const currentDate = new Date()
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .replace(",", "");

  return (
    <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 lg:top-5 lg:left-5 lg:right-5 z-10 select-none pointer-events-none">
      {/* Architectural Title Block */}
      <div className="pointer-events-auto bg-[#F8F6F1]/95 backdrop-blur-sm border-2 border-[#E8E4DA] rounded-sm shadow-xl flex items-center justify-between overflow-hidden animate-fade-in">
        {/* Left section - Project info */}
        <div className="flex items-center gap-3 px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 border-r border-[#E8E4DA]/40">
          {/* Icon */}
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#2D5A3D]/10 rounded flex items-center justify-center text-[#2D5A3D] shrink-0">
            <Home size={16} className="sm:size-18" strokeWidth={2} />
          </div>

          {/* Title block info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold tracking-tight text-sm sm:text-base text-primary">
                {config.name}
              </span>
              <span className="text-[8px] font-mono text-primary/30">
                REV A
              </span>
            </div>
            <div className="flex items-center gap-2 text-[8px] sm:text-[9px] text-primary/40 font-mono">
              <span>{currentDate}</span>
              <span className="w-px h-2 bg-primary/10" />
              <span>SCALE 1:50</span>
            </div>
          </div>
        </div>

        {/* Right section - Stats */}
        <div className="hidden sm:flex items-center divide-x divide-[#E8E4DA]/40">
          {/* Streak Display */}
          <div className="px-2">
            <StreakDisplay compact />
          </div>

          {/* Floor Selector */}
          <div className="px-3">
            <FloorSelector />
          </div>

          {/* Size */}
          <div className="flex items-center gap-2 px-4">
            <FileText size={12} className="text-primary/30" strokeWidth={2} />
            <div className="flex items-baseline gap-1">
              <span className="text-[9px] font-bold text-primary/40 uppercase tracking-wider">
                Size
              </span>
              <span className="text-sm font-bold text-primary font-mono">
                <span className="text-[#C67B4E]">{config.gridWidth}</span>
                <span className="text-primary/30 mx-0.5">×</span>
                <span className="text-[#C67B4E]">{config.gridHeight}</span>
                <span className="text-primary/30 ml-0.5">'</span>
              </span>
            </div>
          </div>

          {/* Walls */}
          <div className="flex items-center gap-2 px-4">
            <div className="w-2 h-2 bg-[#2D5A3D]/20 rounded-sm" />
            <div className="flex items-baseline gap-1">
              <span className="text-[9px] font-bold text-primary/40 uppercase tracking-wider">
                Walls
              </span>
              <span className="text-sm font-bold text-primary font-mono">
                {wallCount}
              </span>
            </div>
          </div>

          {/* Area */}
          <div className="flex items-center gap-2 px-4">
            <div className="w-2 h-2 bg-[#C67B4E]/40 rounded-sm" />
            <div className="flex items-baseline gap-1">
              <span className="text-[9px] font-bold text-primary/40 uppercase tracking-wider">
                Area
              </span>
              <span className="text-sm font-bold text-primary font-mono">
                <span className="text-[#C67B4E]">{totalArea}</span>
                <span className="text-primary/30 ml-0.5">ft²</span>
              </span>
            </div>
          </div>
        </div>

        {/* Mobile stats - condensed */}
        <div className="flex sm:hidden items-center gap-2 px-3 py-2">
          <StreakDisplay compact className="mr-2" />
          <FloorSelector className="scale-90 origin-left" />
          <div className="flex items-center gap-1.5 bg-[#2D5A3D]/5 rounded px-2 py-1 ml-auto">
            <span className="text-[8px] text-primary/40">Area</span>
            <span className="text-sm font-bold text-primary font-mono">
              {totalArea}
            </span>
            <span className="text-[8px] text-primary/30">ft²</span>
          </div>
          <ChevronRight size={12} className="text-primary/20" />
        </div>
      </div>

      {/* Auto-save indicator - blueprint stamp style */}
      <div className="pointer-events-auto absolute -bottom-4 right-4 sm:-bottom-3 sm:right-3">
        <div className="relative bg-[#2D5A3D]/10 backdrop-blur-sm border border-[#2D5A3D]/30 rounded px-2 py-1 sm:px-3 sm:py-1.5 shadow-sm flex items-center gap-1.5 sm:gap-2">
          {/* Pulsing indicator */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#2D5A3D]/40 rounded-full animate-ping" />
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#2D5A3D] rounded-full relative" />
          </div>
          <span className="text-[8px] sm:text-[9px] font-mono font-bold text-[#2D5A3D]/70 uppercase tracking-wider hidden sm:inline">
            Auto-saved
          </span>
        </div>
      </div>
    </div>
  );
}
