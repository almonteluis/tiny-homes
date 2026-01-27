import { Pencil, X, Minus, Maximize2, Grid3X3, Compass, Ruler } from "lucide-react";
import { floorplanTemplates } from "../../constants/floorplanTemplates";

interface FloorplanTemplateSelectorProps {
  onSelectTemplate: (templateId: string) => void;
  onStartFromScratch: () => void;
}

// Haptic feedback helper
const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    navigator.vibrate(type === 'light' ? 8 : 15);
  }
};

// Blueprint card component with distinctive architectural feel
function BlueprintCard({
  children,
  className,
  variant = "default",
  onClick,
  ariaLabel,
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "featured" | "recommended";
  onClick: () => void;
  ariaLabel: string;
  index?: number;
}) {
  const handleClick = () => {
    triggerHaptic('light');
    onClick();
  };

  const variantStyles = {
    default: "bg-[#F8F6F1] border-[#E8E4DA]",
    featured: "bg-gradient-to-br from-[#C67B4E] to-[#A85D34] border-[#8B4513] text-white",
    recommended: "bg-[#F0F7F4] border-[#2D5A3D] ring-2 ring-[#2D5A3D]/20"
  };

  return (
    <button
      onClick={handleClick}
      aria-label={ariaLabel}
      className={`
        relative group overflow-hidden rounded-sm
        border-2 transition-all duration-500
        ${variantStyles[variant]} ${className}
        ${variant !== "featured"
          ? "hover:shadow-xl hover:-translate-y-1 hover:-rotate-1"
          : "hover:shadow-2xl hover:-translate-y-2 hover:shadow-[#C67B4E]/30"
        }
      `}
      style={{
        animation: `slideIn ${0.5 + index * 0.1}s ease-out both`
      }}
    >
      {/* Blueprint fold lines - architectural detail */}
      {variant === "default" && (
        <>
          <div className="absolute top-1/4 left-0 right-0 h-px bg-primary/10" />
          <div className="absolute top-2/4 left-0 right-0 h-px bg-primary/10" />
          <div className="absolute top-3/4 left-0 right-0 h-px bg-primary/10" />
        </>
      )}

      {/* Paper texture overlay */}
      <div className="absolute inset-0 opacity-[0.4] mix-blend-multiply pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* Corner measurements - technical detail */}
      <div className="absolute top-2 left-2 text-[7px] sm:text-[8px] font-mono opacity-30">
        {variant === "featured" ? "1:100" : "1:50"}
      </div>
      <div className="absolute top-2 right-2 text-[7px] sm:text-[8px] font-mono opacity-30">
        {variant === "featured" ? "°" : "24×36"}
      </div>

      {/* Grid pattern overlay */}
      {variant === "default" && (
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `
            linear-gradient(#0B57A4 1px, transparent 1px),
            linear-gradient(90deg, #0B57A4 1px, transparent 1px)
          `,
          backgroundSize: '8px 8px'
        }} />
      )}

      {children}
    </button>
  );
}

// Mini compass widget component
function CompassWidget({ size = 32 }: { size?: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 32 32" className="w-full h-full opacity-40">
        <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <path d="M16 2 L14 12 L16 16 L18 12 Z" fill="currentColor" />
        <path d="M16 30 L14 20 L16 16 L18 20 Z" fill="currentColor" opacity="0.3" />
        <text x="16" y="7" textAnchor="middle" className="text-[4px] font-mono">N</text>
      </svg>
    </div>
  );
}

export function FloorplanTemplateSelector({
  onSelectTemplate,
  onStartFromScratch,
}: FloorplanTemplateSelectorProps) {
  const handleBack = () => {
    triggerHaptic('light');
    window.history.back();
  };

  return (
    <div className="fixed inset-0 bg-[#F5F3EE] z-50 flex items-center justify-center overflow-hidden">
      {/* Drafting table surface with texture */}
      <div className="absolute inset-0" style={{
        backgroundImage: `
          linear-gradient(#0B57A4 1px, transparent 1px),
          linear-gradient(90deg, #0B57A4 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px',
        opacity: 0.025
      }} />

      {/* Paper texture overlay */}
      <div className="absolute inset-0 opacity-[0.3] mix-blend-multiply pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* Ambient pencil sketch effect */}
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-4" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pencil-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <circle cx="40" cy="40" r="0.8" fill="#0B57A4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pencil-grid)" />
      </svg>

      {/* Decorative compass graphic */}
      <div className="absolute top-8 right-8 opacity-4 hidden lg:block">
        <Compass size={100} strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-8 left-8 opacity-4 hidden lg:block rotate-45">
        <Ruler size={80} strokeWidth={0.5} />
      </div>

      {/* Vignette effect */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.03) 100%)'
      }} />

      <div className="relative z-10 w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Header - Architectural style */}
        <div className="text-center mb-10 sm:mb-16 relative" style={{ animation: 'fadeIn 0.4s ease-out' }}>
          <button
            onClick={handleBack}
            className="absolute -left-2 sm:-left-10 top-1/2 -translate-y-1/2 p-2 rounded-full
              hover:bg-black/5 transition-all duration-300 group"
            aria-label="Go back"
          >
            <X size={18} className="text-primary/30 group-hover:text-primary transition-colors" />
          </button>

          {/* Architectural title block */}
          <div className="inline-block mb-6">
            <div className="border-2 border-primary/15 px-4 py-2 inline-flex items-center gap-3 bg-white/40 backdrop-blur-sm">
              <div className="w-6 h-px bg-primary/20" />
              <span className="text-[9px] sm:text-[10px] font-mono font-bold text-primary/40 uppercase tracking-[0.35em]">
                Step 02 / 04
              </span>
              <div className="w-6 h-px bg-primary/20" />
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-primary mb-3 tracking-tight">
            Select a foundation
            <span className="block mt-2 font-light italic text-[#C67B4E]">or draw freely</span>
          </h1>

          <p className="text-primary/60 text-sm max-w-lg mx-auto font-light leading-relaxed">
            Each layout offers different constraints and creative possibilities.
            <br className="hidden sm:block" />
            Choose what inspires you today.
          </p>
        </div>

        {/* Asymmetrical Blueprint Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mb-8">
          {/* Left column - Templates */}
          <div className="col-span-2 md:col-span-2 grid grid-cols-1 gap-3 sm:gap-4">
            {/* Studio - Featured with larger card */}
            <BlueprintCard
              variant="recommended"
              onClick={() => onSelectTemplate(floorplanTemplates[0].id)}
              ariaLabel="Start with Studio Layout"
              index={0}
              className="p-4 sm:p-6 min-h-[170px] sm:min-h-[190px]"
            >
              <div className="flex gap-3 sm:gap-4 h-full">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#2D5A3D] text-white rounded-xl flex items-center justify-center shrink-0">
                  <Grid3X3 size={20} className="sm:size-24" />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-start justify-between mb-1.5 sm:mb-2">
                    <div>
                      <h3 className="font-display text-base sm:text-lg lg:text-xl font-bold text-primary">Studio Layout</h3>
                      <p className="text-primary/60 text-[10px] sm:text-xs mt-0.5">Open living with bathroom</p>
                    </div>
                    <span className="text-[7px] sm:text-[8px] font-mono bg-[#2D5A3D]/10 text-[#2D5A3D] px-1.5 sm:px-2 py-0.5 sm:py-1 rounded uppercase tracking-wider">
                      Easy
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-primary/40 font-mono">
                    <span>~200 sq ft</span>
                    <span>•</span>
                    <span>10 min</span>
                  </div>
                  {/* Mini room preview */}
                  <div className="mt-2 sm:mt-3 flex gap-1">
                    <div className="w-10 h-7 sm:w-12 sm:h-8 bg-[#2D5A3D]/20 rounded border border-[#2D5A3D]/30 flex items-center justify-center text-[7px] sm:text-[8px] font-mono text-[#2D5A3D]/60">
                      LIVE
                    </div>
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#2D5A3D]/10 rounded border border-[#2D5A3D]/20 flex items-center justify-center text-[7px] sm:text-[8px] font-mono text-[#2D5A3D]/40">
                      BATH
                    </div>
                  </div>
                </div>
              </div>
              {/* "Best for" tag */}
              <div className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 flex items-center gap-1 sm:gap-1.5 text-[8px] sm:text-[9px] text-[#2D5A3D]/60 font-medium">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#2D5A3D]/40" />
                Best for beginners
              </div>
            </BlueprintCard>

            {/* Two templates side by side below */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* One Bedroom */}
              <BlueprintCard
                variant="default"
                onClick={() => onSelectTemplate(floorplanTemplates[1].id)}
                ariaLabel="Start with One Bedroom layout"
                index={1}
                className="p-3 sm:p-4 min-h-[130px] sm:min-h-[140px]"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-2 sm:mb-3">
                  <Maximize2 size={16} className="sm:size-18" />
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-primary mb-0.5 sm:mb-1">One Bedroom</h3>
                <p className="text-primary/50 text-[9px] sm:text-[10px] leading-tight mb-2 sm:mb-3">Private sleep area</p>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[9px] text-primary/30 font-mono">
                  <span>Medium</span>
                  <span>•</span>
                  <span>15 min</span>
                </div>
              </BlueprintCard>

              {/* Two Room */}
              <BlueprintCard
                variant="default"
                onClick={() => onSelectTemplate(floorplanTemplates[2].id)}
                ariaLabel="Start with Two Room Split layout"
                index={2}
                className="p-3 sm:p-4 min-h-[130px] sm:min-h-[140px]"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-2 sm:mb-3">
                  <Minus size={16} className="sm:size-18" />
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-primary mb-0.5 sm:mb-1">Two Room</h3>
                <p className="text-primary/50 text-[9px] sm:text-[10px] leading-tight mb-2 sm:mb-3">Flexible spaces</p>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[9px] text-primary/30 font-mono">
                  <span>Challenge</span>
                  <span>•</span>
                  <span>20 min</span>
                </div>
              </BlueprintCard>
            </div>
          </div>

          {/* Right column - Blank Canvas (prominent) */}
          <div className="col-span-2 md:col-span-2">
            <BlueprintCard
              variant="featured"
              onClick={onStartFromScratch}
              ariaLabel="Start with blank canvas"
              index={3}
              className="p-5 sm:p-7 min-h-[300px] sm:min-h-auto h-full"
            >
              {/* Animated pencil graphic */}
              <div className="absolute -right-3 -bottom-3 sm:-right-4 sm:-bottom-4 opacity-15 group-hover:rotate-12 transition-transform duration-500">
                <Pencil size={80} className="sm:size-100" strokeWidth={1} />
              </div>

              {/* Compass rose decorative element */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-25">
                <Compass size={32} className="sm:size-40" strokeWidth={1.5} />
              </div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 sm:mb-5">
                  <Pencil size={24} className="sm:size-28" />
                </div>

                <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold mb-1.5 sm:mb-2">Blank Canvas</h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  No walls. No limits. No templates. Just you and the empty space, waiting for your vision.
                </p>

                <div className="mt-auto">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg backdrop-blur-sm border border-white/20">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white/60" />
                    <span className="text-[10px] sm:text-xs font-medium">For experienced designers</span>
                  </div>
                </div>

                {/* Decorative measurement lines */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex justify-between text-[7px] sm:text-[8px] font-mono opacity-40">
                  <span>0</span>
                  <span className="tracking-widest">──────</span>
                  <span>∞</span>
                </div>
              </div>
            </BlueprintCard>
          </div>
        </div>

        {/* Footer with compass and note */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <CompassWidget size={28} />
          <div className="text-center">
            <div className="inline-flex items-center gap-3 sm:gap-4 text-primary/30 text-[8px] sm:text-[9px] uppercase tracking-widest font-medium">
              <span className="hidden sm:inline w-6 h-px bg-current" />
              <span>All choices can be modified later</span>
              <span className="hidden sm:inline w-6 h-px bg-current" />
            </div>
          </div>
          <CompassWidget size={28} />
        </div>
      </div>

      {/* Custom animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px) rotate(-2deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
          }
        }
      `}</style>
    </div>
  );
}
