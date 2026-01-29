import { useState, lazy, Suspense, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGameStateStore } from "./stores/gameStateStore";
import { Menu } from "./components/ui/Menu";
import { FloorplanTemplateSelector } from "./components/ui/FloorplanTemplateSelector";
import { SceneLoader } from "./components/canvas/SceneLoader";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { useAutoSave } from "./hooks/useAutoSave";
import { X } from "lucide-react";
import type { HouseType } from "./types";

const Scene = lazy(() =>
  import("./components/canvas/Scene").then((m) => ({ default: m.Scene })),
);
import { Toolbar } from "./components/ui/Toolbar";
import { ControlsHint } from "./components/ui/ControlsHint";
import { Header } from "./components/ui/Header";
import { PauseOverlay } from "./components/ui/PauseOverlay";
import { BottomBar } from "./components/ui/BottomBar";
import { QuestionCreator } from "./components/ui/QuestionCreator";
import { MathChallenge } from "./components/ui/MathChallenge";
import { OnboardingOverlay } from "./components/ui/OnboardingOverlay";
import { BudgetCard } from "./components/ui/BudgetCard";
import { SaveLoadPanel } from "./components/ui/SaveLoadPanel";
import { MobileToolbar } from "./components/ui/MobileToolbar";
import { Agentation } from "agentation";
import { DailyChallengeModal } from "./components/ui/DailyChallengeModal";
import { RoomTypeSelector } from "./components/ui/RoomTypeSelector";
import { useStreakStore } from "./stores/streakStore";
import { useDesignStore } from "./stores/designStore";
import { useXPActions } from "./hooks/useXPActions";
import { useStreak } from "./hooks/useStreak";
import { useChallengeVerification } from "./hooks/useChallengeVerification";
import { JuiceProvider } from "./components/providers/JuiceProvider";
// === SCAFFOLDED CHALLENGES IMPORTS ===
import { ScaffoldedChallengeModal } from "./components/ui/ScaffoldedChallengeModal";
import { ChallengeList } from "./components/ui/ChallengeList";
import { ObjectiveTracker } from "./components/ui/ObjectiveTracker";
import { useScaffoldingStore as _useScaffoldingStore } from "./stores/scaffoldingStore";

// Transition variants for consistent animations
const transitionVariants = {
  // Fade and slide up for entering screens
  fadeUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  // Scale and fade for blueprint reveal effect
  blueprintReveal: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.02 },
  },
  // Zoom effect for entering canvas
  zoomIn: {
    initial: { opacity: 0, scale: 1.1 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },
};

// Page transition config
const pageTransition = {
  duration: 0.4,
  ease: [0.4, 0, 0.2, 1] as const,
};

// Progress Step Component
function ProgressStep({
  step,
  current,
  label,
}: {
  step: number;
  current: number;
  label: string;
}) {
  const isActive = step === current;
  const isPast = step < current;

  return (
    <div className="flex items-center gap-2">
      <div
        className={`
        w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300
        ${
          isActive
            ? "bg-white border-white text-[#1e3a8a]"
            : isPast
              ? "bg-white/20 border-white/40 text-white/60"
              : "bg-transparent border-white/30 text-white/40"
        }
      `}
      >
        {isPast ? (
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <span className="text-xs font-bold">{step}</span>
        )}
      </div>
      <span
        className={`
        text-xs font-mono uppercase tracking-wider transition-colors duration-300
        ${isActive || isPast ? "text-white" : "text-white/40"}
      `}
      >
        {label}
      </span>
    </div>
  );
}

// Close Button for going back
function BackButton({
  onClick,
  label = "Go back",
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      onClick={onClick}
      aria-label={label}
      className="absolute top-4 left-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20
        border border-white/20 transition-all duration-300 group"
    >
      <X
        size={20}
        className="text-white group-hover:scale-110 transition-transform"
      />
    </motion.button>
  );
}

// Screen 1: House Type Selection
function HouseTypeScreen({ onNext }: { onNext: (type: string) => void }) {
  return (
    <motion.div
      key="house-selection"
      variants={transitionVariants.fadeUp}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="fixed inset-0"
    >
      <Menu onSelectHouse={onNext} />
    </motion.div>
  );
}

// Screen 2: Template Selection with Back button
function TemplateScreen({
  onBack,
  onNext,
  selectedHouseType,
}: {
  onBack: () => void;
  onNext: (templateId?: string) => void;
  selectedHouseType: HouseType | null;
}) {
  return (
    <motion.div
      key="template-selection"
      variants={transitionVariants.blueprintReveal}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="fixed inset-0 z-40"
    >
      <BackButton onClick={onBack} />
      <FloorplanTemplateSelector
        onSelectTemplate={onNext}
        selectedHouseType={selectedHouseType}
      />
    </motion.div>
  );
}
import { ActionFeedbackToast } from "./components/ui/ActionFeedbackToast";
import { AchievementToast } from "./components/ui/AchievementToast";
import { AchievementPanel } from "./components/ui/AchievementPanel";
import { useAchievementStore } from "./stores/achievementStore";
import { useChallengeToastStore } from "./stores/challengeToastStore";

// Canvas Screen
function CanvasScreen() {
  const [isQuestionCreatorOpen, setIsQuestionCreatorOpen] = useState(false);
  const [isMathChallengeOpen, setIsMathChallengeOpen] = useState(false);
  const [isAchievementPanelOpen, setIsAchievementPanelOpen] = useState(false);
  const [isSaveLoadOpen, setIsSaveLoadOpen] = useState(false);
  const [lastSaveStatus, setLastSaveStatus] = useState<
    "idle" | "saving" | "saved"
  >("idle");

  // === SCAFFOLDED CHALLENGES STATE ===
  const [isChallengeListOpen, setIsChallengeListOpen] = useState(false);
  // const activeChallenge = useScaffoldingStore((s) => s.getActiveChallenge());

  const { notification, clearNotification } = useAchievementStore();
  const { toast: challengeToast, clearToast: clearChallengeToast } =
    useChallengeToastStore();
  const { awardDailyChallenge } = useXPActions();

  const handleQuestionCreated = () => {
    setIsMathChallengeOpen(true);
  };

  const handleChallengeAccept = () => {
    const state = useStreakStore.getState();
    // If it's a login challenge, complete it immediately
    if (state.dailyChallenge?.type === "LOGIN") {
      awardDailyChallenge(
        state.dailyChallenge.reward.xp,
        state.dailyChallenge.reward.currency,
      );
    }
    // For other challenges, we currently just acknowledge receipt.
    // Future work: Add listeners for other types.
  };

  const { verifyAction } = useChallengeVerification();

  const handleSaveSuccess = () => {
    setLastSaveStatus("saved");
    setTimeout(() => setLastSaveStatus("idle"), 2000);

    // Verify challenge (toasts now handled in useChallengeVerification)
    // 1. Check Save Plan Challenge
    verifyAction("SAVE_PLAN");

    // 2. Check Brick Placement Challenge (Stateless check of current cell count)
    const state = useDesignStore.getState();
    const brickCount = state.cells.size; // Simple count of all placed items/cells

    verifyAction("BRICK_PLACEMENT", brickCount, true); // absolute count
  };

  const { performAutoSave } = useAutoSave({
    enabled: true,
    onSave: handleSaveSuccess,
  });

  useKeyboardShortcuts(performAutoSave);

  return (
    <motion.div
      key="canvas"
      variants={transitionVariants.zoomIn}
      initial="initial"
      animate="animate"
      className="w-full h-full relative bg-background"
    >
      <Suspense fallback={<SceneLoader />}>
        <Scene />
      </Suspense>

      <Header />
      <BudgetCard />

      <nav className="hidden lg:block" aria-label="Design tools">
        <Toolbar
          onQuickSave={performAutoSave}
          lastSaveStatus={lastSaveStatus}
        />
      </nav>

      <div className="lg:hidden">
        <MobileToolbar
          onQuickSave={performAutoSave}
          lastSaveStatus={lastSaveStatus}
        />
      </div>

      <ControlsHint />
      <BottomBar
        onOpenQuestionCreator={() => setIsQuestionCreatorOpen(true)}
        onOpenMathChallenge={() => setIsMathChallengeOpen(true)}
        onOpenSaveLoad={() => setIsSaveLoadOpen(true)}
        onOpenAchievements={() => setIsAchievementPanelOpen(true)}
        onOpenChallenges={() => setIsChallengeListOpen(true)}
        onQuickSave={performAutoSave}
        lastSaveStatus={lastSaveStatus}
      />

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

      {/* Notifications */}
      {notification && (
        <AchievementToast badge={notification} onClose={clearNotification} />
      )}
      {challengeToast && (
        <ActionFeedbackToast
          message={challengeToast.message}
          subMessage={challengeToast.subMessage}
          type={challengeToast.type}
          onClose={clearChallengeToast}
        />
      )}

      <OnboardingOverlay />
      <Agentation />

      <AchievementPanel
        isOpen={isAchievementPanelOpen}
        onClose={() => setIsAchievementPanelOpen(false)}
      />

      {/* Daily Challenge Modal - shown on design screen */}
      <DailyChallengeModal onAccept={handleChallengeAccept} />

      {/* Room Type Selector - appears when enclosed room is detected */}
      <RoomTypeSelector />

      {/* === SCAFFOLDED CHALLENGES COMPONENTS === */}

      {/* ObjectiveTracker - shows during active challenge */}
      <ObjectiveTracker />

      {/* Scaffolded Challenge Modal - shown when new challenge is available */}
      <ScaffoldedChallengeModal />

      {/* Challenge List - browse all challenges */}
      <AnimatePresence>
        {isChallengeListOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
              onClick={() => setIsChallengeListOpen(false)}
            />
            {/* Modal */}
            <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="pointer-events-auto w-full max-w-lg"
              >
                <ChallengeList
                  onClose={() => setIsChallengeListOpen(false)}
                  onSelectChallenge={(_challengeId) => {
                    setIsChallengeListOpen(false);
                    // Modal will auto-show via ScaffoldedChallengeModal
                  }}
                />
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function App() {
  const { gameState } = useGameStateStore();

  // Local state for tracking current selection step
  const [pendingHouseType, setPendingHouseType] = useState<HouseType | null>(
    null,
  );
  const [showTemplate, setShowTemplate] = useState(false);

  // Handle house type selection with smooth transition
  const handleSelectHouse = (type: string) => {
    setPendingHouseType(type as HouseType);
    setShowTemplate(true);
  };

  // Handle going back from template selection
  const handleBackToHouses = () => {
    setShowTemplate(false);
    setPendingHouseType(null);
  };

  // Handle template selection - transition to canvas
  const handleSelectTemplate = (_templateId?: string) => {
    // Template is applied by FloorplanTemplateSelector component
    // Just trigger the state change here
    if (!pendingHouseType) return;
  };

  return (
    <JuiceProvider>
      <StreakInitializer>
        <div className="w-full h-full relative overflow-hidden">
          {/* Animated Progress Indicator */}
          <AnimatePresence>
            {(gameState === "menu" || showTemplate) && (
              <motion.div
                key="progress"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="fixed top-0 left-0 right-0 z-50 flex justify-center py-3 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(30, 58, 138, 0.95) 0%, transparent 100%)",
                }}
              >
                <div className="flex items-center gap-6">
                  <ProgressStep
                    step={1}
                    current={showTemplate ? 2 : 1}
                    label="Structure"
                  />
                  <div className="w-12 h-px bg-white/20" />
                  <ProgressStep
                    step={2}
                    current={showTemplate ? 2 : 1}
                    label="Layout"
                  />
                  <div className="w-12 h-px bg-white/20" />
                  <ProgressStep
                    step={3}
                    current={gameState === "playing" ? 3 : 1}
                    label="Design"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated Screen Transitions */}
          <AnimatePresence mode="wait">
            {gameState === "menu" && !showTemplate && (
              <HouseTypeScreen onNext={handleSelectHouse} />
            )}

            {gameState === "menu" && showTemplate && (
              <TemplateScreen
                onBack={handleBackToHouses}
                onNext={handleSelectTemplate}
                selectedHouseType={pendingHouseType}
              />
            )}

            {gameState === "playing" && <CanvasScreen />}
          </AnimatePresence>
        </div>
      </StreakInitializer>
    </JuiceProvider>
  );
}

// Wrapper component to initialize streak within JuiceProvider
function StreakInitializer({ children }: { children: ReactNode }) {
  useStreak();
  return <>{children}</>;
}

export default App;
