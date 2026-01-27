import { MousePointer, Move, ZoomIn, RotateCw } from 'lucide-react';

export function ControlsHint() {
  return (
    <div className="absolute bottom-4 left-4 hidden lg:block bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 shadow-2xl z-10 select-none">
      <div className="flex items-center gap-4 text-xs text-white/60 font-mono">
        <div className="flex items-center gap-1.5">
          <MousePointer size={12} className="text-blue-400" />
          <span>Click to paint</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Move size={12} className="text-blue-400" />
          <span>Drag to view</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ZoomIn size={12} className="text-blue-400" />
          <span>Scroll</span>
        </div>
        <div className="flex items-center gap-1.5">
          <RotateCw size={12} className="text-blue-400" />
          <span>2x Click rotate</span>
        </div>
      </div>
    </div>
  );
}
