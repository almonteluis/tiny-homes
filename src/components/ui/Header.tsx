import { Home, ChevronRight, FileText, MoreVertical, X, Minus } from "lucide-react";
import { useDesignStore } from "../../stores/designStore";
import { getHouseConfig } from "../../constants/houseTypes";
import { useState } from "react";

export function Header() {
  const { houseType, cells, rooms } = useDesignStore();
  const config = getHouseConfig(houseType);
  const [showMobileStats, setShowMobileStats] = useState(false);

  const wallCount = Array.from(cells.values()).filter(
    (c) => c.type === "wall",
  ).length;
  const totalArea = rooms.reduce((sum, r) => sum + r.area, 0);

  // Current date in architectural format
  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  }).replace(',', '');

  return (
    <div className="absolute top-2 sm:top-3 left-2 sm:left-3 right-2 sm:right-3 lg:top-5 lg:left-5 lg:right-5 z-10 select-none pointer-events-none">
      {/* Architectural Title Block */}
      <div className="pointer-events-auto bg-[#F8F6F1]/95 backdrop-blur-sm border-2 border-[#E8E4DA] rounded-sm shadow-xl flex items-center justify-between overflow-hidden animate-fade-in">
        {/* Left section - Project info */}
        <div className="flex items-center gap-2 sm:gap-3 px-2 sm:px-3 lg:px-6 py-1.5 sm:py-2 lg:py-2.5 border-r border-[#E8E4DA]/40">
          {/* Icon */}
          <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 bg-[#2D5A3D]/10 rounded flex items-center justify-center text-[#2D5A3D] shrink-0">
            <Home size={14} className="sm:size-16 lg:size-18" strokeWidth={2} />
          </div>

          {/* Title block info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-display font-bold tracking-tight text-xs sm:text-sm lg:text-base text-primary">
                {config.name}
              </span>
              <span className="text-[7px] sm:text-[8px] font-mono text-primary/30 hidden xs:block">REV A</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 text-[7px] sm:text-[8px] text-primary/40 font-mono">
              <span className="hidden xs:inline">{currentDate}</span>
              <span className="hidden xs:inline w-px h-1.5 sm:h-2 bg-primary/10" />
              <span className="hidden sm:inline">SCALE 1:50</span>
            </div>
          </div>
        </div>

        {/* Right section - Stats */}
        <div className="hidden sm:flex items-center divide-x divide-[#E8E4DA]/40">
          {/* Size */}
          <div className="flex items-center gap-2 px-3 sm:px-4">
            <FileText size={11} className="text-primary/30 sm:size-12" strokeWidth={2} />
            <div className="flex items-baseline gap-1">
              <span className="text-[8px] sm:text-[9px] font-bold text-primary/40 uppercase tracking-wider hidden sm:inline">Size</span>
              <span className="text-xs sm:text-sm font-bold text-primary font-mono">
                <span className="text-[#C67B4E]">{config.gridWidth}</span>
                <span className="text-primary/30 mx-0.5">×</span>
                <span className="text-[#C67B4E]">{config.gridHeight}</span>
                <span className="text-primary/30 ml-0.5">'</span>
              </span>
            </div>
          </div>

          {/* Walls */}
          <div className="flex items-center gap-2 px-3 sm:px-4">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#2D5A3D]/20 rounded-sm" />
            <div className="flex items-baseline gap-1">
              <span className="text-[8px] sm:text-[9px] font-bold text-primary/40 uppercase tracking-wider hidden sm:inline">Walls</span>
              <span className="text-xs sm:text-sm font-bold text-primary font-mono">{wallCount}</span>
            </div>
          </div>

          {/* Area */}
          <div className="flex items-center gap-2 px-3 sm:px-4">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#C67B4E]/40 rounded-sm" />
            <div className="flex items-baseline gap-1">
              <span className="text-[8px] sm:text-[9px] font-bold text-primary/40 uppercase tracking-wider hidden sm:inline">Area</span>
              <span className="text-xs sm:text-sm font-bold text-primary font-mono">
                <span className="text-[#C67B4E]">{totalArea}</span>
                <span className="text-primary/30 ml-0.5">ft²</span>
              </span>
            </div>
          </div>
        </div>

        {/* Mobile stats button - Condensed */}
        <div className="flex sm:hidden items-center">
          <button
            onClick={() => setShowMobileStats(!showMobileStats)}
            className="flex items-center gap-1.5 px-2 py-1.5 bg-[#2D5A3D]/5 rounded-l-sm active:bg-[#2D5A3D]/10 transition-colors"
            aria-label="Toggle stats"
          >
            <span className="text-[8px] text-primary/40">Area</span>
            <span className="text-sm font-bold text-primary font-mono">{totalArea}</span>
            <span className="text-[8px] text-primary/30">ft²</span>
            <ChevronRight size={12} className="text-primary/20" />
          </button>
        </div>
      </div>

      {/* Mobile Stats Dropdown */}
      {showMobileStats && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-20 sm:hidden"
            onClick={() => setShowMobileStats(false)}
          />

          {/* Stats Panel */}
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#F8F6F1]/98 backdrop-blur-xl border-2 border-[#E8E4DA]/80 rounded-xl shadow-2xl z-30 animate-slide-up overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E8E4DA]/50 bg-primary/5">
              <span className="text-[10px] font-mono font-bold text-primary/60 uppercase tracking-wider">Design Stats</span>
              <button
                onClick={() => setShowMobileStats(false)}
                className="p-1 rounded-lg active:bg-black/5"
                aria-label="Close stats"
              >
                <X size={14} className="text-primary/40" />
              </button>
            </div>

            {/* Stats Grid */}
            <div className="p-3 grid grid-cols-3 gap-2">
              {/* Size */}
              <div className="bg-white rounded-lg p-2.5 border border-[#E8E4DA]/50 text-center">
                <FileText size={12} className="text-primary/30 mx-auto mb-1" strokeWidth={2} />
                <div className="text-[10px] text-primary/40 font-medium mb-0.5">Size</div>
                <div className="text-sm font-bold text-primary font-mono">
                  <span className="text-[#C67B4E]">{config.gridWidth}</span>
                  <span className="text-primary/30 mx-0.5">×</span>
                  <span className="text-[#C67B4E]">{config.gridHeight}</span>
                </div>
              </div>

              {/* Walls */}
              <div className="bg-white rounded-lg p-2.5 border border-[#E8E4DA]/50 text-center">
                <div className="w-6 h-6 bg-[#2D5A3D]/20 rounded-sm mx-auto mb-1" />
                <div className="text-[10px] text-primary/40 font-medium mb-0.5">Walls</div>
                <div className="text-sm font-bold text-primary font-mono">{wallCount}</div>
              </div>

              {/* Area */}
              <div className="bg-white rounded-lg p-2.5 border border-[#E8E4DA]/50 text-center">
                <div className="w-6 h-6 bg-[#C67B4E]/40 rounded-sm mx-auto mb-1" />
                <div className="text-[10px] text-primary/40 font-medium mb-0.5">Area</div>
                <div className="text-sm font-bold text-primary font-mono text-[#C67B4E]">{totalArea}</div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-primary/5 border-t border-[#E8E4DA]/30 flex items-center justify-center gap-2">
              <Minus size={8} className="text-primary/20" />
              <span className="text-[9px] text-primary/40 font-medium">Tap outside to close</span>
              <Minus size={8} className="text-primary/20" />
            </div>
          </div>
        </>
      )}

      {/* Auto-save indicator - blueprint stamp style */}
      <div className="pointer-events-auto absolute -bottom-3 sm:-bottom-4 lg:-bottom-3 right-3 sm:right-4">
        <div className="relative bg-[#2D5A3D]/10 backdrop-blur-sm border border-[#2D5A3D]/30 rounded px-1.5 sm:px-2 sm:px-3 py-0.5 sm:py-1 sm:py-1.5 shadow-sm flex items-center gap-1 sm:gap-1.5 sm:gap-2">
          {/* Pulsing indicator */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-1.5 h-1.5 sm:w-2 sm:w-2.5 sm:h-2.5 bg-[#2D5A3D]/40 rounded-full animate-ping" />
            <div className="w-1 h-1 sm:w-1.5 sm:w-2 sm:h-2 bg-[#2D5A3D] rounded-full relative" />
          </div>
          <span className="text-[7px] sm:text-[8px] sm:text-[9px] font-mono font-bold text-[#2D5A3D]/70 uppercase tracking-wider hidden sm:inline">
            Auto-saved
          </span>
        </div>
      </div>
    </div>
  );
}
