import { useState, lazy, Suspense, useEffect } from "react";
import { useGameStateStore } from "./stores/gameStateStore";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { useAutoSave } from "./hooks/useAutoSave";
import { loadAutoSave } from "./utils/persistence";
import { SceneLoader } from "./components/canvas/SceneLoader";

const Scene = lazy(() => import("./components/canvas/Scene").then(m => ({ default: m.Scene })));
import { Menu } from "./components/ui/Menu";
import { Toolbar } from "./components/ui/Toolbar";
import { ControlsHint } from "./components/ui/ControlsHint";
import { Header } from "./components/ui/Header";
import { PauseOverlay } from "./components/ui/PauseOverlay";
import { BottomBar } from "./components/ui/BottomBar";
import { QuestionCreator } from "./components/ui/QuestionCreator";
import { MathChallenge } from "./components/ui/MathChallenge";
import { TutorialOverlay } from "./components/ui/TutorialOverlay";
import { OnboardingOverlay } from "./components/ui/OnboardingOverlay";
import { BudgetCard } from "./components/ui/BudgetCard";
import { SaveLoadPanel } from "./components/ui/SaveLoadPanel";
import { MobileToolbar } from "./components/ui/MobileToolbar";
import { Agentation } from "agentation";

function App() {
  const { gameState, selectedHouseType } = useGameStateStore();
  const [isQuestionCreatorOpen, setIsQuestionCreatorOpen] = useState(false);
  const [isMathChallengeOpen, setIsMathChallengeOpen] = useState(false);
  const [isSaveLoadOpen, setIsSaveLoadOpen] = useState(false);
  const [lastSaveStatus, setLastSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  const handleQuestionCreated = () => {
    // Automatically open the math challenge when a question is created
    setIsMathChallengeOpen(true);
  };

  // Enable keyboard shortcuts
  useKeyboardShortcuts();

  // Enable auto-save when in playing state
  const { restoreAutoSave } = useAutoSave({
    enabled: gameState === 'playing',
    onSave: (success) => {
      if (success) {
        setLastSaveStatus('saved');
        setTimeout(() => setLastSaveStatus('idle'), 2000);
      }
    },
  });

  // Restore auto-save on mount (but not when starting fresh from menu)
  useEffect(() => {
    if (gameState === 'playing') {
      const saved = loadAutoSave();
      // Only restore if we have a saved design that matches current house type
      // This prevents overwriting a fresh template selection with stale data
      if (saved && saved.gameState.selectedHouseType === selectedHouseType) {
        const restored = restoreAutoSave();
        if (restored) {
          console.log('Restored auto-saved design');
        }
      }
    }
  }, [gameState, restoreAutoSave, selectedHouseType]);

  if (gameState === "menu") {
    return <Menu />;
  }

  return (
    <div className="w-full h-full relative bg-background">
      {/* 3D Canvas - Lazy loaded for code splitting */}
      <Suspense fallback={<SceneLoader />}>
        <Scene />
      </Suspense>

      {/* UI Overlays */}
      <Header />
      <BudgetCard />

      {/* Desktop toolbar - hidden on mobile */}
      <nav className="hidden lg:block" aria-label="Design tools">
        <Toolbar />
      </nav>

      {/* Mobile toolbar - shown only on mobile */}
      <div className="lg:hidden">
        <MobileToolbar />
      </div>

      <ControlsHint />
      <BottomBar
        onOpenQuestionCreator={() => setIsQuestionCreatorOpen(true)}
        onOpenMathChallenge={() => setIsMathChallengeOpen(true)}
        onOpenSaveLoad={() => setIsSaveLoadOpen(true)}
      />

      {/* Modals */}
      <PauseOverlay />
      <SaveLoadPanel
        isOpen={isSaveLoadOpen}
        onClose={() => setIsSaveLoadOpen(false)}
        lastSaveStatus={lastSaveStatus}
      />
      <QuestionCreator
        isOpen={isQuestionCreatorOpen}
        onClose={() => setIsQuestionCreatorOpen(false)}
        onChallengeReady={handleQuestionCreated}
      />
      <MathChallenge
        isOpen={isMathChallengeOpen}
        onClose={() => setIsMathChallengeOpen(false)}
      />
      <TutorialOverlay />
      <OnboardingOverlay />
      <Agentation />
    </div>
  );
}

export default App;
