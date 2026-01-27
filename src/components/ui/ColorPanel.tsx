import { X, Check, Minus } from 'lucide-react';
import { useToolStore } from '../../stores/toolStore';
import { colors } from '../../constants/colors';

interface ColorPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const colorNames = [
  'Lavender',
  'Teal',
  'Sand',
  'Sage',
  'Coral',
  'Sky',
  'Cream',
  'Stone',
];

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    navigator.vibrate(type === 'light' ? 8 : 15);
  }
};

export function ColorPanel({ isOpen, onClose }: ColorPanelProps) {
  const { roomColorIndex, setRoomColorIndex } = useToolStore();

  if (!isOpen) return null;

  const handleColorSelect = (index: number) => {
    triggerHaptic('light');
    setRoomColorIndex(index);
  };

  return (
    <>
      {/* Backdrop - Mobile only */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 animate-fade-in lg:hidden"
        onClick={onClose}
      />

      {/* Panel - Mobile: Bottom sheet, Desktop: Side panel */}
      <div className={`
        fixed z-40 bg-white shadow-2xl overflow-hidden animate-slide-up
        lg:animate-fade-in
        lg:absolute lg:right-20 lg:top-1/2 lg:-translate-y-1/2 lg:translate-y-0
        bottom-0 left-0 right-0 lg:bottom-auto lg:left-auto lg:w-56 lg:rounded-t-2xl lg:rounded-b-2xl
        rounded-t-2xl
      `}>
        {/* Header - Mobile optimized */}
        <div className="flex items-center justify-between px-4 py-3 lg:py-3 bg-primary text-white relative">
          {/* Mobile drag indicator */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-white/30 rounded-full hidden lg:block" />

          <h3 className="font-semibold text-sm lg:text-base">Room Colors</h3>
          <button
            onClick={() => { onClose(); triggerHaptic('light'); }}
            className="p-1.5 lg:p-1 hover:bg-white/20 rounded-xl lg:rounded-lg transition-colors"
            aria-label="Close color panel"
          >
            <X size={18} />
          </button>
        </div>

        {/* Color grid - Mobile optimized */}
        <div className="p-4 lg:p-4">
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-4 gap-3 lg:gap-2" role="radiogroup" aria-label="Room colors">
            {colors.rooms.map((color, index) => (
              <button
                key={index}
                onClick={() => handleColorSelect(index)}
                aria-label={`Select ${colorNames[index]} color`}
                aria-pressed={roomColorIndex === index}
                className={`
                  relative aspect-square rounded-xl lg:rounded-xl transition-all active:scale-95
                  hover:scale-105 hover:shadow-lg
                  ${roomColorIndex === index ? 'ring-3 ring-primary ring-offset-2 shadow-lg' : 'shadow-sm'}
                `}
                style={{ backgroundColor: color }}
                title={colorNames[index]}
              >
                {roomColorIndex === index && (
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <Check size={20} className="text-gray-700" strokeWidth={3} />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Selected color info - Mobile optimized */}
          <div className="mt-4 p-3 bg-gray-50 rounded-xl flex items-center gap-3 lg:gap-3">
            <div
              className="w-12 h-12 lg:w-10 lg:h-10 rounded-xl shadow-inner flex-shrink-0"
              style={{ backgroundColor: colors.rooms[roomColorIndex] }}
            />
            <div className="min-w-0 flex-1">
              <div className="text-sm lg:text-sm font-medium text-gray-800 truncate">
                {colorNames[roomColorIndex]}
              </div>
              <div className="text-xs text-gray-400 font-mono truncate">
                {colors.rooms[roomColorIndex]}
              </div>
            </div>
          </div>
        </div>

        {/* Help text - Mobile optimized */}
        <div className="px-4 py-2.5 lg:py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500 flex items-center justify-center gap-2">
          <Minus size={12} className="text-primary/30" />
          <span>Select color, then tap room to fill</span>
          <Minus size={12} className="text-primary/30" />
        </div>
      </div>

      {/* Safe area spacer for mobile */}
      <div className="fixed bottom-0 left-0 right-0 h-safe-area-bottom bg-white z-50 lg:hidden" style={{ pointerEvents: 'none' }} />
    </>
  );
}
