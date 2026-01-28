import { useState } from 'react';
import {
  Bed,
  Sofa,
  Archive,
  DoorOpen,
  Bath,
  ChefHat,
  X,
  Lock,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useToolStore } from '../../stores/toolStore';
import { useDesignStore } from '../../stores/designStore';
import { useXPStore } from '../../stores/xpStore';
import { useUnlockStore } from '../../stores/unlockStore';
import {
  furnitureLibrary,
  furnitureCategories,
  isFurnitureUnlocked,
  type FurnitureDefinition,
} from '../../constants/furniture';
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
  const currentLevel = useXPStore((s) => s.currentLevel);
  const unlockedItems = useUnlockStore((s) => s.unlockedItems);

  // Check if a furniture item is unlocked
  const isItemUnlocked = (furniture: FurnitureDefinition): boolean => {
    // Check explicit unlock store
    if (unlockedItems.includes(`furniture-${furniture.type}`)) {
      return true;
    }
    // Check level-based unlock
    return isFurnitureUnlocked(furniture, currentLevel);
  };

  // Check if item was newly unlocked (at current level)
  const isNewlyUnlocked = (furniture: FurnitureDefinition): boolean => {
    if (!furniture.unlockLevel) return false;
    return furniture.unlockLevel === currentLevel;
  };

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
          {filteredFurniture.map((furniture) => {
            const unlocked = isItemUnlocked(furniture);
            const newlyUnlocked = isNewlyUnlocked(furniture);

            return (
              <button
                key={furniture.type}
                onClick={() => unlocked && handleAddFurniture(furniture)}
                disabled={!unlocked}
                aria-label={`Add ${furniture.name}, ${furniture.width} by ${furniture.height} feet${!unlocked ? `, unlocked at level ${furniture.unlockLevel}` : ''}`}
                className={`
                  group relative p-3 rounded-xl border-2 transition-all text-left
                  ${unlocked
                    ? 'border-gray-100 hover:border-primary bg-white hover:bg-primary/5 cursor-pointer'
                    : 'border-gray-200 bg-gray-50 cursor-not-allowed'
                  }
                  ${newlyUnlocked ? 'ring-2 ring-accent ring-offset-2' : ''}
                `}
              >
                {/* Newly unlocked glow effect */}
                {newlyUnlocked && (
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-accent/20 pointer-events-none -z-10"
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                )}

                {/* Lock overlay for locked items */}
                {!unlocked && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] rounded-xl flex items-center justify-center z-10">
                    <div className="text-center">
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-1">
                        <Lock size={18} className="text-gray-400" />
                      </div>
                      <p className="text-[10px] font-medium text-gray-500">
                        Lv {furniture.unlockLevel}
                      </p>
                    </div>
                  </div>
                )}

                {/* Newly unlocked badge */}
                {newlyUnlocked && (
                  <div className="absolute top-1 right-1 z-10">
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
                      className="w-6 h-6 rounded-full bg-accent flex items-center justify-center"
                    >
                      <Sparkles size={12} className="text-white" />
                    </motion.div>
                  </div>
                )}

                {/* Color preview box */}
                <div
                  className={`
                    w-full aspect-square rounded-lg mb-2 flex items-center justify-center transition-transform
                    ${unlocked ? 'group-hover:scale-105' : 'grayscale'}
                  `}
                  style={{ backgroundColor: furniture.color + '20' }}
                >
                  <div
                    className="w-3/4 h-3/4 rounded"
                    style={{ backgroundColor: furniture.color }}
                  />
                </div>
                <div className={`text-sm font-medium truncate ${unlocked ? 'text-gray-800' : 'text-gray-400'}`}>
                  {furniture.name}
                </div>
                <div className={`text-xs ${unlocked ? 'text-gray-400' : 'text-gray-300'}`}>
                  {furniture.width} x {furniture.height} ft
                </div>
              </button>
            );
          })}
        </div>

        {filteredFurniture.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            No items in this category
          </div>
        )}
      </div>

      {/* Help text */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500 flex items-center justify-between">
        <span>Click an item to add it to your design</span>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded bg-gray-100 border border-gray-200 flex items-center justify-center">
              <Lock size={8} className="text-gray-400" />
            </div>
            <span className="text-[10px] text-gray-400">Locked</span>
          </div>
        </div>
      </div>
    </div>
  );
}
