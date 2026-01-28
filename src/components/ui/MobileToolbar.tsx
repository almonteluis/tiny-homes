import { useState, useEffect, memo } from "react";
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
  Save,
} from "lucide-react";
import { useToolStore } from "../../stores/toolStore";
import { useHistoryStore } from "../../stores/historyStore";
import { FurniturePanel } from "./FurniturePanel";
import { ColorPanel } from "./ColorPanel";
import type { Tool } from "../../types";
import { colors } from "../../constants/colors";

// Haptic feedback utility (with fallback)
const triggerHaptic = (type: 'light' | 'medium' | 'heavy' = 'light') => {
  if ('vibrate' in navigator) {
    const duration = type === 'light' ? 10 : type === 'medium' ? 20 : 30;
    navigator.vibrate(duration);
  }
};

interface MobileToolButtonProps {
  tool: Tool;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
  showIndicator?: React.ReactNode;
  label?: string;
}

const MobileToolButton = memo(function MobileToolButton({
  icon,
  isActive,
  onClick,
  showIndicator,
  label,
}: MobileToolButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = () => {
    setIsPressed(true);
    triggerHaptic('light');
  };

  const handleRelease = () => {
    setIsPressed(false);
  };

  return (
    <button
      onClick={onClick}
      onTouchStart={handlePress}
      onTouchEnd={handleRelease}
      onMouseDown={handlePress}
      onMouseUp={handleRelease}
      onMouseLeave={handleRelease}
      aria-label={label}
      className={`
        relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl
        transition-all duration-150 ease-out
        ${isActive
          ? "bg-accent/20 text-accent shadow-lg shadow-accent/20"
          : "bg-transparent text-primary/60 active:bg-primary/10"
        }
        ${isPressed ? "scale-95" : "scale-100"}
      `}
    >
      {icon}
      {showIndicator}
      {isActive && (
        <div className="absolute bottom-1 w-1 h-1 rounded-full bg-accent animate-pulse" />
      )}
    </button>
  );
});

interface MobileToolbarProps {
  onQuickSave?: () => void;
  lastSaveStatus?: "idle" | "saving" | "saved";
}

export const MobileToolbar = memo(function MobileToolbar({ onQuickSave, lastSaveStatus = "idle" }: MobileToolbarProps) {
  const { currentTool, setTool, roomColorIndex } = useToolStore();
  const { undo, redo, canUndo, canRedo } = useHistoryStore();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showFurniturePanel, setShowFurniturePanel] = useState(false);
  const [showColorPanel, setShowColorPanel] = useState(false);

  // Close expanded panel when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (isExpanded) setIsExpanded(false);
    };

    if (isExpanded) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [isExpanded]);

  const handleToolClick = (tool: Tool) => {
    triggerHaptic('medium');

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
    setIsExpanded(false);
  };

  const primaryTools: {
    tool: Tool;
    icon: React.ReactNode;
    indicator?: React.ReactNode;
    label: string;
  }[] = [
    {
      tool: "select",
      icon: <MousePointer2 size={20} className="stroke-[1.5]" />,
      label: "Select tool",
    },
    {
      tool: "wall",
      icon: <Square size={20} className="stroke-[1.5]" />,
      label: "Draw walls",
    },
    {
      tool: "fill",
      icon: <PaintBucket size={20} className="stroke-[1.5]" />,
      indicator: (
        <div
          className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full border-2 border-white/50 shadow-sm"
          style={{ backgroundColor: colors.rooms[roomColorIndex] }}
        />
      ),
      label: "Fill rooms",
    },
    {
      tool: "furniture",
      icon: <Armchair size={20} className="stroke-[1.5]" />,
      label: "Add furniture",
    },
  ];

  const secondaryTools: {
    tool: Tool;
    icon: React.ReactNode;
    label: string;
  }[] = [
    {
      tool: "erase",
      icon: <Eraser size={20} className="stroke-[1.5]" />,
      label: "Erase",
    },
    {
      tool: "door",
      icon: <DoorOpen size={20} className="stroke-[1.5]" />,
      label: "Add door",
    },
    {
      tool: "window",
      icon: <LayoutGrid size={20} className="stroke-[1.5]" />,
      label: "Add window",
    },
    {
      tool: "label",
      icon: <Type size={20} className="stroke-[1.5]" />,
      label: "Add label",
    },
  ];

  return (
    <>
      {/* Bottom toolbar - Fixed to bottom on mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-30 pb-safe">
        {/* Expanded tools panel with smooth animation */}
        {isExpanded && (
          <div className="bg-surface/98 backdrop-blur-md border-t border-white/50 px-4 py-4 shadow-2xl animate-in slide-in-from-bottom duration-300 ease-out">
            <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
              {secondaryTools.map(({ tool, icon, label }) => (
                <MobileToolButton
                  key={tool}
                  tool={tool}
                  icon={icon}
                  isActive={currentTool === tool}
                  onClick={() => handleToolClick(tool)}
                  label={label}
                />
              ))}
            </div>
            {/* Tool hints */}
            <div className="mt-3 text-center">
              <p className="text-[10px] text-primary/40 uppercase tracking-wider font-medium">
                More tools
              </p>
            </div>
          </div>
        )}

        {/* Main toolbar with enhanced styling */}
        <div className="bg-surface/98 backdrop-blur-md border-t border-white/50 px-2 sm:px-4 py-2 shadow-2xl">
          <div className="flex items-center justify-between gap-1 sm:gap-2 max-w-lg mx-auto">
            {/* Undo/Redo with better touch targets */}
            <div className="flex gap-0.5">
              <button
                onClick={() => { undo(); triggerHaptic('light'); }}
                disabled={!canUndo()}
                aria-label="Undo"
                className={`
                  p-2 sm:p-2.5 rounded-xl transition-all duration-150
                  ${canUndo()
                    ? "text-primary/70 active:bg-primary/10 active:scale-95"
                    : "text-primary/20 cursor-not-allowed"
                  }
                `}
              >
                <Undo2 size={18} />
              </button>
              <button
                onClick={() => { redo(); triggerHaptic('light'); }}
                disabled={!canRedo()}
                aria-label="Redo"
                className={`
                  p-2 sm:p-2.5 rounded-xl transition-all duration-150
                  ${canRedo()
                    ? "text-primary/70 active:bg-primary/10 active:scale-95"
                    : "text-primary/20 cursor-not-allowed"
                  }
                `}
              >
                <Redo2 size={18} />
              </button>
            </div>

            {/* Save button */}
            {onQuickSave && (
              <button
                onClick={() => { onQuickSave(); triggerHaptic('medium'); }}
                aria-label="Quick save"
                className={`
                  p-2 sm:p-2.5 rounded-xl transition-all duration-150
                  ${lastSaveStatus === "saved"
                    ? "text-accent bg-accent/10"
                    : "text-primary/70 active:bg-primary/10 active:scale-95"
                  }
                `}
              >
                {lastSaveStatus === "saved" ? (
                  <span className="text-sm font-bold">✓</span>
                ) : (
                  <Save size={18} strokeWidth={2} />
                )}
              </button>
            )}

            {/* Primary tools with improved spacing */}
            <div className="flex gap-1 flex-1 justify-center">
              {primaryTools.map(({ tool, icon, indicator, label }) => (
                <MobileToolButton
                  key={tool}
                  tool={tool}
                  icon={icon}
                  isActive={currentTool === tool}
                  onClick={() => handleToolClick(tool)}
                  showIndicator={indicator}
                  label={label}
                />
              ))}
            </div>

            {/* More tools button with enhanced feedback */}
            <button
              onClick={() => {
                setIsExpanded(!isExpanded);
                triggerHaptic('light');
              }}
              aria-label={isExpanded ? "Collapse tools" : "Expand tools"}
              className={`
                p-2 sm:p-2.5 rounded-xl transition-all duration-200 ease-out
                ${isExpanded
                  ? "bg-primary/10 text-accent rotate-180 shadow-md"
                  : "text-primary/70 active:bg-primary/10 active:scale-95"
                }
              `}
            >
              {isExpanded ? <ChevronUp size={20} /> : <MoreHorizontal size={20} />}
            </button>
          </div>
        </div>

        {/* Safe area padding for devices with home indicators */}
        <div className="h-safe-area-bottom bg-surface/98" />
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
});
