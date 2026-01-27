import { useState, lazy, Suspense } from "react";
import { useGameStateStore } from "./stores/gameStateStore";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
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
import { Agentation } from "agentation";

function App() {
  const { gameState } = useGameStateStore();
  const [isQuestionCreatorOpen, setIsQuestionCreatorOpen] = useState(false);
  const [isMathChallengeOpen, setIsMathChallengeOpen] = useState(false);

  // Enable keyboard shortcuts
  useKeyboardShortcuts();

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
      <Toolbar />
      <ControlsHint />
      <BottomBar
        onOpenQuestionCreator={() => setIsQuestionCreatorOpen(true)}
        onOpenMathChallenge={() => setIsMathChallengeOpen(true)}
      />

      {/* Modals */}
      <PauseOverlay />
      <QuestionCreator
        isOpen={isQuestionCreatorOpen}
        onClose={() => setIsQuestionCreatorOpen(false)}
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
