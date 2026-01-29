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
import { useJuice } from "../../hooks/useJuice";

interface ToolbarProps {
  onQuickSave?: () => void;
  lastSaveStatus?: "idle" | "saving" | "saved";
}

interface ToolButtonProps {
  tool: Tool;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  isHighlighted?: boolean;
  onClick: () => void;
  showIndicator?: React.ReactNode;
  onHover: () => void;
}

function ToolButton({
  icon,
  label,
  isActive,
  isHighlighted,
  onClick,
  showIndicator,
  onHover,
}: ToolButtonProps) {
  return (
    <button
      onClick={onClick}
      onMouseEnter={onHover}
      className={`
        relative group w-10 sm:w-11 h-9 sm:h-10 flex items-center justify-center
        transition-all duration-200 ease-out cursor-pointer
        border-b border-transparent
        ${
          isActive
            ? "bg-[#2D5A3D]/15 text-[#2D5A3D] border-[#2D5A3D]/40"
            : "bg-transparent text-primary/50 hover:bg-[#F8F6F1] hover:text-primary"
        }
        ${isHighlighted && !isActive ? "animate-pulse border-[#C67B4E]/40" : ""}
      `}
      aria-label={label}
      aria-pressed={isActive}
    >
      {/* Icon - smaller and more refined */}
      <div className="transition-transform duration-200 group-hover:scale-105">
        {icon}
      </div>

      {/* Label - hide on smaller screens, show on hover */}
      <span
        className={`
        hidden sm:inline-block ml-2 text-[8px] sm:text-[9px] font-display tracking-wide
        transition-all duration-200
        ${isActive ? "font-bold opacity-100" : "font-medium opacity-50 group-hover:opacity-80"}
      `}
      >
        {label}
      </span>

      {/* Drafting tool accent dot */}
      {isActive && (
        <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-[#2D5A3D]/50" />
      )}

      {showIndicator}
    </button>
  );
}

export function Toolbar({
  onQuickSave,
  lastSaveStatus = "idle",
}: ToolbarProps) {
  const { currentTool, setTool, roomColorIndex } = useToolStore();
  const { undo, redo, canUndo, canRedo } = useHistoryStore();
  const { pauseGame, onboardingStep } = useGameStateStore();
  const { trigger } = useJuice();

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
      icon: <MousePointer2 size={11} strokeWidth={2} />,
      label: "Select",
    },
    {
      tool: "wall",
      icon: <Square size={11} strokeWidth={2} />,
      label: "Wall",
    },
    {
      tool: "erase",
      icon: <Eraser size={11} strokeWidth={2} />,
      label: "Erase",
    },
    {
      tool: "fill",
      icon: <PaintBucket size={11} strokeWidth={2} />,
      label: "Fill",
      indicator: (
        <div
          className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded border border-white/80"
          style={{ backgroundColor: colors.rooms[roomColorIndex] }}
        />
      ),
    },
    {
      tool: "door",
      icon: <DoorOpen size={11} strokeWidth={2} />,
      label: "Door",
    },
    {
      tool: "window",
      icon: <LayoutGrid size={11} strokeWidth={2} />,
      label: "Wind",
    },
    {
      tool: "furniture",
      icon: <Armchair size={11} strokeWidth={2} />,
      label: "Item",
      indicator: showFurniturePanel ? (
        <div className="absolute right-1 top-1 w-1 h-1 bg-[#C67B4E] rounded-full animate-pulse" />
      ) : null,
    },
    {
      tool: "label",
      icon: <Type size={11} strokeWidth={2} />,
      label: "Text",
    },
  ];

  return (
    <>
      <div className="absolute right-3 sm:right-4 lg:right-5 top-1/2 -translate-y-1/2 flex flex-col gap-2 sm:gap-2.5 z-10 select-none">
        {/* Drafting tools panel */}
        <div className="bg-[#F8F6F1]/95 backdrop-blur-sm border border-[#E8E4DA] rounded-sm overflow-hidden shadow-lg">
          {/* Tool tray header */}
          <div className="flex items-center justify-between px-2.5 py-1 border-b border-[#E8E4DA]/30 bg-[#F0ECE6]/50">
            <span className="text-[7px] font-mono font-bold text-primary/40 uppercase tracking-widest">
              Tools
            </span>
            <PencilRuler size={8} className="text-primary/20" strokeWidth={2} />
          </div>

          {/* Tools - compact */}
          <div className="p-1.5 space-y-0.5">
            {tools.map(({ tool, icon, label, indicator }) => (
              <ToolButton
                key={tool}
                tool={tool}
                icon={icon}
                label={label}
                isActive={currentTool === tool}
                isHighlighted={highlightedTool === tool}
                onClick={() => handleToolClick(tool)}
                onHover={() => trigger("hover")}
                showIndicator={indicator}
              />
            ))}
          </div>
        </div>

        {/* Action tools - Helper panel */}
        <div className="bg-[#F8F6F1]/95 backdrop-blur-sm border border-[#E8E4DA] rounded-sm overflow-hidden shadow-lg">
          <div className="flex items-center justify-between px-2.5 py-1 border-b border-[#E8E4DA]/30 bg-[#F0ECE6]/50">
            <span className="text-[7px] font-mono font-bold text-primary/40 uppercase tracking-widest">
              Actions
            </span>
          </div>

          <div className="p-1.5 flex flex-col gap-1">
            <div className="flex gap-1">
              <button
                onClick={undo}
                disabled={!canUndo()}
                className={`
                  flex-1 h-7 sm:h-8 flex items-center justify-center
                  transition-all duration-150 rounded-sm border
                  ${
                    canUndo()
                      ? "text-primary/70 hover:bg-[#2D5A3D]/10 hover:text-primary border-[#E8E4DA]/40 hover:border-[#2D5A3D]/30"
                      : "text-primary/20 cursor-not-allowed border-[#E8E4DA]/20"
                  }
                `}
                aria-label="Undo"
              >
                <Undo2 size={12} strokeWidth={2} />
              </button>

              <button
                onClick={redo}
                disabled={!canRedo()}
                className={`
                  flex-1 h-7 sm:h-8 flex items-center justify-center
                  transition-all duration-150 rounded-sm border
                  ${
                    canRedo()
                      ? "text-primary/70 hover:bg-[#2D5A3D]/10 hover:text-primary border-[#E8E4DA]/40 hover:border-[#2D5A3D]/30"
                      : "text-primary/20 cursor-not-allowed border-[#E8E4DA]/20"
                  }
                `}
                aria-label="Redo"
              >
                <Redo2 size={12} strokeWidth={2} />
              </button>
            </div>

            <div className="flex gap-1">
              <button
                onClick={onQuickSave}
                className={`
                  flex-1 h-7 sm:h-8 flex items-center justify-center transition-all duration-150 rounded-sm border
                  ${
                    lastSaveStatus === "saved"
                      ? "text-[#2D5A3D] bg-[#2D5A3D]/10 border-[#2D5A3D]/30"
                      : "text-primary/70 hover:bg-[#2D5A3D]/10 hover:text-primary border-[#E8E4DA]/40 hover:border-[#2D5A3D]/30"
                  }
                `}
                aria-label="Save design"
                title="Quick save (Ctrl+S)"
              >
                {lastSaveStatus === "saved" ? (
                  <span className="text-[8px] font-bold">✓</span>
                ) : (
                  <Save size={12} strokeWidth={2} />
                )}
              </button>

              <button
                onClick={pauseGame}
                className="flex-1 h-7 sm:h-8 flex items-center justify-center text-primary/70 hover:bg-[#2D5A3D]/10 hover:text-primary transition-all duration-150 rounded-sm border border-[#E8E4DA]/40 hover:border-[#2D5A3D]/30"
                aria-label="Pause"
              >
                <Pause size={12} strokeWidth={2} />
              </button>
            </div>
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
