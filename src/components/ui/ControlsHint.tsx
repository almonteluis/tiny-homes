import { MousePointer, Move, ZoomIn, RotateCw, Keyboard, CornerDownLeft, Copy, Layers } from 'lucide-react';

export function ControlsHint() {
  return (
    <div className="absolute bottom-4 left-4 hidden lg:block bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 shadow-2xl z-10 select-none">
      <div className="flex flex-col gap-2">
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
        <div className="flex items-center gap-3 text-xs text-white/50 font-mono pt-1 border-t border-white/10">
          <div className="flex items-center gap-1.5">
            <Keyboard size={11} className="text-emerald-400" />
            <span>Arrows</span>
            <span className="text-white/30">move</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Copy size={11} className="text-emerald-400" />
            <span className="text-white/30">Ctrl+C</span>
            <span className="text-white/30">copy</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CornerDownLeft size={11} className="text-emerald-400" />
            <span className="text-white/30">Ctrl+V</span>
            <span className="text-white/30">paste</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-white/30">R</span>
            <span className="text-white/30">rotate</span>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-white/50 font-mono pt-1 border-t border-white/10">
          <div className="flex items-center gap-1.5">
            <Layers size={11} className="text-accent" />
            <span className="text-white/30">PgUp/PgDn</span>
            <span className="text-white/30">floors</span>
          </div>
        </div>
      </div>
    </div>
  );
}
