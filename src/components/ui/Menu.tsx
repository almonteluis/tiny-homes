import {
  Home,
  Container,
  Truck,
  Warehouse,
  MousePointer2,
  Move,
  ZoomIn,
  RotateCw,
} from "lucide-react";
import { useState } from "react";
import { useGameStateStore } from "../../stores/gameStateStore";
import { useDesignStore } from "../../stores/designStore";
import { useHistoryStore } from "../../stores/historyStore";
import { houseTypes } from "../../constants/houseTypes";
import type { HouseType } from "../../types";
import { FloorplanTemplateSelector } from "./FloorplanTemplateSelector";

const houseIcons: Record<HouseType, React.ReactNode> = {
  "shipping-container": <Container strokeWidth={1} className="w-full h-full" />,
  cabin: <Warehouse strokeWidth={1} className="w-full h-full" />,
  "school-bus": <Truck strokeWidth={1} className="w-full h-full" />,
};

export function Menu() {
  const { startDesign } = useGameStateStore();
  const { initializeGrid, applyFloorplanTemplate } = useDesignStore();
  const { clearHistory } = useHistoryStore();
  const [selectedHouseType, setSelectedHouseType] = useState<HouseType | null>(null);

  const handleSelectHouse = (type: HouseType) => {
    // Show template selector
    setSelectedHouseType(type);
  };

  const handleSelectTemplate = (templateId: string) => {
    if (!selectedHouseType) return;

    // Initialize grid and apply template
    initializeGrid(selectedHouseType);
    applyFloorplanTemplate(templateId);
    clearHistory();
    startDesign(selectedHouseType);
  };

  const handleStartFromScratch = () => {
    if (!selectedHouseType) return;

    // Initialize grid without template
    initializeGrid(selectedHouseType);
    clearHistory();
    startDesign(selectedHouseType);
  };

  return (
    <>
      {/* Show template selector if house is selected */}
      {selectedHouseType && (
        <FloorplanTemplateSelector
          onSelectTemplate={handleSelectTemplate}
          onStartFromScratch={handleStartFromScratch}
        />
      )}

      <div className="fixed inset-0 bg-background overflow-hidden flex flex-col lg:flex-row">
        {/* Texture Background */}
        <div className="absolute inset-0 bg-texture-dots pointer-events-none z-0" />

      {/* Left Panel - Branding */}
      <div className="relative z-10 w-full lg:w-1/3 min-w-[400px] flex flex-col justify-center p-12 lg:p-16">
        <div className="space-y-6 animate-fade-in">
          <div className="w-16 h-16 bg-primary text-background rounded-2xl flex items-center justify-center mb-8 shadow-xl rotate-3">
            <Home size={32} />
          </div>

          <h1 className="font-display text-6xl lg:text-7xl font-bold leading-[0.9] text-primary tracking-tight">
            Tiny
            <br />
            House
            <br />
            <span className="text-accent italic font-light">Architect</span>
          </h1>

          <p className="text-text-muted text-lg max-w-sm font-light leading-relaxed border-l-2 border-accent/30 pl-6">
            Design sustainable living spaces. solve geometry puzzles. Build your
            future, one square foot at a time.
          </p>

          <div className="pt-8 flex gap-4 text-xs font-bold tracking-widest uppercase text-primary text-text-muted">
            <span>Design</span> • <span>Calculate</span> • <span>Build</span>
          </div>
        </div>
      </div>

      {/* Right Panel - Selection */}
      <div className="relative z-10 flex-1 flex flex-col justify-center p-6 lg:p-16 h-full overflow-y-auto custom-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 w-full max-w-6xl mx-auto items-stretch">
          {houseTypes.map((house, index) => (
            <button
              key={house.type}
              onClick={() => handleSelectHouse(house.type)}
              className="group relative flex flex-col bg-surface hover:bg-white rounded-[2rem] p-8 
                transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl border border-transparent hover:border-accent/20 text-left w-full"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div
                className="absolute top-8 right-8 w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <span className="text-primary text-xl">→</span>
              </div>

              <div className="w-20 h-20 text-primary mb-8 opacity-80 group-hover:scale-110 group-hover:text-accent transition-all duration-500 ease-out">
                {houseIcons[house.type]}
              </div>

              <div className="mt-auto">
                <h2 className="font-display text-3xl font-bold text-primary mb-3 group-hover:text-primary transition-colors">
                  {house.name}
                </h2>
                <div className="h-px w-12 bg-accent/30 mb-4 group-hover:w-full transition-all duration-500" />
                <p className="font-sans text-text-muted text-sm mb-4">
                  {house.description}
                </p>
                <div className="inline-flex items-center px-3 py-1 bg-white rounded-full text-xs font-bold text-primary tracking-wide shadow-sm">
                  {house.gridWidth} × {house.gridHeight} FT
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Floating Controls Hint */}
        <div
          className="fixed bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:right-12 lg:translate-x-0 
          bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-white/50
          flex items-center gap-6 text-xs font-bold text-primary/60 uppercase tracking-wider animate-slide-up"
        >
          <div className="flex items-center gap-2">
            <MousePointer2 size={14} /> <span>Paint</span>
          </div>
          <div className="w-px h-3 bg-primary/10" />
          <div className="flex items-center gap-2">
            <Move size={14} /> <span>Pan</span>
          </div>
          <div className="w-px h-3 bg-primary/10" />
          <div className="flex items-center gap-2">
            <ZoomIn size={14} /> <span>Zoom</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-px h-3 bg-primary/10" />
            <RotateCw size={14} /> <span>Rotate</span>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="fixed top-0 right-0 w-[50vw] h-full bg-surface/50 -skew-x-12 translate-x-32 -z-0" />
      </div>
    </>
  );
}
