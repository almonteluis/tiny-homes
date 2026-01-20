import { Home, Container, Truck, Warehouse } from 'lucide-react';
import { useGameStateStore } from '../../stores/gameStateStore';
import { useDesignStore } from '../../stores/designStore';
import { useHistoryStore } from '../../stores/historyStore';
import { houseTypes } from '../../constants/houseTypes';
import type { HouseType } from '../../types';

const houseIcons: Record<HouseType, React.ReactNode> = {
  'shipping-container': <Container size={48} />,
  'cabin': <Warehouse size={48} />,
  'school-bus': <Truck size={48} />,
};

export function Menu() {
  const { startDesign } = useGameStateStore();
  const { initializeGrid } = useDesignStore();
  const { clearHistory } = useHistoryStore();

  const handleSelectHouse = (type: HouseType) => {
    initializeGrid(type);
    clearHistory();
    startDesign(type);
  };

  return (
    <div className="fixed inset-0 bg-background flex flex-col items-center justify-center p-6">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Home size={48} className="text-primary" />
          <h1 className="text-4xl font-bold text-text-primary">
            Tiny House Design & Solve
          </h1>
        </div>
        <p className="text-lg text-gray-600 max-w-md">
          Design your own tiny house and learn about area and perimeter along the way!
        </p>
      </div>

      {/* House type selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {houseTypes.map((house) => (
          <button
            key={house.type}
            onClick={() => handleSelectHouse(house.type)}
            className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl
              transition-all duration-200 cursor-pointer hover:-translate-y-1
              border-2 border-transparent hover:border-primary"
          >
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 bg-primary/10 rounded-xl flex items-center justify-center
                text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                {houseIcons[house.type]}
              </div>
              <h2 className="text-xl font-bold text-text-primary mb-2">
                {house.name}
              </h2>
              <p className="text-sm text-gray-500 text-center mb-3">
                {house.description}
              </p>
              <div className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                {house.gridWidth} x {house.gridHeight} ft
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Controls hint */}
      <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-xl px-6 py-4 shadow">
        <h3 className="font-semibold text-text-primary mb-2">Controls</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
          <div><span className="font-medium">Click/Tap:</span> Paint cell</div>
          <div><span className="font-medium">Drag:</span> Paint multiple</div>
          <div><span className="font-medium">Pinch:</span> Zoom in/out</div>
          <div><span className="font-medium">Two fingers:</span> Rotate view</div>
        </div>
      </div>
    </div>
  );
}
