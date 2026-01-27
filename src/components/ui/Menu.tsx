import {
  Home,
  Container,
  Truck,
  Warehouse,
  MousePointer2,
  Move,
  ZoomIn,
  TrendingUp,
  Zap,
  Award,
  Sparkles,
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

// Benefit badges for social proof and value perception
const benefitBadges = [
  { icon: <Zap size={14} />, text: "Fast & Fun" },
  { icon: <TrendingUp size={14} />, text: "Learn by Doing" },
  { icon: <Award size={14} />, text: "Real Skills" },
];

export function Menu() {
  const { startDesign } = useGameStateStore();
  const { initializeGrid, applyFloorplanTemplate } = useDesignStore();
  const { clearHistory } = useHistoryStore();
  const [selectedHouseType, setSelectedHouseType] = useState<HouseType | null>(null);

  const handleSelectHouse = (type: HouseType) => {
    setSelectedHouseType(type);
  };

  const handleSelectTemplate = (templateId: string) => {
    if (!selectedHouseType) return;
    initializeGrid(selectedHouseType);
    applyFloorplanTemplate(templateId);
    clearHistory();
    startDesign(selectedHouseType);
  };

  const handleStartFromScratch = () => {
    if (!selectedHouseType) return;
    initializeGrid(selectedHouseType);
    clearHistory();
    startDesign(selectedHouseType);
  };

  return (
    <>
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
      <div className="relative z-10 w-full lg:w-1/3 min-w-[320px] flex flex-col justify-center p-6 sm:p-12 lg:p-16">
        <div className="space-y-4 sm:space-y-6 animate-fade-in">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary text-background rounded-2xl flex items-center justify-center mb-4 sm:mb-8 shadow-xl rotate-3" aria-hidden="true">
            <Home size={28} className="sm:size-32" />
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-[0.9] text-primary tracking-tight">
            Tiny
            <br />
            House
            <br />
            <span className="text-accent italic font-light">Architect</span>
          </h1>

          <p className="text-text-muted text-base sm:text-lg max-w-sm font-light leading-relaxed border-l-2 border-accent/30 pl-4 sm:pl-6">
            Design spaces that work. Watch costs add up in real time. Build confidence, one square foot at a time.
          </p>

          {/* Benefit badges - social proof + value perception */}
          <div className="pt-4 sm:pt-8 flex flex-wrap gap-3">
            {benefitBadges.map((badge, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/5 rounded-full text-[10px] sm:text-xs font-semibold text-primary uppercase tracking-wide"
              >
                <span aria-hidden="true">{badge.icon}</span>
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Selection */}
      <div className="relative z-10 flex-1 flex flex-col justify-center p-4 sm:p-6 lg:p-16 h-full overflow-y-auto custom-scrollbar">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 w-full max-w-6xl mx-auto items-stretch">
          {houseTypes.map((house, index) => (
            <button
              key={house.type}
              onClick={() => handleSelectHouse(house.type)}
              aria-label={`Select ${house.name} - ${house.description}`}
              className="group relative flex flex-col bg-surface hover:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-8
                transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl border border-transparent hover:border-accent/20 text-left w-full active:scale-95"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Popular badge for first option - anchoring effect */}
              {index === 0 && (
                <div className="absolute -top-2 -right-2 bg-accent text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <Sparkles size={10} aria-hidden="true" />
                  Popular
                </div>
              )}

              <div
                className="w-16 h-16 sm:w-20 sm:h-20 text-primary mb-4 sm:mb-8 opacity-80 group-hover:scale-110 group-hover:text-accent transition-all duration-300 ease-out"
              >
                {houseIcons[house.type]}
              </div>

              <div className="mt-auto">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                  {house.name}
                </h2>
                <div className="h-px w-8 sm:w-12 bg-accent/30 mb-3 sm:mb-4 group-hover:w-full transition-all duration-300" />
                <p className="font-sans text-text-muted text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                  {house.description}
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full text-[10px] sm:text-xs font-bold text-primary tracking-wide shadow-sm">
                  <span>{house.gridWidth} × {house.gridHeight} FT</span>
                  <span className="text-primary/30">•</span>
                  <span className="text-accent">Start Free</span>
                </div>
              </div>

              {/* Touch feedback indicator for mobile */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 sm:opacity-0 transition-opacity duration-200">
                <div className="w-8 h-8 rounded-full border-2 border-accent/20 flex items-center justify-center">
                  <span className="text-accent text-sm">→</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile-optimized Controls Hint */}
        <div
          className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:right-12 lg:translate-x-0
          bg-surface/95 backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg border border-white/50
          flex items-center gap-3 sm:gap-6 text-[10px] sm:text-xs font-bold text-primary/60 uppercase tracking-wider animate-slide-up"
        >
          <div className="flex items-center gap-1.5">
            <MousePointer2 size={12} className="sm:size-14" /> <span className="hidden xs:inline">Tap</span><span className="xs:hidden">Tap</span>
          </div>
          <div className="w-px h-2.5 sm:h-3 bg-primary/10" />
          <div className="flex items-center gap-1.5">
            <Move size={12} className="sm:size-14" /> <span className="hidden xs:inline">Drag</span><span className="xs:hidden">Drag</span>
          </div>
          <div className="w-px h-2.5 sm:h-3 bg-primary/10" />
          <div className="flex items-center gap-1.5">
            <ZoomIn size={12} className="sm:size-14" /> <span className="hidden sm:inline">Pinch</span><span className="sm:hidden">Pinch</span>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="fixed top-0 right-0 w-[50vw] h-full bg-surface/50 -skew-x-12 translate-x-32 -z-0" />
      </div>
    </>
  );
}
