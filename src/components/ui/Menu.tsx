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
import { houseTypes } from "../../constants/houseTypes";
import type { HouseType } from "../../types";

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

interface MenuProps {
  onSelectHouse?: (type: string) => void;
}

export function Menu({ onSelectHouse }: MenuProps) {
  const handleSelectHouse = (type: HouseType) => {
    if (onSelectHouse) {
      onSelectHouse(type);
    }
  };

  return (
    <div className="fixed inset-0 bg-background overflow-hidden flex flex-col lg:flex-row">
      {/* Blueprint texture background */}
      <div className="absolute inset-0" style={{ backgroundColor: '#F5F3EE' }}>
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `
            linear-gradient(#0B57A4 1px, transparent 1px),
            linear-gradient(90deg, #0B57A4 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
          opacity: 0.4
        }} />
      </div>

      {/* Left Panel - Branding */}
      <div className="relative z-10 w-full lg:w-1/3 min-w-[320px] flex flex-col justify-center p-6 sm:p-12 lg:p-16">
        <div className="space-y-4 sm:space-y-6">
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#2D5A3D] text-white rounded-2xl flex items-center justify-center mb-4 sm:mb-8 shadow-xl rotate-3" aria-hidden="true">
            <Home size={28} className="sm:size-32" strokeWidth={2} />
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-[0.9] text-primary tracking-tight">
            Tiny
            <br />
            House
            <br />
            <span className="text-[#C67B4E] italic font-light">Architect</span>
          </h1>

          <p className="text-text-muted text-base sm:text-lg max-w-sm font-light leading-relaxed border-l-2 border-[#C67B4E]/30 pl-4 sm:pl-6">
            Design spaces that work. Watch costs add up in real time. Build confidence, one square foot at a time.
          </p>

          {/* Benefit badges */}
          <div className="pt-4 sm:pt-8 flex flex-wrap gap-3">
            {benefitBadges.map((badge, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2D5A3D]/10 rounded-full text-[10px] sm:text-xs font-semibold text-[#2D5A3D] uppercase tracking-wide"
              >
                {badge.icon}
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - House Selection */}
      <div className="relative z-10 flex-1 flex flex-col justify-center p-4 sm:p-6 lg:p-16 h-full overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 w-full max-w-6xl mx-auto items-stretch">
          {houseTypes.map((house, index) => (
            <button
              key={house.type}
              onClick={() => handleSelectHouse(house.type)}
              aria-label={`Select ${house.name} - ${house.description}`}
              className="group relative flex flex-col bg-[#F8F6F1] hover:bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8
                transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl border-2 border-[#E8E4DA] hover:border-[#2D5A3D]/20 text-left w-full active:scale-95 cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Popular badge */}
              {index === 0 && (
                <div className="absolute -top-2 -right-2 bg-[#C67B4E] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <Sparkles size={10} />
                  Popular
                </div>
              )}

              {/* Icon container with blueprint styling */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 p-3 bg-white/50 rounded-xl border border-[#E8E4DA] group-hover:border-[#2D5A3D]/30 group-hover:scale-110 transition-all duration-300">
                <div className="text-[#2D5A3D] w-full h-full flex items-center justify-center">
                  {houseIcons[house.type]}
                </div>
              </div>

              <div className="mt-auto">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary mb-2 group-hover:text-[#2D5A3D] transition-colors">
                  {house.name}
                </h2>
                <div className="h-px w-8 sm:w-12 bg-[#C67B4E]/30 mb-3 sm:mb-4 group-hover:w-full transition-all duration-300" />
                <p className="font-sans text-text-muted text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed">
                  {house.description}
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-[10px] sm:text-xs font-bold text-[#2D5A3D] tracking-wide shadow-sm border border-[#E8E4DA]">
                  <span>{house.gridWidth} × {house.gridHeight} FT</span>
                  <span className="text-[#C67B4E]">•</span>
                  <span className="text-[#C67B4E] font-semibold">Start</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile controls hint */}
        <div
          className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:right-12 lg:translate-x-0
            bg-[#F8F6F1]/95 backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg border border-[#E8E4DA]
            flex items-center gap-3 sm:gap-6 text-[10px] sm:text-xs font-bold text-primary/60 uppercase tracking-wider"
        >
          <div className="flex items-center gap-1.5">
            <MousePointer2 size={12} />
            <span className="hidden xs:inline">Tap</span>
            <span className="xs:hidden">Tap</span>
          </div>
          <div className="w-px h-2.5 sm:h-3 bg-primary/10" />
          <div className="flex items-center gap-1.5">
            <Move size={12} />
            <span className="hidden xs:inline">Drag</span>
            <span className="xs:hidden">Drag</span>
          </div>
          <div className="w-px h-2.5 sm:h-3 bg-primary/10" />
          <div className="flex items-center gap-1.5">
            <ZoomIn size={12} />
            <span className="hidden sm:inline">Pinch</span>
            <span className="sm:hidden">Pinch</span>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="fixed top-0 right-0 w-[50vw] h-full bg-[#2D5A3D]/5 -skew-x-12 translate-x-32 -z-0 pointer-events-none" />
    </div>
  );
}
