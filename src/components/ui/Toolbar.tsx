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
        relative group w-12 h-12 flex flex-col items-center justify-center
        transition-all duration-200 cursor-pointer overflow-hidden
        ${isActive
          ? 'bg-blue-500/20 text-blue-300 border-l-2 border-blue-400'
          : 'bg-transparent text-white/50 hover:bg-white/5 hover:text-white border-l-2 border-transparent'
        }
        ${isHighlighted && !isActive ? 'animate-pulse ring-1 ring-blue-400/50' : ''}
      `}
      aria-label={label}
      aria-pressed={isActive}
    >
      {/* Technical corner markers */}
      <div className={`absolute top-0 right-0 w-1 h-1 border-t border-r transition-colors duration-200 ${isActive ? 'border-blue-400/50' : 'border-white/10 group-hover:border-white/30'}`} />
      <div className={`absolute bottom-0 left-0 w-1 h-1 border-b border-l transition-colors duration-200 ${isActive ? 'border-blue-400/50' : 'border-white/10 group-hover:border-white/30'}`} />

      {icon}
      <span className="text-[9px] mt-0.5 font-mono uppercase tracking-wider scale-90">{label}</span>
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
    { tool: 'select', icon: <MousePointer2 size={18} />, label: 'SEL' },
    { tool: 'wall', icon: <Square size={18} />, label: 'WALL' },
    { tool: 'erase', icon: <Eraser size={18} />, label: 'DEL' },
    {
      tool: 'fill',
      icon: <PaintBucket size={18} />,
      label: 'FILL',
      indicator: (
        <div
          className="absolute bottom-1 right-1 w-2 h-2 rounded-full border border-white/20 shadow-sm"
          style={{ backgroundColor: colors.rooms[roomColorIndex] }}
        />
      ),
    },
    { tool: 'door', icon: <DoorOpen size={18} />, label: 'DOOR' },
    { tool: 'window', icon: <LayoutGrid size={18} />, label: 'WIND' },
    {
      tool: 'furniture',
      icon: <Armchair size={18} />,
      label: 'ITEM',
      indicator: showFurniturePanel ? (
        <div className="absolute right-1 top-2 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
      ) : null,
    },
    // { tool: 'label', icon: <Type size={18} />, label: 'TEXT' }, // Removed label tool as it's less relevant in prototype, or keep if needed
    { tool: 'label', icon: <Type size={18} />, label: 'TEXT' },
  ];

  return (
    <>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-10 select-none">

        {/* Main tools panel */}
        <div className="bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden shadow-2xl flex flex-col divide-y divide-white/5">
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
        <div className="bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden shadow-2xl flex flex-col divide-y divide-white/5">
          <button
            onClick={undo}
            disabled={!canUndo()}
            className={`
              w-12 h-10 flex items-center justify-center transition-colors
              ${canUndo() ? 'text-white/70 hover:bg-white/10 hover:text-white' : 'text-white/20 cursor-not-allowed'}
            `}
            aria-label="Undo"
          >
            <Undo2 size={18} />
          </button>

          <button
            onClick={redo}
            disabled={!canRedo()}
            className={`
              w-12 h-10 flex items-center justify-center transition-colors
              ${canRedo() ? 'text-white/70 hover:bg-white/10 hover:text-white' : 'text-white/20 cursor-not-allowed'}
            `}
            aria-label="Redo"
          >
            <Redo2 size={18} />
          </button>

          <button
            className="w-12 h-10 bg-green-900/40 text-green-400 hover:bg-green-900/60 transition-colors flex items-center justify-center border-t border-white/10"
            aria-label="Save design"
          >
            <Save size={18} />
          </button>

          <button
            onClick={pauseGame}
            className="w-12 h-10 text-white/70 hover:bg-white/10 hover:text-white transition-colors flex items-center justify-center"
            aria-label="Pause"
          >
            <Pause size={18} />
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
