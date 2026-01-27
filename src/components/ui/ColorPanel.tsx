import { X, Check } from 'lucide-react';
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

export function ColorPanel({ isOpen, onClose }: ColorPanelProps) {
  const { roomColorIndex, setRoomColorIndex } = useToolStore();

  if (!isOpen) return null;

  return (
    <div className="absolute right-20 top-1/2 -translate-y-1/2 w-56 bg-white rounded-2xl shadow-2xl overflow-hidden z-20 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-primary text-white">
        <h3 className="font-semibold">Room Colors</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
          aria-label="Close color panel"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {/* Color grid */}
      <div className="p-4">
        <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="Room colors">
          {colors.rooms.map((color, index) => (
            <button
              key={index}
              onClick={() => setRoomColorIndex(index)}
              aria-label={`Select ${colorNames[index]} color`}
              aria-pressed={roomColorIndex === index}
              className={`
                relative w-12 h-12 rounded-xl transition-all cursor-pointer
                hover:scale-110 hover:shadow-lg
                ${roomColorIndex === index ? 'ring-2 ring-primary ring-offset-2' : ''}
              `}
              style={{ backgroundColor: color }}
              title={colorNames[index]}
            >
              {roomColorIndex === index && (
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                  <Check size={20} className="text-gray-700" />
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Selected color info */}
        <div className="mt-4 p-3 bg-gray-50 rounded-xl flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg shadow-inner"
            style={{ backgroundColor: colors.rooms[roomColorIndex] }}
          />
          <div>
            <div className="text-sm font-medium text-gray-800">
              {colorNames[roomColorIndex]}
            </div>
            <div className="text-xs text-gray-400">
              {colors.rooms[roomColorIndex]}
            </div>
          </div>
        </div>
      </div>

      {/* Help text */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500">
        Select a color, then click inside walls to fill
      </div>
    </div>
  );
}
