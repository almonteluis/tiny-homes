import { Play, Home, Save, HelpCircle } from 'lucide-react';
import { useGameStateStore } from '../../stores/gameStateStore';

export function PauseOverlay() {
  const { gameState, resumeGame, returnToMenu, setShowTutorial } = useGameStateStore();

  if (gameState !== 'paused') return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-sm w-full mx-4 animate-fade-in">
        <h2 className="text-2xl font-bold text-text-primary text-center mb-6">
          Paused
        </h2>

        <div className="flex flex-col gap-3">
          <button
            onClick={resumeGame}
            className="flex items-center justify-center gap-3 w-full py-4 bg-primary text-white
              rounded-xl font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
          >
            <Play size={24} />
            Resume
          </button>

          <button
            className="flex items-center justify-center gap-3 w-full py-4 bg-success text-white
              rounded-xl font-semibold hover:bg-success/90 transition-colors cursor-pointer"
          >
            <Save size={24} />
            Save Design
          </button>

          <button
            onClick={() => {
              setShowTutorial(true);
              resumeGame();
            }}
            className="flex items-center justify-center gap-3 w-full py-4 bg-white text-text-primary
              border-2 border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <HelpCircle size={24} />
            Tutorial
          </button>

          <button
            onClick={returnToMenu}
            className="flex items-center justify-center gap-3 w-full py-4 bg-white text-danger
              border-2 border-danger rounded-xl font-semibold hover:bg-danger/10 transition-colors cursor-pointer"
          >
            <Home size={24} />
            Exit to Menu
          </button>
        </div>
      </div>
    </div>
  );
}
