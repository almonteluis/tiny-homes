import { useState } from 'react';
import {
  Bed,
  Sofa,
  Archive,
  DoorOpen,
  Bath,
  ChefHat,
  X,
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
  bedroom: <Bed size={18} />,
  living: <Sofa size={18} />,
  storage: <Archive size={18} />,
  doors: <DoorOpen size={18} />,
  bathroom: <Bath size={18} />,
  kitchen: <ChefHat size={18} />,
};

export function FurniturePanel({ isOpen, onClose }: FurniturePanelProps) {
  const [activeCategory, setActiveCategory] = useState<string>('bedroom');
  const { setSelectedFurniture } = useToolStore();
  const { addFurniture, gridWidth, gridHeight } = useDesignStore();

  if (!isOpen) return null;

  const filteredFurniture = furnitureLibrary.filter(f => f.category === activeCategory);

  const handleAddFurniture = (furniture: FurnitureDefinition) => {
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

  return (
    <div className="absolute right-20 top-1/2 -translate-y-1/2 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden z-20 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-primary text-white">
        <h3 className="font-semibold">Furniture & Items</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
          aria-label="Close furniture panel"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-1 p-2 bg-gray-50 border-b border-gray-100" role="tablist">
        {furnitureCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            aria-label={`Show ${cat.name} furniture`}
            aria-selected={activeCategory === cat.id}
            role="tab"
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
              transition-all cursor-pointer
              ${activeCategory === cat.id
                ? 'bg-primary text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
              }
            `}
          >
            <span aria-hidden="true">{categoryIcons[cat.id]}</span>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Furniture grid */}
      <div className="p-3 max-h-80 overflow-y-auto custom-scrollbar">
        <div className="grid grid-cols-2 gap-2">
          {filteredFurniture.map((furniture) => (
            <button
              key={furniture.type}
              onClick={() => handleAddFurniture(furniture)}
              aria-label={`Add ${furniture.name}, ${furniture.width} by ${furniture.height} feet`}
              className="group p-3 rounded-xl border-2 border-gray-100 hover:border-primary
                bg-white hover:bg-primary/5 transition-all cursor-pointer text-left"
            >
              {/* Color preview box */}
              <div
                className="w-full aspect-square rounded-lg mb-2 flex items-center justify-center
                  group-hover:scale-105 transition-transform"
                style={{ backgroundColor: furniture.color + '20' }}
              >
                <div
                  className="w-3/4 h-3/4 rounded"
                  style={{ backgroundColor: furniture.color }}
                />
              </div>
              <div className="text-sm font-medium text-gray-800 truncate">
                {furniture.name}
              </div>
              <div className="text-xs text-gray-400">
                {furniture.width} x {furniture.height} ft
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

      {/* Help text */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500">
        Click an item to add it to your design
      </div>
    </div>
  );
}
