import { useState } from 'react';
import {
  Bed,
  Sofa,
  Archive,
  DoorOpen,
  Bath,
  ChefHat,
  X,
  Minus,
} from 'lucide-react';
import { useToolStore } from '../../stores/toolStore';
import { useDesignStore } from '../../stores/designStore';
import { furnitureLibrary, furnitureCategories, type FurnitureDefinition } from '../../constants/furniture';
import type { FurnitureItem } from '../../types';

interface FurniturePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
  bedroom: <Bed size={16} />,
  living: <Sofa size={16} />,
  storage: <Archive size={16} />,
  doors: <DoorOpen size={16} />,
  bathroom: <Bath size={16} />,
  kitchen: <ChefHat size={16} />,
};

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    navigator.vibrate(type === 'light' ? 8 : 15);
  }
};

export function FurniturePanel({ isOpen, onClose }: FurniturePanelProps) {
  const [activeCategory, setActiveCategory] = useState<string>('bedroom');
  const { setSelectedFurniture } = useToolStore();
  const { addFurniture, gridWidth, gridHeight } = useDesignStore();

  if (!isOpen) return null;

  const filteredFurniture = furnitureLibrary.filter(f => f.category === activeCategory);

  const handleAddFurniture = (furniture: FurnitureDefinition) => {
    triggerHaptic('medium');
    const newItem: FurnitureItem = {
      id: `furniture_${Date.now()}`,
      type: furniture.type,
      x: Math.floor(gridWidth / 2 - furniture.width / 2),
      y: Math.floor(gridHeight / 2 - furniture.height / 2),
      width: furniture.width,
      height: furniture.height,
      rotation: 0,
    };
    addFurniture(newItem);
    setSelectedFurniture(furniture.type);
  };

  const handleCategoryChange = (catId: string) => {
    triggerHaptic('light');
    setActiveCategory(catId);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 animate-fade-in lg:hidden"
        onClick={onClose}
      />

      {/* Panel - Mobile: Bottom sheet, Desktop: Side panel */}
      <div className={`
        fixed z-40 bg-white shadow-2xl overflow-hidden animate-slide-up
        lg:animate-fade-in
        ${isOpen ? 'animate-in slide-in-from-bottom' : ''}
        lg:absolute lg:right-20 lg:top-1/2 lg:-translate-y-1/2 lg:translate-y-0
        bottom-0 left-0 right-0 lg:bottom-auto lg:left-auto lg:w-72 lg:rounded-t-2xl lg:rounded-b-2xl
        rounded-t-2xl max-h-[70vh] lg:max-h-none
      `}>
        {/* Header - Mobile optimized with drag handle */}
        <div className="flex items-center justify-between px-4 py-3 lg:py-3 bg-primary text-white relative">
          {/* Mobile drag indicator */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-white/30 rounded-full hidden lg:block" />

          <h3 className="font-semibold text-sm lg:text-base">Furniture & Items</h3>
          <button
            onClick={() => { onClose(); triggerHaptic('light'); }}
            className="p-1.5 lg:p-1 hover:bg-white/20 rounded-xl lg:rounded-lg transition-colors"
            aria-label="Close furniture panel"
          >
            <X size={18} />
          </button>
        </div>

        {/* Category tabs - Horizontal scroll on mobile */}
        <div className="flex lg:flex-wrap gap-1 p-2 lg:p-2 bg-gray-50 border-b border-gray-100 overflow-x-auto scrollbar-hide" role="tablist">
          {furnitureCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              aria-label={`Show ${cat.name} furniture`}
              aria-selected={activeCategory === cat.id}
              role="tab"
              className={`
                flex items-center gap-1.5 px-3 py-2 lg:py-1.5 rounded-xl lg:rounded-lg text-xs font-medium whitespace-nowrap
                transition-all
                ${activeCategory === cat.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }
              `}
            >
              <span aria-hidden="true" className="text-sm lg:text-sm">{categoryIcons[cat.id]}</span>
              <span className="hidden sm:inline">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Furniture grid - Optimized for mobile touch */}
        <div className="p-3 lg:p-3 max-h-[50vh] lg:max-h-80 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-2 gap-2 lg:gap-2">
            {filteredFurniture.map((furniture) => (
              <button
                key={furniture.type}
                onClick={() => handleAddFurniture(furniture)}
                aria-label={`Add ${furniture.name}, ${furniture.width} by ${furniture.height} feet`}
                className="group p-2 sm:p-3 rounded-xl lg:rounded-xl border-2 border-gray-100 hover:border-primary
                  bg-white hover:bg-primary/5 transition-all text-left active:scale-95"
              >
                {/* Color preview box */}
                <div
                  className="w-full aspect-square rounded-lg mb-1.5 sm:mb-2 flex items-center justify-center
                    group-hover:scale-105 transition-transform"
                  style={{ backgroundColor: furniture.color + '20' }}
                >
                  <div
                    className="w-3/4 h-3/4 rounded"
                    style={{ backgroundColor: furniture.color }}
                  />
                </div>
                <div className="text-xs sm:text-sm font-medium text-gray-800 truncate">
                  {furniture.name}
                </div>
                <div className="text-[10px] sm:text-xs text-gray-400">
                  {furniture.width}×{furniture.height}'
                </div>
              </button>
            ))}
          </div>

          {filteredFurniture.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              No items in this category
            </div>
          )}
        </div>

        {/* Help text - Mobile optimized */}
        <div className="px-4 py-2.5 lg:py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500 flex items-center justify-center gap-2">
          <Minus size={12} className="text-primary/30" />
          <span>Tap to add item</span>
          <Minus size={12} className="text-primary/30" />
        </div>
      </div>

      {/* Safe area spacer for mobile */}
      <div className="fixed bottom-0 left-0 right-0 h-safe-area-bottom bg-white z-50 lg:hidden" style={{ pointerEvents: 'none' }} />
    </>
  );
}
