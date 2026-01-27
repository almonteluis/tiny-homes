import { Pencil, X, Minus, Maximize2, Grid3X3, Compass, Ruler } from "lucide-react";
import { floorplanTemplates } from "../../constants/floorplanTemplates";

interface FloorplanTemplateSelectorProps {
  onSelectTemplate: (templateId: string) => void;
  onStartFromScratch: () => void;
}

// Blueprint card component with distinctive architectural feel
function BlueprintCard({
  children,
  className,
  variant = "default",
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "featured" | "recommended";
  onClick: () => void;
  ariaLabel: string;
}) {
  const variantStyles = {
    default: "bg-[#F8F6F1] border-[#E8E4DA]",
    featured: "bg-gradient-to-br from-[#C67B4E] to-[#A85D34] border-[#8B4513] text-white",
    recommended: "bg-[#F0F7F4] border-[#2D5A3D] ring-2 ring-[#2D5A3D]/20"
  };

  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className={`
        relative group overflow-hidden rounded-sm
        border-2 transition-all duration-500
        ${variantStyles[variant]} ${className}
        ${variant !== "featured" ? "hover:shadow-xl hover:-translate-y-1 hover:-rotate-1" : "hover:shadow-2xl hover:-translate-y-2 hover:shadow-[#C67B4E]/30"}
      `}
    >
      {/* Blueprint fold lines - architectural detail */}
      {variant === "default" && (
        <>
          <div className="absolute top-1/4 left-0 right-0 h-px bg-primary/10" />
          <div className="absolute top-2/4 left-0 right-0 h-px bg-primary/10" />
          <div className="absolute top-3/4 left-0 right-0 h-px bg-primary/10" />
        </>
      )}

      {/* Corner measurements - technical detail */}
      <div className="absolute top-2 left-2 text-[8px] font-mono opacity-30">
        {variant === "featured" ? "1:100" : "1:50"}
      </div>
      <div className="absolute top-2 right-2 text-[8px] font-mono opacity-30">
        {variant === "featured" ? "°" : "24×36"}
      </div>

      {/* Grid pattern overlay */}
      {variant === "default" && (
        <div className="absolute inset-0 opacity-[0.03]" style={{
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

export function FloorplanTemplateSelector({
  onSelectTemplate,
  onStartFromScratch,
}: FloorplanTemplateSelectorProps) {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="fixed inset-0 bg-[#F5F3EE] z-50 flex items-center justify-center overflow-hidden">
      {/* Drafting table surface */}
      <div className="absolute inset-0" style={{
        backgroundImage: `
          linear-gradient(#0B57A4 1px, transparent 1px),
          linear-gradient(90deg, #0B57A4 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px',
        opacity: 0.03
      }} />

      {/* Ambient pencil sketch effect */}
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pencil-grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="1" fill="#0B57A4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pencil-grid)" />
      </svg>

      {/* Decorative compass graphic */}
      <div className="absolute top-8 right-8 opacity-5 hidden lg:block">
        <Compass size={120} strokeWidth={1} />
      </div>
      <div className="absolute bottom-8 left-8 opacity-5 hidden lg:block rotate-45">
        <Ruler size={100} strokeWidth={1} />
      </div>

      <div className="relative z-10 w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Header - Architectural style */}
        <div className="text-center mb-10 sm:mb-16 relative">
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
            <div className="border-2 border-primary/20 px-4 py-2 inline-flex items-center gap-3 bg-white/50 backdrop-blur-sm">
              <div className="w-8 h-px bg-primary/30" />
              <span className="text-[10px] font-mono font-bold text-primary/40 uppercase tracking-[0.3em]">
                Step 02 / 04
              </span>
              <div className="w-8 h-px bg-primary/30" />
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

        {/* Asymmetrical Blueprint Grid - More dynamic layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mb-8">
          {/* Left column - Templates */}
          <div className="col-span-2 md:col-span-2 grid grid-cols-1 gap-3 sm:gap-4">
            {/* Studio - Featured with larger card */}
            <BlueprintCard
              variant="recommended"
              onClick={() => onSelectTemplate(floorplanTemplates[0].id)}
              ariaLabel="Start with Studio Layout"
              className="p-5 sm:p-7 min-h-[180px] sm:min-h-[200px]"
            >
              <div className="flex gap-4 h-full">
                <div className="w-14 h-14 bg-[#2D5A3D] text-white rounded-xl flex items-center justify-center shrink-0">
                  <Grid3X3 size={24} />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-primary">Studio Layout</h3>
                      <p className="text-primary/60 text-xs mt-1">Open living with bathroom</p>
                    </div>
                    <span className="text-[8px] font-mono bg-[#2D5A3D]/10 text-[#2D5A3D] px-2 py-1 rounded uppercase tracking-wider">
                      Easy
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-primary/40 font-mono">
                    <span>~200 sq ft</span>
                    <span>•</span>
                    <span>10 min</span>
                  </div>
                  {/* Mini room preview */}
                  <div className="mt-3 flex gap-1">
                    <div className="w-12 h-8 bg-[#2D5A3D]/20 rounded border border-[#2D5A3D]/30 flex items-center justify-center text-[8px] font-mono text-[#2D5A3D]/60">
                      LIVE
                    </div>
                    <div className="w-8 h-8 bg-[#2D5A3D]/10 rounded border border-[#2D5A3D]/20 flex items-center justify-center text-[8px] font-mono text-[#2D5A3D]/40">
                      BATH
                    </div>
                  </div>
                </div>
              </div>
              {/* "Best for" tag */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[9px] text-[#2D5A3D]/60 font-medium">
                <div className="w-2 h-2 rounded-full bg-[#2D5A3D]/40" />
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
                className="p-4 min-h-[140px]"
              >
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-3">
                  <Maximize2 size={18} />
                </div>
                <h3 className="font-display text-sm font-bold text-primary mb-1">One Bedroom</h3>
                <p className="text-primary/50 text-[10px] leading-tight mb-3">Private sleep area</p>
                <div className="flex items-center gap-2 text-[9px] text-primary/30 font-mono">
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
                className="p-4 min-h-[140px]"
              >
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-3">
                  <Minus size={18} />
                </div>
                <h3 className="font-display text-sm font-bold text-primary mb-1">Two Room</h3>
                <p className="text-primary/50 text-[10px] leading-tight mb-3">Flexible spaces</p>
                <div className="flex items-center gap-2 text-[9px] text-primary/30 font-mono">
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
              className="p-6 sm:p-8 min-h-[340px] sm:min-h-auto h-full"
            >
              {/* Animated pencil graphic */}
              <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:rotate-12 transition-transform duration-500">
                <Pencil size={100} strokeWidth={1} />
              </div>

              {/* Compass rose decorative element */}
              <div className="absolute top-4 right-4 opacity-30">
                <Compass size={40} strokeWidth={1.5} />
              </div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-5">
                  <Pencil size={28} />
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2">Blank Canvas</h3>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  No walls. No limits. No templates. Just you and the empty space, waiting for your vision.
                </p>

                <div className="mt-auto">
                  <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg backdrop-blur-sm border border-white/20">
                    <div className="w-2 h-2 rounded-full bg-white/60" />
                    <span className="text-xs font-medium">For experienced designers</span>
                  </div>
                </div>

                {/* Decorative measurement lines */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[8px] font-mono opacity-40">
                  <span>0</span>
                  <span>──────</span>
                  <span>∞</span>
                </div>
              </div>
            </BlueprintCard>
          </div>
        </div>

        {/* Footer note - architect's desk style */}
        <div className="text-center">
          <div className="inline-flex items-center gap-4 text-primary/30 text-[9px] uppercase tracking-widest font-medium">
            <span className="hidden sm:inline w-8 h-px bg-current" />
            <span>All choices can be modified later</span>
            <span className="hidden sm:inline w-8 h-px bg-current" />
          </div>
        </div>
      </div>

      {/* Custom scrollbar styling */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
