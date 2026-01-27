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
  PencilRuler,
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
        relative group w-12 sm:w-14 h-12 sm:h-14 flex flex-col items-center justify-center
        transition-all duration-300 ease-out cursor-pointer
        border-b-2
        ${
          isActive
            ? "bg-[#2D5A3D]/10 text-[#2D5A3D] border-[#2D5A3D]"
            : "bg-transparent text-primary/50 hover:bg-[#F8F6F1] hover:text-primary border-transparent"
        }
        ${isHighlighted && !isActive ? "animate-pulse border-[#C67B4E]" : ""}
      `}
      aria-label={label}
      aria-pressed={isActive}
    >
      <div className={`transition-transform duration-300 ${isActive ? "-translate-y-0.5" : "group-hover:-translate-y-0.5"}`}>
        {icon}
      </div>

      <span className={`
        text-[9px] sm:text-[10px] mt-0.5 font-display tracking-wider transition-all duration-300
        ${isActive ? "font-bold opacity-100" : "font-medium opacity-50 group-hover:opacity-80"}
      `}>
        {label}
      </span>

      {/* Drafting tool accent line */}
      {isActive && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#2D5A3D]/30" />
      )}

      {showIndicator}
    </button>
  );
}

export function Toolbar() {
  const { currentTool, setTool, roomColorIndex } = useToolStore();
  const { undo, redo, canUndo, canRedo } = useHistoryStore();
  const { pauseGame, onboardingStep } = useGameStateStore();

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
      icon: <MousePointer2 size={18} className="sm:size-20 stroke-[1.5]" />,
      label: "Select",
    },
    {
      tool: "wall",
      icon: <Square size={18} className="sm:size-20 stroke-[1.5]" />,
      label: "Wall",
    },
    {
      tool: "erase",
      icon: <Eraser size={18} className="sm:size-20 stroke-[1.5]" />,
      label: "Erase",
    },
    {
      tool: "fill",
      icon: <PaintBucket size={18} className="sm:size-20 stroke-[1.5]" />,
      label: "Fill",
      indicator: (
        <div
          className="absolute bottom-2 right-2 w-2 h-2 rounded border-2 border-white/60 shadow-sm"
          style={{ backgroundColor: colors.rooms[roomColorIndex] }}
        />
      ),
    },
    {
      tool: "door",
      icon: <DoorOpen size={18} className="sm:size-20 stroke-[1.5]" />,
      label: "Door",
    },
    {
      tool: "window",
      icon: <LayoutGrid size={18} className="sm:size-20 stroke-[1.5]" />,
      label: "Wind",
    },
    {
      tool: "furniture",
      icon: <Armchair size={18} className="sm:size-20 stroke-[1.5]" />,
      label: "Item",
      indicator: showFurniturePanel ? (
        <div className="absolute right-1.5 top-1.5 w-1.5 h-1.5 bg-[#C67B4E] rounded-full animate-pulse" />
      ) : null,
    },
    {
      tool: "label",
      icon: <Type size={18} className="sm:size-20 stroke-[1.5]" />,
      label: "Text",
    },
  ];

  return (
    <>
      <div className="absolute right-4 sm:right-5 lg:right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-10 select-none">
        {/* Drafting tools panel */}
        <div className="bg-[#F8F6F1]/95 backdrop-blur-sm border-2 border-[#E8E4DA] rounded-sm overflow-hidden shadow-xl">
          {/* Tool tray header */}
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#E8E4DA]/40 bg-[#F0ECE6]/50">
            <span className="text-[8px] font-mono font-bold text-primary/40 uppercase tracking-widest">Tools</span>
            <PencilRuler size={10} className="text-primary/20" strokeWidth={2} />
          </div>

          {/* Tools grid */}
          <div className="p-2 sm:p-2.5 grid grid-cols-1 gap-0.5 sm:gap-1">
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
        </div>

        {/* Action tools - Helper panel */}
        <div className="bg-[#F8F6F1]/95 backdrop-blur-sm border-2 border-[#E8E4DA] rounded-sm overflow-hidden shadow-xl">
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#E8E4DA]/40 bg-[#F0ECE6]/50">
            <span className="text-[8px] font-mono font-bold text-primary/40 uppercase tracking-widest">Actions</span>
          </div>

          <div className="p-1.5 sm:p-2 flex flex-col gap-0.5 sm:gap-1">
            <button
              onClick={undo}
              disabled={!canUndo()}
              className={`
                w-full h-9 sm:h-10 flex items-center justify-center gap-2 px-3
                transition-all duration-200 rounded-sm border
                ${canUndo()
                  ? "text-primary/70 hover:bg-[#2D5A3D]/10 hover:text-primary border-transparent hover:border-[#2D5A3D]/20"
                  : "text-primary/20 cursor-not-allowed border-transparent"
                }
              `}
              aria-label="Undo"
            >
              <Undo2 size={16} className="sm:size-18" strokeWidth={2} />
              <span className="text-[9px] font-medium hidden sm:inline">Undo</span>
            </button>

            <button
              onClick={redo}
              disabled={!canRedo()}
              className={`
                w-full h-9 sm:h-10 flex items-center justify-center gap-2 px-3
                transition-all duration-200 rounded-sm border
                ${canRedo()
                  ? "text-primary/70 hover:bg-[#2D5A3D]/10 hover:text-primary border-transparent hover:border-[#2D5A3D]/20"
                  : "text-primary/20 cursor-not-allowed border-transparent"
                }
              `}
              aria-label="Redo"
            >
              <Redo2 size={16} className="sm:size-18" strokeWidth={2} />
              <span className="text-[9px] font-medium hidden sm:inline">Redo</span>
            </button>

            <div className="h-px bg-[#E8E4DA]/30 my-0.5" />

            <button
              className="w-full h-9 sm:h-10 flex items-center justify-center gap-2 px-3 text-primary/70 hover:bg-[#2D5A3D]/10 hover:text-primary transition-all duration-200 rounded-sm border border-transparent hover:border-[#2D5A3D]/20"
              aria-label="Save design"
            >
              <Save size={16} className="sm:size-18" strokeWidth={2} />
              <span className="text-[9px] font-medium hidden sm:inline">Save</span>
            </button>

            <button
              onClick={pauseGame}
              className="w-full h-9 sm:h-10 flex items-center justify-center gap-2 px-3 text-primary/70 hover:bg-[#2D5A3D]/10 hover:text-primary transition-all duration-200 rounded-sm border border-transparent hover:border-[#2D5A3D]/20"
              aria-label="Pause"
            >
              <Pause size={16} className="sm:size-18" strokeWidth={2} />
              <span className="text-[9px] font-medium hidden sm:inline">Pause</span>
            </button>
          </div>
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
