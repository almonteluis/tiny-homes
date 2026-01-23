import { useState } from "react";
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
} from "lucide-react";
import { useToolStore } from "../../stores/toolStore";
import { useHistoryStore } from "../../stores/historyStore";
import { useGameStateStore } from "../../stores/gameStateStore";
import { FurniturePanel } from "./FurniturePanel";
import { ColorPanel } from "./ColorPanel";
import type { Tool } from "../../types";
import { colors } from "../../constants/colors";
import type { OnboardingStep } from "../../stores/gameStateStore";

interface ToolButtonProps {
  tool: Tool;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  isHighlighted?: boolean;
  onClick: () => void;
  showIndicator?: React.ReactNode;
}

function ToolButton({
  icon,
  label,
  isActive,
  isHighlighted,
  onClick,
  showIndicator,
}: ToolButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative group w-14 h-14 flex flex-col items-center justify-center
        transition-all duration-300 ease-out cursor-pointer
        ${
          isActive
            ? "bg-accent/10 text-accent ring-1 ring-accent/20 z-10"
            : "bg-transparent text-primary/60 hover:bg-primary/5 hover:text-primary"
        }
        ${isHighlighted && !isActive ? "animate-pulse ring-2 ring-accent/50 z-20" : ""}
      `}
      aria-label={label}
      aria-pressed={isActive}
    >
      <div
        className={`transition-transform duration-300 ${isActive ? "-translate-y-1" : "group-hover:-translate-y-0.5"}`}
      >
        {icon}
      </div>

      <span
        className={`
        text-[10px] mt-0.5 font-display tracking-wider scale-90 transition-all duration-300
        ${isActive ? "font-bold opacity-100" : "font-medium opacity-60 group-hover:opacity-90"}
      `}
      >
        {label}
      </span>

      {/* Active Indicator dot instead of technical corners */}
      {isActive && (
        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent animate-in fade-in zoom-in duration-300" />
      )}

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
      case "draw-walls":
        return "wall";
      case "select-fill":
        return "fill";
      default:
        return null;
    }
  };

  const highlightedTool = getHighlightedTool(onboardingStep);

  const [showFurniturePanel, setShowFurniturePanel] = useState(false);
  const [showColorPanel, setShowColorPanel] = useState(false);

  const handleToolClick = (tool: Tool) => {
    // Toggle panels for furniture and fill tools
    if (tool === "furniture") {
      setShowFurniturePanel(!showFurniturePanel);
      setShowColorPanel(false);
    } else if (tool === "fill") {
      setShowColorPanel(!showColorPanel);
      setShowFurniturePanel(false);
    } else {
      setShowFurniturePanel(false);
      setShowColorPanel(false);
    }
    setTool(tool);
  };

  const tools: {
    tool: Tool;
    icon: React.ReactNode;
    label: string;
    indicator?: React.ReactNode;
  }[] = [
    {
      tool: "select",
      icon: <MousePointer2 size={20} className="stroke-[1.5]" />,
      label: "Select",
    },
    {
      tool: "wall",
      icon: <Square size={20} className="stroke-[1.5]" />,
      label: "Wall",
    },
    {
      tool: "erase",
      icon: <Eraser size={20} className="stroke-[1.5]" />,
      label: "Erase",
    },
    {
      tool: "fill",
      icon: <PaintBucket size={20} className="stroke-[1.5]" />,
      label: "Fill",
      indicator: (
        <div
          className="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full border border-white/40 shadow-sm ring-1 ring-black/5"
          style={{ backgroundColor: colors.rooms[roomColorIndex] }}
        />
      ),
    },
    {
      tool: "door",
      icon: <DoorOpen size={20} className="stroke-[1.5]" />,
      label: "Door",
    },
    {
      tool: "window",
      icon: <LayoutGrid size={20} className="stroke-[1.5]" />,
      label: "Wind",
    },
    {
      tool: "furniture",
      icon: <Armchair size={20} className="stroke-[1.5]" />,
      label: "Item",
      indicator: showFurniturePanel ? (
        <div className="absolute right-2 top-2 w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
      ) : null,
    },
    {
      tool: "label",
      icon: <Type size={20} className="stroke-[1.5]" />,
      label: "Text",
    },
  ];

  return (
    <>
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-10 select-none">
        {/* Main tools panel */}
        <div className="bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-primary/5 flex flex-col divide-y divide-primary/5">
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

        {/* Action buttons - Helper tools */}
        <div className="bg-surface/95 backdrop-blur-md border border-white/50 rounded-[1.5rem] overflow-hidden shadow-xl ring-1 ring-primary/5 flex flex-col divide-y divide-primary/5 p-1">
          <button
            onClick={undo}
            disabled={!canUndo()}
            className={`
              w-12 h-10 flex items-center justify-center transition-colors rounded-xl
              ${canUndo() ? "text-primary/70 hover:bg-primary/5 hover:text-primary" : "text-primary/20 cursor-not-allowed"}
            `}
            aria-label="Undo"
          >
            <Undo2 size={18} className="stroke-[1.5]" />
          </button>

          <button
            onClick={redo}
            disabled={!canRedo()}
            className={`
              w-12 h-10 flex items-center justify-center transition-colors rounded-xl
              ${canRedo() ? "text-primary/70 hover:bg-primary/5 hover:text-primary" : "text-primary/20 cursor-not-allowed"}
            `}
            aria-label="Redo"
          >
            <Redo2 size={18} className="stroke-[1.5]" />
          </button>

          <button
            className="w-12 h-10 text-primary/70 hover:bg-primary/5 hover:text-primary transition-colors flex items-center justify-center rounded-xl"
            aria-label="Save design"
          >
            <Save size={18} className="stroke-[1.5]" />
          </button>

          <button
            onClick={pauseGame}
            className="w-12 h-10 text-primary/70 hover:bg-primary/5 hover:text-primary transition-colors flex items-center justify-center rounded-xl"
            aria-label="Pause"
          >
            <Pause size={18} className="stroke-[1.5]" />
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
