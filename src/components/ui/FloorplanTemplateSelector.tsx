import { Pencil, X, ArrowRight, Minus, Maximize2, Grid3X3 } from "lucide-react";
import { floorplanTemplates } from "../../constants/floorplanTemplates";

interface FloorplanTemplateSelectorProps {
  onSelectTemplate: (templateId: string) => void;
  onStartFromScratch: () => void;
}

// Template metadata for visual distinction
const templateMetadata = {
  'studio': {
    gradient: 'from-emerald-500/20 to-teal-500/10',
    icon: <Grid3X3 size={20} />,
    layoutHint: '━━━┃   ╱',
    difficulty: 'Easy',
    timeEstimate: '10 min'
  },
  'one-bedroom': {
    gradient: 'from-amber-500/20 to-orange-500/10',
    icon: <Maximize2 size={20} />,
    layoutHint: '━━┃━━┃ ╱',
    difficulty: 'Medium',
    timeEstimate: '15 min'
  },
  'two-room': {
    gradient: 'from-indigo-500/20 to-purple-500/10',
    icon: <Minus size={20} />,
    layoutHint: '━━┃ ╳ ━━',
    difficulty: 'Challenge',
    timeEstimate: '20 min'
  }
};

export function FloorplanTemplateSelector({
  onSelectTemplate,
  onStartFromScratch,
}: FloorplanTemplateSelectorProps) {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `
          linear-gradient(#0B57A4 1px, transparent 1px),
          linear-gradient(90deg, #0B57A4 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px'
      }} />

      {/* Ambient gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2" />

      <div className="relative z-10 w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-16 relative">
          <button
            onClick={handleBack}
            className="absolute -left-2 sm:-left-16 top-1/2 -translate-y-1/2 p-3 rounded-full
              hover:bg-primary/10 transition-all duration-300 group"
            aria-label="Go back"
          >
            <X size={20} className="text-primary/40 group-hover:text-primary transition-colors" />
          </button>

          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-1 h-8 bg-accent rounded-full" />
            <span className="text-[10px] sm:text-xs font-bold text-primary/40 uppercase tracking-[0.3em]">
              Step Two
            </span>
            <div className="w-1 h-8 bg-accent rounded-full" />
          </div>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-primary mb-4 tracking-tight">
            Choose your
            <span className="block mt-1 text-accent italic font-light">starting point</span>
          </h2>

          <p className="text-text-muted text-sm sm:text-base max-w-md mx-auto font-light leading-relaxed">
            Every great design begins somewhere. Select a foundation or start with a blank canvas.
          </p>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
          {floorplanTemplates.map((template, index) => {
            const meta = templateMetadata[template.id as keyof typeof templateMetadata];

            return (
              <button
                key={template.id}
                onClick={() => onSelectTemplate(template.id)}
                aria-label={`Start with ${template.name} - ${template.description}`}
                className="group relative bg-surface/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8
                  transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl
                  border border-primary/5 hover:border-accent/30 text-left
                  hover:bg-surface overflow-hidden"
                style={{
                  animation: `slideUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${meta.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full
                    translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8
                    transition-transform duration-500" />
                </div>

                {/* Quick start badge for first template */}
                {index === 0 && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1
                      bg-accent text-white rounded-full text-[9px] sm:text-[10px] font-bold
                      uppercase tracking-wider shadow-lg">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      Recommended
                    </span>
                  </div>
                )}

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon badge */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/5 text-primary rounded-2xl
                    flex items-center justify-center mb-6
                    group-hover:bg-accent group-hover:text-white
                    group-hover:rotate-6
                    transition-all duration-500">
                    {meta.icon}
                  </div>

                  {/* Template name */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-primary mb-2
                    group-hover:text-accent transition-colors">
                    {template.name}
                  </h3>

                  {/* Layout hint - playful visual */}
                  <div className="font-mono text-[10px] sm:text-xs text-primary/30 mb-3
                    group-hover:text-primary/50 transition-colors tracking-widest">
                    {meta.layoutHint}
                  </div>

                  {/* Description */}
                  <p className="text-text-muted/80 text-xs sm:text-sm leading-relaxed mb-6">
                    {template.description}
                  </p>

                  {/* Meta info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-primary/10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-primary/30 rounded-full" />
                      <span className="text-[10px] uppercase tracking-wider text-primary/50 font-semibold">
                        {meta.difficulty}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-accent/50 rounded-full" />
                      <span className="text-[10px] uppercase tracking-wider text-accent/70 font-semibold">
                        {meta.timeEstimate}
                      </span>
                    </div>
                  </div>

                  {/* Arrow indicator */}
                  <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100
                    transition-all duration-300 transform group-hover:translate-x-0 translate-x-2">
                    <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center shadow-lg">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>

                {/* Animated border bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent
                  opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            );
          })}

          {/* Blank Canvas - Featured */}
          <button
            onClick={onStartFromScratch}
            aria-label="Start with blank canvas - Design exactly what you imagine"
            className="group relative bg-gradient-to-br from-accent via-accent/90 to-primary/90
              rounded-3xl p-6 sm:p-8 text-left overflow-hidden
              transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl
              hover:shadow-accent/20 border border-accent/30 hover:border-accent"
            style={{
              animation: `slideUp 0.6s ease-out ${floorplanTemplates.length * 0.1}s both`
            }}
          >
            {/* Animated pattern overlay */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `
                radial-gradient(circle at 2px 2px, white 1px, transparent 0)
              `,
              backgroundSize: '24px 24px'
            }} />

            {/* Shine effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0
              -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

            {/* Badge */}
            <div className="absolute top-4 left-4 z-10">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1
                bg-white/20 backdrop-blur-sm text-white rounded-full
                text-[9px] sm:text-[10px] font-bold uppercase tracking-wider
                border border-white/30 shadow-xl">
                Unlimited
              </span>
            </div>

            <div className="relative z-10 h-full flex flex-col">
              {/* Icon */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm text-white
                rounded-2xl flex items-center justify-center mb-6
                group-hover:rotate-12 group-hover:scale-110
                transition-all duration-500">
                <Pencil size={20} />
              </div>

              <div className="flex-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
                  Blank Canvas
                </h3>

                <div className="font-mono text-[10px] sm:text-xs text-white/40 mb-3 tracking-widest">
                  ╱ ╲ ╳ ▢
                </div>

                <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-6">
                  Design exactly what you imagine. No limits, no templates.
                </p>
              </div>

              <div className="flex items-center gap-3 text-white/60 text-xs">
                <span className="font-semibold">For the bold</span>
                <span className="w-8 h-px bg-white/30" />
              </div>

              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100
                transition-all duration-300 transform group-hover:translate-x-0 translate-x-2">
                <div className="w-8 h-8 rounded-full bg-white text-accent flex items-center justify-center shadow-xl">
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Helper text */}
        <div className="text-center flex items-center justify-center gap-4 text-text-muted/40">
          <span className="hidden sm:block w-12 h-px bg-current" />
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium">
            You can always change your mind
          </p>
          <span className="hidden sm:block w-12 h-px bg-current" />
        </div>
      </div>

      {/* Custom keyframe animations */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slideUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
