import { Pencil, Minus, Maximize2, Grid3X3, Compass, Ruler, Layers, Building2 } from "lucide-react";
import { useDesignStore } from "../../stores/designStore";
import { useHistoryStore } from "../../stores/historyStore";
import { useGameStateStore } from "../../stores/gameStateStore";
import type { HouseType } from "../../types";

interface FloorplanTemplateSelectorProps {
  onSelectTemplate: (templateId?: string) => void;
  selectedHouseType: HouseType | null;
}

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    navigator.vibrate(type === 'light' ? 8 : 15);
  }
};

// Blueprint card with technical aesthetic
function BlueprintCard({
  icon,
  title,
  description,
  specs,
  onClick,
  ariaLabel,
  featured = false,
  templateId,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  specs: string;
  onClick: (templateId?: string) => void;
  ariaLabel: string;
  featured?: boolean;
  templateId?: string;
}) {
  return (
    <button
      onClick={() => {
        triggerHaptic('light');
        if (templateId) {
          onClick(templateId);
        } else {
          onClick('blank-canvas');
        }
      }}
      aria-label={ariaLabel}
      className={`
        group relative overflow-hidden rounded-xl transition-all duration-300
        ${featured
          ? 'bg-white/15 border-2 border-white hover:bg-white/20 hover:scale-[1.02]'
          : 'bg-white/5 border-2 border-white/20 hover:bg-white/10 hover:border-white/40'
        }
      `}
    >
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px'
      }} />

      {/* Corner markers */}
      <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-white/30" />
      <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-white/30" />
      <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-white/30" />
      <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-white/30" />

      {/* Content */}
      <div className="relative p-6 sm:p-8 flex flex-col items-center justify-center min-h-[200px]">
        {/* Icon */}
        <div className={`
          mb-5 p-4 rounded-2xl transition-transform duration-300
          ${featured ? 'bg-white/25' : 'bg-white/10'}
        `}>
          <div className="text-white">
            {icon}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-white/70 text-sm mb-5 text-center leading-relaxed max-w-xs">
          {description}
        </p>

        {/* Technical specs */}
        <div className="flex items-center gap-2 text-xs font-mono text-white/50 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
          <Layers size={12} />
          <span>{specs}</span>
        </div>
      </div>
    </button>
  );
}

export function FloorplanTemplateSelector({
  onSelectTemplate,
  selectedHouseType,
}: FloorplanTemplateSelectorProps) {
  const { initializeGrid, applyFloorplanTemplate } = useDesignStore();
  const { clearHistory } = useHistoryStore();
  const { startDesign } = useGameStateStore();

  const handleSelectTemplate = (templateId?: string) => {
    if (!selectedHouseType || !templateId) return;
    initializeGrid(selectedHouseType);
    applyFloorplanTemplate(templateId);
    clearHistory();
    startDesign(selectedHouseType);
    onSelectTemplate(templateId);
  };

  const handleStartFromScratch = (templateId?: string) => {
    if (!selectedHouseType) return;
    initializeGrid(selectedHouseType);
    clearHistory();
    startDesign(selectedHouseType);
    onSelectTemplate(templateId || 'blank-canvas');
  };

  return (
    <div className="fixed inset-0 overflow-hidden flex items-center justify-center">
      {/* Deep blueprint blue background */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: '#1e3a8a' }}>
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }} />

        {/* Diagonal grid for detail */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(255,255,255,0.05) 25%, transparent 25%),
            linear-gradient(-45deg, rgba(255,255,255,0.05) 25%, transparent 25%)
          `,
          backgroundSize: '48px 48px'
        }} />
      </div>

      {/* Vignette effect */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)'
      }} />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-10">
          {/* Selected house indicator */}
          {selectedHouseType && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 mb-6">
              <Building2 size={14} />
              <span className="text-xs font-mono font-bold text-white/80 uppercase tracking-wider">
                {selectedHouseType.replace('-', ' ')}
              </span>
            </div>
          )}

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 tracking-tight">
            Choose your layout
          </h1>

          <p className="text-white/70 text-base max-w-xl mx-auto">
            Select a pre-designed template or start with a blank canvas
          </p>
        </div>

        {/* Template Grid - 2x2 */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mb-8">
          {/* Studio */}
          <BlueprintCard
            icon={<Grid3X3 size={32} strokeWidth={1.5} />}
            title="Studio"
            description="Open living with bathroom"
            specs="~200 ft² • Efficient"
            onClick={handleSelectTemplate}
            ariaLabel="Select Studio Layout"
            templateId="studio"
          />

          {/* One Bedroom */}
          <BlueprintCard
            icon={<Maximize2 size={32} strokeWidth={1.5} />}
            title="One Bedroom"
            description="Private sleep area"
            specs="~320 ft² • Private"
            onClick={handleSelectTemplate}
            ariaLabel="Select One Bedroom Layout"
            templateId="one-bedroom"
          />

          {/* Two Room */}
          <BlueprintCard
            icon={<Minus size={32} strokeWidth={1.5} />}
            title="Two Room"
            description="Flexible spaces"
            specs="~400 ft² • Spacious"
            onClick={handleSelectTemplate}
            ariaLabel="Select Two Room Layout"
            templateId="two-room"
          />

          {/* Blank Canvas - Featured */}
          <BlueprintCard
            icon={<Pencil size={32} strokeWidth={1.5} />}
            title="Blank Canvas"
            description="Start from scratch"
            specs="Unlimited"
            onClick={handleStartFromScratch}
            ariaLabel="Start with blank canvas"
            featured
          />
        </div>

        {/* Footer note */}
        <div className="flex items-center justify-center gap-4 text-white/40 text-xs font-mono uppercase tracking-wider">
          <div className="w-8 h-px bg-white/20" />
          <span>All layouts can be modified</span>
          <div className="w-8 h-px bg-white/20" />
        </div>
      </div>

      {/* Decorative compass */}
      <div className="absolute bottom-8 right-8 opacity-10 hidden sm:block pointer-events-none">
        <Compass size={120} strokeWidth={0.5} className="text-white" />
      </div>

      {/* Decorative ruler */}
      <div className="absolute top-8 left-8 opacity-10 hidden sm:block rotate-90 pointer-events-none">
        <Ruler size={100} strokeWidth={0.5} className="text-white" />
      </div>
    </div>
  );
}
