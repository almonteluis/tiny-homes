import { useState } from 'react';
import { ChevronRight, ChevronLeft, X, Square, Eraser, PaintBucket, Armchair, Move, ZoomIn } from 'lucide-react';
import { useGameStateStore } from '../../stores/gameStateStore';
import { useDesignStore } from '../../stores/designStore';

const tutorialSteps = [
  {
    title: 'Welcome to Tiny House Design!',
    description: 'Design your own tiny house floor plan and learn about area and perimeter along the way.',
    icon: null,
    image: null,
  },
  {
    title: 'Draw Walls',
    description: 'Select the Wall tool and click or drag on the grid to draw walls. Walls are the foundation of your rooms.',
    icon: <Square size={48} className="text-primary" />,
  },
  {
    title: 'Erase Mistakes',
    description: 'Made a mistake? Use the Eraser tool to remove walls or other elements from your design.',
    icon: <Eraser size={48} className="text-primary" />,
  },
  {
    title: 'Fill Rooms',
    description: 'Use the Fill tool to color enclosed areas. Each room will automatically calculate its area and perimeter!',
    icon: <PaintBucket size={48} className="text-primary" />,
  },
  {
    title: 'Add Furniture',
    description: 'Select the Items tool to open the furniture library. Click on furniture to add it to your design.',
    icon: <Armchair size={48} className="text-primary" />,
  },
  {
    title: 'Navigate Your Design',
    description: 'Use two fingers to rotate the view, pinch to zoom, and scroll to move around your design.',
    icon: (
      <div className="flex gap-4">
        <Move size={32} className="text-primary" />
        <ZoomIn size={32} className="text-primary" />
      </div>
    ),
  },
  {
    title: 'You\'re Ready!',
    description: 'Start designing your tiny house. When you create rooms, you can generate math questions about area and perimeter.',
    icon: null,
  },
];

export function TutorialOverlay() {
  const { showTutorial, setShowTutorial, startOnboarding, hasCompletedOnboarding } = useGameStateStore();
  const { rooms } = useDesignStore();
  const [currentStep, setCurrentStep] = useState(0);

  // Don't show tutorial if there are already rooms or if onboarding was completed
  if (!showTutorial || rooms.length > 0 || hasCompletedOnboarding) return null;

  const step = tutorialSteps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === tutorialSteps.length - 1;

  const handleNext = () => {
    if (isLast) {
      setShowTutorial(false);
      setCurrentStep(0);
      // Start interactive onboarding after tutorial
      startOnboarding();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirst) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    setShowTutorial(false);
    setCurrentStep(0);
    // Start interactive onboarding even when skipping tutorial
    startOnboarding();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full animate-fade-in overflow-hidden">
        {/* Close button */}
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <X size={20} className="text-gray-400" />
        </button>

        {/* Content */}
        <div className="p-8 text-center">
          {/* Icon */}
          {step.icon && (
            <div className="mb-6 flex justify-center">
              <div className="w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center">
                {step.icon}
              </div>
            </div>
          )}

          {/* Step indicator */}
          <div className="flex justify-center gap-1.5 mb-6">
            {tutorialSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentStep ? 'bg-primary' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          {/* Text */}
          <h2 className="text-2xl font-bold text-text-primary mb-3">
            {step.title}
          </h2>
          <p className="text-gray-600 leading-relaxed">
            {step.description}
          </p>
        </div>

        {/* Navigation */}
        <div className="px-8 py-4 bg-gray-50 flex items-center justify-between">
          <button
            onClick={handleSkip}
            className="text-gray-500 hover:text-gray-700 font-medium cursor-pointer"
          >
            Skip Tutorial
          </button>

          <div className="flex gap-3">
            {!isFirst && (
              <button
                onClick={handlePrev}
                className="px-4 py-2 rounded-lg border-2 border-gray-200 font-medium text-gray-700
                  hover:bg-gray-100 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft size={18} />
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="px-6 py-2 rounded-lg bg-primary text-white font-medium
                hover:bg-primary/90 transition-colors flex items-center gap-1 cursor-pointer"
            >
              {isLast ? 'Get Started' : 'Next'}
              {!isLast && <ChevronRight size={18} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
