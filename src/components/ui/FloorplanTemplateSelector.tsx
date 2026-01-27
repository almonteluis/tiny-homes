import { LayoutTemplate, Pencil, X, ArrowRight } from "lucide-react";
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
    // This will be handled by the parent clearing selectedHouseType
    window.history.back();
  };

  return (
    <div className="fixed inset-0 bg-background/98 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in overflow-y-auto">
      <div className="max-w-5xl w-full py-4">
        {/* Header with back button */}
        <div className="text-center mb-6 sm:mb-12 relative">
          <button
            onClick={handleBack}
            className="absolute left-0 top-0 sm:-top-2 p-2 -ml-12 sm:-ml-16 rounded-full hover:bg-primary/5 transition-colors group"
            aria-label="Go back"
          >
            <X size={20} className="text-primary/60 group-hover:text-primary transition-colors" />
          </button>

          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary text-background rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-xl">
            <LayoutTemplate size={24} className="sm:size-32" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary mb-2 sm:mb-4">
            How do you want to start?
          </h2>
          <p className="text-text-muted text-sm sm:text-lg max-w-2xl mx-auto px-4">
            Jump in with a layout or design from scratch. Either way, you're in control.
          </p>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6">
          {/* Template Options */}
          {floorplanTemplates.map((template, index) => (
            <button
              key={template.id}
              onClick={() => onSelectTemplate(template.id)}
              aria-label={`Start with ${template.name} template - ${template.description}`}
              className="group relative flex flex-col bg-surface hover:bg-white rounded-[1.2rem] sm:rounded-[2rem] p-4 sm:p-6
                transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl active:scale-95
                border border-transparent hover:border-accent/20 text-left h-full"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              {/* Quick start badge for first template */}
              {index === 0 && (
                <div className="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 bg-emerald-500 text-white px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow-md">
                  Quick Start
                </div>
              )}

              {/* Icon Badge */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3 sm:mb-4
                group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <LayoutTemplate size={16} className="sm:size-20" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-display text-lg sm:text-2xl font-bold text-primary mb-1.5 sm:mb-2 group-hover:text-accent transition-colors">
                  {template.name}
                </h3>
                <div className="h-px w-6 sm:w-8 bg-accent/30 mb-2 sm:mb-3 group-hover:w-full transition-all duration-300" />
                <p className="text-text-muted text-xs sm:text-sm leading-relaxed">
                  {template.description}
                </p>
              </div>

              {/* Touch feedback for mobile */}
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-accent/20 flex items-center justify-center bg-white/50">
                  <ArrowRight size={12} className="sm:size-14 text-accent" />
                </div>
              </div>
            </button>
          ))}

          {/* Start from Scratch Option */}
          <button
            onClick={onStartFromScratch}
            aria-label="Start with blank canvas - Design exactly what you imagine"
            className="group relative flex flex-col bg-gradient-to-br from-accent/10 to-accent/5
              hover:from-accent hover:to-accent/90 rounded-[1.2rem] sm:rounded-[2rem] p-4 sm:p-6
              transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl active:scale-95
              border-2 border-accent/30 hover:border-accent text-left h-full"
            style={{ animationDelay: `${floorplanTemplates.length * 75}ms` }}
          >
            {/* Unlimited badge - appeals to creative freedom */}
            <div className="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 bg-accent text-white px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow-md">
              Unlimited
            </div>

            {/* Icon Badge */}
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/20 text-accent rounded-xl flex items-center justify-center mb-3 sm:mb-4
              group-hover:bg-white/20 group-hover:text-white transition-all duration-300">
              <Pencil size={16} className="sm:size-20" />
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="font-display text-lg sm:text-2xl font-bold text-accent mb-1.5 sm:mb-2 group-hover:text-white transition-colors">
                Blank Canvas
              </h3>
              <div className="h-px w-6 sm:w-8 bg-accent/50 mb-2 sm:mb-3 group-hover:w-full group-hover:bg-white/50 transition-all duration-300" />
              <p className="text-accent/80 text-xs sm:text-sm leading-relaxed group-hover:text-white/90 transition-colors">
                Design exactly what you imagine
              </p>
            </div>

            {/* Touch feedback */}
            <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-white/30 flex items-center justify-center bg-white/10">
                <ArrowRight size={12} className="sm:size-14 text-white" />
              </div>
            </div>
          </button>
        </div>

        {/* Helper Text - loss aversion / reassurance */}
        <div className="text-center px-4">
          <p className="text-[10px] sm:text-xs text-text-muted/60 uppercase tracking-wider font-bold">
            Change your mind anytime • No commitment required
          </p>
        </div>
      </div>
    </div>
  );
}
