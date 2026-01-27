import { X, Check } from 'lucide-react';
import { useMaterialStore } from '../../stores/materialStore';
import { useDesignStore } from '../../stores/designStore';
import { MATERIAL_TIERS, FLOORING_SWATCHES, WALL_SWATCHES } from '../../constants/materialQuality';
import { FLOORING_RATE, WALL_RATE } from '../../constants/materials';

interface MaterialPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MaterialPanel({ isOpen, onClose }: MaterialPanelProps) {
  const { flooringQuality, wallQuality, setFlooringQuality, setWallQuality } = useMaterialStore();
  const rooms = useDesignStore((state) => state.rooms);

  // Calculate area and perimeter from rooms
  const flooringArea = rooms.reduce((sum, room) => sum + room.area, 0);
  const wallLength = rooms.reduce((sum, room) => sum + room.perimeter, 0);

  if (!isOpen) return null;

  // Calculate costs for each material tier
  const getFlooringCost = (multiplier: number) => flooringArea * FLOORING_RATE * multiplier;
  const getWallCost = (multiplier: number) => wallLength * WALL_RATE * multiplier;
  const getTotalCost = () => getFlooringCost(MATERIAL_TIERS.find(t => t.id === flooringQuality)?.multiplier ?? 1) +
    getWallCost(MATERIAL_TIERS.find(t => t.id === wallQuality)?.multiplier ?? 1);

  return (
    <div className="absolute right-20 top-1/2 -translate-y-1/2 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden z-20 animate-fade-in max-h-[85vh] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-primary text-white sticky top-0 z-10">
        <h3 className="font-semibold">Materials</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
          aria-label="Close materials panel"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="p-4 space-y-5">
        {/* Flooring Section */}
        <section>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Flooring Quality</h4>
          <div className="space-y-2">
            {MATERIAL_TIERS.map((tier) => {
              const cost = getFlooringCost(tier.multiplier);
              const isSelected = flooringQuality === tier.id;
              return (
                <button
                  key={tier.id}
                  onClick={() => setFlooringQuality(tier.id)}
                  aria-label={`Select ${tier.name} flooring, ${tier.description}. Cost: $${cost.toFixed(0)}`}
                  aria-pressed={isSelected}
                  className={`
                    w-full p-3 rounded-xl border-2 transition-all cursor-pointer
                    flex items-center justify-between
                    ${isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg shadow-inner"
                      style={{ backgroundColor: tier.flooringColor }}
                      aria-hidden="true"
                    />
                    <div className="text-left">
                      <div className="text-sm font-medium text-gray-800">{tier.name}</div>
                      <div className="text-xs text-gray-500">{tier.description}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-800">
                        ${cost.toFixed(0)}
                      </div>
                      <div className="text-xs text-gray-400">
                        ${FLOORING_RATE * tier.multiplier}/sq ft
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center" aria-hidden="true">
                        <Check size={14} className="text-white" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Flooring Swatches */}
          <div className="mt-3">
            <div className="text-xs text-gray-500 mb-2">Preview Options</div>
            <div className="grid grid-cols-6 gap-1.5">
              {FLOORING_SWATCHES.map((swatch) => (
                <button
                  key={swatch.id}
                  onClick={() => setFlooringQuality(swatch.quality)}
                  aria-label={`Select ${swatch.name} flooring color`}
                  aria-pressed={flooringQuality === swatch.quality}
                  className={`
                    w-full aspect-square rounded-lg transition-all cursor-pointer
                    hover:scale-110 hover:shadow-md
                    ${flooringQuality === swatch.quality
                      ? 'ring-2 ring-primary ring-offset-1'
                      : 'ring-1 ring-gray-200'
                    }
                  `}
                  style={{ backgroundColor: swatch.color }}
                  title={swatch.name}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Wall Section */}
        <section>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Wall Quality</h4>
          <div className="space-y-2">
            {MATERIAL_TIERS.map((tier) => {
              const cost = getWallCost(tier.multiplier);
              const isSelected = wallQuality === tier.id;
              return (
                <button
                  key={tier.id}
                  onClick={() => setWallQuality(tier.id)}
                  aria-label={`Select ${tier.name} wall material, ${tier.description}. Cost: $${cost.toFixed(0)}`}
                  aria-pressed={isSelected}
                  className={`
                    w-full p-3 rounded-xl border-2 transition-all cursor-pointer
                    flex items-center justify-between
                    ${isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg shadow-inner border border-gray-200"
                      style={{ backgroundColor: tier.wallColor }}
                      aria-hidden="true"
                    />
                    <div className="text-left">
                      <div className="text-sm font-medium text-gray-800">{tier.name}</div>
                      <div className="text-xs text-gray-500">{tier.description}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-800">
                        ${cost.toFixed(0)}
                      </div>
                      <div className="text-xs text-gray-400">
                        ${WALL_RATE * tier.multiplier}/linear ft
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center" aria-hidden="true">
                        <Check size={14} className="text-white" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Wall Swatches */}
          <div className="mt-3">
            <div className="text-xs text-gray-500 mb-2">Preview Options</div>
            <div className="grid grid-cols-6 gap-1.5">
              {WALL_SWATCHES.map((swatch) => (
                <button
                  key={swatch.id}
                  onClick={() => setWallQuality(swatch.quality)}
                  aria-label={`Select ${swatch.name} wall color`}
                  aria-pressed={wallQuality === swatch.quality}
                  className={`
                    w-full aspect-square rounded-lg transition-all cursor-pointer
                    hover:scale-110 hover:shadow-md
                    ${wallQuality === swatch.quality
                      ? 'ring-2 ring-primary ring-offset-1'
                      : 'ring-1 ring-gray-200'
                    }
                  `}
                  style={{ backgroundColor: swatch.color }}
                  title={swatch.name}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Total Cost Summary */}
        <div className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-primary/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Total Material Cost</span>
            <span className="text-lg font-bold text-primary">
              ${getTotalCost().toFixed(0)}
            </span>
          </div>
          <div className="space-y-1 text-xs text-gray-600">
            <div className="flex justify-between">
              <span>Flooring ({flooringQuality})</span>
              <span className="font-medium">
                ${getFlooringCost(MATERIAL_TIERS.find(t => t.id === flooringQuality)?.multiplier ?? 1).toFixed(0)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Walls ({wallQuality})</span>
              <span className="font-medium">
                ${getWallCost(MATERIAL_TIERS.find(t => t.id === wallQuality)?.multiplier ?? 1).toFixed(0)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Help text */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500">
        Select quality tiers to adjust material costs
      </div>
    </div>
  );
}
