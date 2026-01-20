import { MousePointer, Move, ZoomIn, RotateCw } from 'lucide-react';

export function ControlsHint() {
  return (
    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg z-10">
      <div className="flex items-center gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-1.5">
          <MousePointer size={14} className="text-primary" />
          <span>Click grid to paint</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Move size={14} className="text-primary" />
          <span>Drag to rotate view</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ZoomIn size={14} className="text-primary" />
          <span>Scroll to zoom</span>
        </div>
        <div className="flex items-center gap-1.5">
          <RotateCw size={14} className="text-primary" />
          <span>Double-click item to rotate</span>
        </div>
      </div>
    </div>
  );
}
