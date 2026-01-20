import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useToolStore } from '../../stores/toolStore';
import { useDesignStore } from '../../stores/designStore';
import { furnitureLibrary, type FurnitureDefinition } from '../../constants/furniture';
import type { FurnitureItem } from '../../types';

const categories = ['bedroom', 'living', 'bathroom', 'kitchen'] as const;

export function FurnitureLibrary() {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('bedroom');
  const { currentTool, selectedFurnitureType, setSelectedFurniture } = useToolStore();
  const { addFurniture, gridWidth, gridHeight } = useDesignStore();

  const filteredFurniture = furnitureLibrary.filter(f => f.category === activeCategory);

  const handleDragStart = (e: React.DragEvent, furniture: FurnitureDefinition) => {
    e.dataTransfer.setData('furniture', JSON.stringify(furniture));
    setSelectedFurniture(furniture.type);
  };

  const handleAddToCenter = (furniture: FurnitureDefinition) => {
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
  };

  if (currentTool !== 'furniture') return null;

  return (
    <div className="absolute left-4 top-20 w-48 bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden z-10">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between bg-primary text-white cursor-pointer"
      >
        <span className="font-semibold">Furniture</span>
        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      {isExpanded && (
        <>
          {/* Category tabs */}
          <div className="flex border-b border-gray-200">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`
                  flex-1 py-2 text-xs font-medium capitalize cursor-pointer
                  ${activeCategory === cat
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-gray-500 hover:text-gray-700'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Furniture items */}
          <div className="p-2 max-h-60 overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-2 gap-2">
              {filteredFurniture.map((furniture) => (
                <button
                  key={furniture.type}
                  draggable
                  onDragStart={(e) => handleDragStart(e, furniture)}
                  onClick={() => handleAddToCenter(furniture)}
                  className={`
                    p-2 rounded-lg border-2 transition-all duration-150 cursor-pointer
                    ${selectedFurnitureType === furniture.type
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                    }
                  `}
                >
                  <div
                    className="w-full aspect-square rounded mb-1"
                    style={{ backgroundColor: furniture.color }}
                  />
                  <span className="text-[10px] font-medium text-gray-700 block truncate">
                    {furniture.name}
                  </span>
                  <span className="text-[9px] text-gray-400">
                    {furniture.width}x{furniture.height} ft
                  </span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
