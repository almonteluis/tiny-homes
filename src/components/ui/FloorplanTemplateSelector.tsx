import { Pencil, X, Minus, Maximize2, Grid3X3 } from "lucide-react";
import { floorplanTemplates } from "../../constants/floorplanTemplates";

interface FloorplanTemplateSelectorProps {
  onSelectTemplate: (templateId: string) => void;
  onStartFromScratch: () => void;
}

export function FloorplanTemplateSelector({
  onSelectTemplate,
  onStartFromScratch,
}: FloorplanTemplateSelectorProps) {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center overflow-hidden">
      {/* Animated background grid - blueprint inspired */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `
          linear-gradient(#0B57A4 1px, transparent 1px),
          linear-gradient(90deg, #0B57A4 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px'
      }} />

      {/* Ambient gradient orbs - subtle atmosphere */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2" />

      <div className="relative z-10 w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 relative">
          <button
            onClick={handleBack}
            className="absolute -left-2 sm:-left-12 top-1/2 -translate-y-1/2 p-3 rounded-full
              hover:bg-primary/10 transition-all duration-300 group"
            aria-label="Go back"
          >
            <X size={18} className="text-primary/40 group-hover:text-primary transition-colors" />
          </button>

          <div className="inline-flex items-center justify-center gap-3 mb-5">
            <div className="w-1 h-7 bg-accent rounded-full" />
            <span className="text-[10px] sm:text-xs font-bold text-primary/40 uppercase tracking-[0.3em]">
              Step Two
            </span>
            <div className="w-1 h-7 bg-accent rounded-full" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-primary mb-3 tracking-tight">
            Choose your
            <span className="block mt-1 text-accent italic font-light">starting point</span>
          </h2>

          <p className="text-text-muted text-sm sm:text-base max-w-md mx-auto font-light leading-relaxed">
            Every great design begins somewhere. Select a foundation or start with a blank canvas.
          </p>
        </div>

        {/* 2x2 Balanced Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 max-w-3xl mx-auto mb-8">
          {/* Row 1, Col 1: Studio (Recommended) */}
          <button
            onClick={() => onSelectTemplate(floorplanTemplates[0].id)}
            aria-label={`Start with ${floorplanTemplates[0].name} - ${floorplanTemplates[0].description}`}
            className="group relative bg-surface/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6
              transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-2xl
              border border-primary/5 hover:border-accent/30 text-left
              hover:bg-surface overflow-hidden aspect-[4/3] sm:aspect-auto flex flex-col"
            >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Recommended badge */}
            <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1
                bg-accent text-white rounded-full text-[8px] sm:text-[9px] font-bold
                uppercase tracking-wider shadow-lg">
                <span className="w-1 h-1 bg-white rounded-full animate-pulse" />
                Pick this
              </span>
            </div>

            <div className="relative z-10 flex flex-col h-full">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/5 text-primary rounded-xl sm:rounded-2xl
                flex items-center justify-center mb-3 sm:mb-4
                group-hover:bg-accent group-hover:text-white
                group-hover:rotate-6 transition-all duration-500">
                <Grid3X3 size={16} className="sm:size-20" />
              </div>

              <h3 className="font-display text-base sm:text-xl font-bold text-primary mb-1 sm:mb-2
                group-hover:text-accent transition-colors">
                Studio Layout
              </h3>

              <p className="text-text-muted/80 text-[10px] sm:text-xs leading-relaxed mb-auto">
                Open living space with compact bathroom
              </p>

              <div className="flex items-center gap-2 sm:gap-3 pt-2 sm:pt-3 mt-2 sm:mt-3 border-t border-primary/10">
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-primary/50 font-semibold">Easy</span>
                <span className="w-px h-2 bg-primary/10" />
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-accent/70 font-semibold">10 min</span>
              </div>
            </div>
          </button>

          {/* Row 1, Col 2: One Bedroom */}
          <button
            onClick={() => onSelectTemplate(floorplanTemplates[1].id)}
            aria-label={`Start with ${floorplanTemplates[1].name} - ${floorplanTemplates[1].description}`}
            className="group relative bg-surface/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6
              transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-2xl
              border border-primary/5 hover:border-accent/30 text-left
              hover:bg-surface overflow-hidden aspect-[4/3] sm:aspect-auto flex flex-col"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/5 text-primary rounded-xl sm:rounded-2xl
                flex items-center justify-center mb-3 sm:mb-4
                group-hover:bg-accent group-hover:text-white
                group-hover:rotate-6 transition-all duration-500">
                <Maximize2 size={16} className="sm:size-20" />
              </div>

              <h3 className="font-display text-base sm:text-xl font-bold text-primary mb-1 sm:mb-2
                group-hover:text-accent transition-colors">
                One Bedroom
              </h3>

              <p className="text-text-muted/80 text-[10px] sm:text-xs leading-relaxed mb-auto">
                Separate bedroom, bathroom, and living space
              </p>

              <div className="flex items-center gap-2 sm:gap-3 pt-2 sm:pt-3 mt-2 sm:mt-3 border-t border-primary/10">
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-primary/50 font-semibold">Medium</span>
                <span className="w-px h-2 bg-primary/10" />
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-accent/70 font-semibold">15 min</span>
              </div>
            </div>
          </button>

          {/* Row 2, Col 1: Two Room Split */}
          <button
            onClick={() => onSelectTemplate(floorplanTemplates[2].id)}
            aria-label={`Start with ${floorplanTemplates[2].name} - ${floorplanTemplates[2].description}`}
            className="group relative bg-surface/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6
              transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-2xl
              border border-primary/5 hover:border-accent/30 text-left
              hover:bg-surface overflow-hidden aspect-[4/3] sm:aspect-auto flex flex-col"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/5 text-primary rounded-xl sm:rounded-2xl
                flex items-center justify-center mb-3 sm:mb-4
                group-hover:bg-accent group-hover:text-white
                group-hover:rotate-6 transition-all duration-500">
                <Minus size={16} className="sm:size-20" />
              </div>

              <h3 className="font-display text-base sm:text-xl font-bold text-primary mb-1 sm:mb-2
                group-hover:text-accent transition-colors">
                Two Room Split
              </h3>

              <p className="text-text-muted/80 text-[10px] sm:text-xs leading-relaxed mb-auto">
                Two main rooms with central bathroom
              </p>

              <div className="flex items-center gap-2 sm:gap-3 pt-2 sm:pt-3 mt-2 sm:mt-3 border-t border-primary/10">
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-primary/50 font-semibold">Challenge</span>
                <span className="w-px h-2 bg-primary/10" />
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-accent/70 font-semibold">20 min</span>
              </div>
            </div>
          </button>

          {/* Row 2, Col 2: Blank Canvas (Featured) */}
          <button
            onClick={onStartFromScratch}
            aria-label="Start with blank canvas - Design exactly what you imagine"
            className="group relative bg-gradient-to-br from-accent via-accent/90 to-primary/90
              rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-left overflow-hidden
              transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-2xl
              hover:shadow-accent/20 border border-accent/30 hover:border-accent
              aspect-[4/3] sm:aspect-auto flex flex-col"
          >
            {/* Animated pattern overlay */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `
                radial-gradient(circle at 2px 2px, white 1px, transparent 0)
              `,
              backgroundSize: '20px 20px'
            }} />

            {/* Shine effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0
              -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm text-white
                rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4
                group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                <Pencil size={16} className="sm:size-20" />
              </div>

              <h3 className="font-display text-base sm:text-xl font-bold text-white mb-1 sm:mb-2">
                Blank Canvas
              </h3>

              <p className="text-white/80 text-[10px] sm:text-xs leading-relaxed mb-auto">
                Design exactly what you imagine
              </p>

              <div className="flex items-center gap-2 sm:gap-3 pt-2 sm:pt-3 mt-2 sm:mt-3 border-t border-white/20">
                <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-white/70 font-semibold">No limits</span>
              </div>
            </div>
          </button>
        </div>

        {/* Helper text - architectural detail */}
        <div className="text-center flex items-center justify-center gap-3 sm:gap-4 text-text-muted/30">
          <span className="hidden sm:block w-8 h-px bg-current" />
          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-medium">
            You can always change your mind
          </p>
          <span className="hidden sm:block w-8 h-px bg-current" />
        </div>
      </div>
    </div>
  );
}
