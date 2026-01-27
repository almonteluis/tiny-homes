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
  ChevronUp,
  MoreHorizontal,
  Undo2,
  Redo2,
} from "lucide-react";
import { useToolStore } from "../../stores/toolStore";
import { useHistoryStore } from "../../stores/historyStore";
import { FurniturePanel } from "./FurniturePanel";
import { ColorPanel } from "./ColorPanel";
import type { Tool } from "../../types";
import { colors } from "../../constants/colors";

interface MobileToolButtonProps {
  tool: Tool;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
  showIndicator?: React.ReactNode;
}

function MobileToolButton({
  icon,
  isActive,
  onClick,
  showIndicator,
}: MobileToolButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        relative flex items-center justify-center w-12 h-12 rounded-xl
        transition-all duration-200
        ${
          isActive
            ? "bg-accent/20 text-accent scale-105"
            : "bg-transparent text-primary/60 active:bg-primary/10"
        }
      `}
    >
      {icon}
      {showIndicator}
      {isActive && (
        <div className="absolute bottom-1 w-1 h-1 rounded-full bg-accent" />
      )}
    </button>
  );
}

export function MobileToolbar() {
  const { currentTool, setTool, roomColorIndex } = useToolStore();
  const { undo, redo, canUndo, canRedo } = useHistoryStore();
  const [isExpanded, setIsExpanded] = useState(false);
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
    setIsExpanded(false); // Collapse after selection
  };

  const primaryTools: {
    tool: Tool;
    icon: React.ReactNode;
    indicator?: React.ReactNode;
  }[] = [
    {
      tool: "select",
      icon: <MousePointer2 size={20} className="stroke-[1.5]" />,
    },
    {
      tool: "wall",
      icon: <Square size={20} className="stroke-[1.5]" />,
    },
    {
      tool: "fill",
      icon: <PaintBucket size={20} className="stroke-[1.5]" />,
      indicator: (
        <div
          className="absolute top-1 right-1 w-2 h-2 rounded-full border border-white/40"
          style={{ backgroundColor: colors.rooms[roomColorIndex] }}
        />
      ),
    },
    {
      tool: "furniture",
      icon: <Armchair size={20} className="stroke-[1.5]" />,
    },
  ];

  const secondaryTools: {
    tool: Tool;
    icon: React.ReactNode;
  }[] = [
    {
      tool: "erase",
      icon: <Eraser size={20} className="stroke-[1.5]" />,
    },
    {
      tool: "door",
      icon: <DoorOpen size={20} className="stroke-[1.5]" />,
    },
    {
      tool: "window",
      icon: <LayoutGrid size={20} className="stroke-[1.5]" />,
    },
    {
      tool: "label",
      icon: <Type size={20} className="stroke-[1.5]" />,
    },
  ];

  return (
    <>
      {/* Bottom toolbar - Fixed to bottom on mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-30 pb-safe">
        {/* Expanded tools panel */}
        {isExpanded && (
          <div className="bg-surface/98 backdrop-blur-md border-t border-white/50 px-4 py-3 shadow-2xl animate-in slide-in-from-bottom duration-200">
            <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
              {secondaryTools.map(({ tool, icon }) => (
                <MobileToolButton
                  key={tool}
                  tool={tool}
                  icon={icon}
                  isActive={currentTool === tool}
                  onClick={() => handleToolClick(tool)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Main toolbar */}
        <div className="bg-surface/98 backdrop-blur-md border-t border-white/50 px-4 py-2 shadow-2xl">
          <div className="flex items-center justify-between gap-2 max-w-lg mx-auto">
            {/* Undo/Redo */}
            <div className="flex gap-1">
              <button
                onClick={undo}
                disabled={!canUndo()}
                className={`
                  p-2 rounded-lg transition-colors
                  ${canUndo() ? "text-primary/70 active:bg-primary/10" : "text-primary/20"}
                `}
              >
                <Undo2 size={18} />
              </button>
              <button
                onClick={redo}
                disabled={!canRedo()}
                className={`
                  p-2 rounded-lg transition-colors
                  ${canRedo() ? "text-primary/70 active:bg-primary/10" : "text-primary/20"}
                `}
              >
                <Redo2 size={18} />
              </button>
            </div>

            {/* Primary tools */}
            <div className="flex gap-1 flex-1 justify-center">
              {primaryTools.map(({ tool, icon, indicator }) => (
                <MobileToolButton
                  key={tool}
                  tool={tool}
                  icon={icon}
                  isActive={currentTool === tool}
                  onClick={() => handleToolClick(tool)}
                  showIndicator={indicator}
                />
              ))}
            </div>

            {/* More tools button */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`
                p-2 rounded-lg transition-all duration-200
                ${isExpanded ? "bg-primary/10 text-primary rotate-180" : "text-primary/70"}
              `}
            >
              {isExpanded ? <ChevronUp size={20} /> : <MoreHorizontal size={20} />}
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
