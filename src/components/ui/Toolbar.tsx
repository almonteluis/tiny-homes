import { useState } from 'react';
import {
  MousePointer2,
  Square,
  Eraser,
  PaintBucket,
  DoorOpen,
  LayoutGrid,
  Armchair,
  Type,
  Undo2,
  Redo2,
  Save,
  Pause,
} from 'lucide-react';
import { useToolStore } from '../../stores/toolStore';
import { useHistoryStore } from '../../stores/historyStore';
import { useGameStateStore } from '../../stores/gameStateStore';
import { FurniturePanel } from './FurniturePanel';
import { ColorPanel } from './ColorPanel';
import type { Tool } from '../../types';
import { colors } from '../../constants/colors';
import type { OnboardingStep } from '../../stores/gameStateStore';

interface ToolButtonProps {
  tool: Tool;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  isHighlighted?: boolean;
  onClick: () => void;
  showIndicator?: React.ReactNode;
}

function ToolButton({ icon, label, isActive, isHighlighted, onClick, showIndicator }: ToolButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative touch-button w-12 h-12 rounded-xl flex flex-col items-center justify-center
        transition-all duration-150 cursor-pointer
        ${isActive
          ? 'bg-primary text-white shadow-lg scale-105'
          : 'bg-white text-text-primary hover:bg-gray-100 active:scale-95'
        }
        ${isHighlighted && !isActive ? 'ring-2 ring-primary ring-offset-2 animate-pulse-soft' : ''}
      `}
      aria-label={label}
      aria-pressed={isActive}
    >
      {icon}
      <span className="text-[10px] mt-0.5 font-medium">{label}</span>
      {showIndicator}
    </button>
  );
}

export function Toolbar() {
  const { currentTool, setTool, roomColorIndex } = useToolStore();
  const { undo, redo, canUndo, canRedo } = useHistoryStore();
  const { pauseGame, onboardingStep } = useGameStateStore();

  // Determine which tool to highlight based on onboarding step
  const getHighlightedTool = (step: OnboardingStep): Tool | null => {
    switch (step) {
      case 'draw-walls':
        return 'wall';
      case 'select-fill':
        return 'fill';
      default:
        return null;
    }
  };

  const highlightedTool = getHighlightedTool(onboardingStep);

  const [showFurniturePanel, setShowFurniturePanel] = useState(false);
  const [showColorPanel, setShowColorPanel] = useState(false);

  const handleToolClick = (tool: Tool) => {
    // Toggle panels for furniture and fill tools
    if (tool === 'furniture') {
      setShowFurniturePanel(!showFurniturePanel);
      setShowColorPanel(false);
    } else if (tool === 'fill') {
      setShowColorPanel(!showColorPanel);
      setShowFurniturePanel(false);
    } else {
      setShowFurniturePanel(false);
      setShowColorPanel(false);
    }
    setTool(tool);
  };

  const tools: { tool: Tool; icon: React.ReactNode; label: string; indicator?: React.ReactNode }[] = [
    { tool: 'select', icon: <MousePointer2 size={20} />, label: 'Select' },
    { tool: 'wall', icon: <Square size={20} />, label: 'Wall' },
    { tool: 'erase', icon: <Eraser size={20} />, label: 'Erase' },
    {
      tool: 'fill',
      icon: <PaintBucket size={20} />,
      label: 'Fill',
      indicator: (
        <div
          className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-white shadow"
          style={{ backgroundColor: colors.rooms[roomColorIndex] }}
        />
      ),
    },
    { tool: 'door', icon: <DoorOpen size={20} />, label: 'Door' },
    { tool: 'window', icon: <LayoutGrid size={20} />, label: 'Window' },
    {
      tool: 'furniture',
      icon: <Armchair size={20} />,
      label: 'Items',
      indicator: showFurniturePanel ? (
        <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full" />
      ) : null,
    },
    { tool: 'label', icon: <Type size={20} />, label: 'Label' },
  ];

  return (
    <>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
        {/* Main tools panel */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-lg flex flex-col gap-1.5">
          {tools.map(({ tool, icon, label, indicator }) => (
            <ToolButton
              key={tool}
              tool={tool}
              icon={icon}
              label={label}
              isActive={currentTool === tool}
              isHighlighted={highlightedTool === tool}
              onClick={() => handleToolClick(tool)}
              showIndicator={indicator}
            />
          ))}
        </div>

        {/* Action buttons */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2 shadow-lg flex flex-col gap-1.5">
          <button
            onClick={undo}
            disabled={!canUndo()}
            className={`
              touch-button w-12 h-12 rounded-xl flex items-center justify-center
              transition-all duration-150 cursor-pointer
              ${canUndo()
                ? 'bg-white text-text-primary hover:bg-gray-100 active:scale-95'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }
            `}
            aria-label="Undo"
          >
            <Undo2 size={20} />
          </button>

          <button
            onClick={redo}
            disabled={!canRedo()}
            className={`
              touch-button w-12 h-12 rounded-xl flex items-center justify-center
              transition-all duration-150 cursor-pointer
              ${canRedo()
                ? 'bg-white text-text-primary hover:bg-gray-100 active:scale-95'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }
            `}
            aria-label="Redo"
          >
            <Redo2 size={20} />
          </button>

          <button
            className="touch-button w-12 h-12 rounded-xl bg-success text-white flex items-center justify-center
              hover:bg-success/90 active:scale-95 transition-all duration-150 cursor-pointer"
            aria-label="Save design"
          >
            <Save size={20} />
          </button>

          <button
            onClick={pauseGame}
            className="touch-button w-12 h-12 rounded-xl bg-white text-text-primary flex items-center justify-center
              hover:bg-gray-100 active:scale-95 transition-all duration-150 cursor-pointer"
            aria-label="Pause"
          >
            <Pause size={20} />
          </button>
        </div>
      </div>

      {/* Pop-out panels */}
      <FurniturePanel
        isOpen={showFurniturePanel}
        onClose={() => setShowFurniturePanel(false)}
      />
      <ColorPanel
        isOpen={showColorPanel}
        onClose={() => setShowColorPanel(false)}
      />
    </>
  );
}
