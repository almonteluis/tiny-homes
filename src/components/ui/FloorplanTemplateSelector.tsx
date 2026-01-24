import { LayoutTemplate, Pencil } from "lucide-react";
import { floorplanTemplates } from "../../constants/floorplanTemplates";

interface FloorplanTemplateSelectorProps {
  onSelectTemplate: (templateId: string) => void;
  onStartFromScratch: () => void;
}

export function FloorplanTemplateSelector({
  onSelectTemplate,
  onStartFromScratch,
}: FloorplanTemplateSelectorProps) {
  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fade-in">
      <div className="max-w-5xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary text-background rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <LayoutTemplate size={32} />
          </div>
          <h2 className="font-display text-5xl font-bold text-primary mb-4">
            Choose Your Layout
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Start with a pre-designed floorplan or create your own from scratch
          </p>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Template Options */}
          {floorplanTemplates.map((template, index) => (
            <button
              key={template.id}
              onClick={() => onSelectTemplate(template.id)}
              className="group relative flex flex-col bg-surface hover:bg-white rounded-[2rem] p-6
                transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl
                border border-transparent hover:border-accent/20 text-left h-full"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon Badge */}
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4
                group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <LayoutTemplate size={20} />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-display text-2xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {template.name}
                </h3>
                <div className="h-px w-8 bg-accent/30 mb-3 group-hover:w-full transition-all duration-500" />
                <p className="text-text-muted text-sm leading-relaxed">
                  {template.description}
                </p>
              </div>

              {/* Arrow indicator */}
              <div className="absolute top-6 right-6 w-8 h-8 rounded-full border border-primary/10 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-accent text-sm">→</span>
              </div>
            </button>
          ))}

          {/* Start from Scratch Option */}
          <button
            onClick={onStartFromScratch}
            className="group relative flex flex-col bg-gradient-to-br from-accent/10 to-accent/5
              hover:from-accent hover:to-accent/90 rounded-[2rem] p-6
              transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl
              border-2 border-accent/30 hover:border-accent text-left h-full"
            style={{ animationDelay: `${floorplanTemplates.length * 100}ms` }}
          >
            {/* Icon Badge */}
            <div className="w-12 h-12 bg-accent/20 text-accent rounded-xl flex items-center justify-center mb-4
              group-hover:bg-white/20 group-hover:text-white transition-all duration-300">
              <Pencil size={20} />
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="font-display text-2xl font-bold text-accent mb-2 group-hover:text-white transition-colors">
                Start Fresh
              </h3>
              <div className="h-px w-8 bg-accent/50 mb-3 group-hover:w-full group-hover:bg-white/50 transition-all duration-500" />
              <p className="text-accent/80 text-sm leading-relaxed group-hover:text-white/90 transition-colors">
                Design your own floorplan from an empty canvas
              </p>
            </div>

            {/* Arrow indicator */}
            <div className="absolute top-6 right-6 w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center
              opacity-0 group-hover:opacity-100 group-hover:border-white/50 transition-all duration-300">
              <span className="text-accent group-hover:text-white text-sm">→</span>
            </div>
          </button>
        </div>

        {/* Helper Text */}
        <div className="text-center">
          <p className="text-xs text-text-muted/60 uppercase tracking-wider font-bold">
            All templates can be customized after selection
          </p>
        </div>
      </div>
    </div>
  );
}
