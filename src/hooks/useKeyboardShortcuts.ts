import { useEffect, useRef } from 'react';
import { useHistoryStore } from '../stores/historyStore';
import { useToolStore } from '../stores/toolStore';
import { useGameStateStore } from '../stores/gameStateStore';
import { useDesignStore } from '../stores/designStore';
import { useSelectionStore } from '../stores/selectionStore';
import type { Tool, FurnitureItem } from '../types';
import { getFurnitureDefinition } from '../constants/furniture';

const toolShortcuts: Record<string, Tool> = {
  'v': 'select',
  'w': 'wall',
  'e': 'erase',
  'f': 'fill',
  'd': 'door',
  'i': 'window',
  'g': 'furniture',
  't': 'label',
};

export function useKeyboardShortcuts(performAutoSave?: () => void) {
  const { undo, redo } = useHistoryStore();
  const { setTool } = useToolStore();
  const { gameState } = useGameStateStore();
  const {
    keyboardFocusedCell,
    moveKeyboardFocus,
    setKeyboardFocusedCell,
    setCell,
    clearCell,
    fillRoom,
    updateFurniture,
    addFurniture,
    furniture,
    gridWidth,
    gridHeight,
    clipboardItem,
    isPasteMode,
    isGhostPositionValid,
    isPendingFurnitureValid,
    copyToClipboard,
    pasteFromClipboard,
    exitPasteMode,
    updateGhostValidity,
    updatePendingFurnitureValidity,
    floors,
    currentFloorIndex,
    setCurrentFloor,
  } = useDesignStore();
  const { currentTool, roomColorIndex, pendingFurnitureType, setPendingFurniture } = useToolStore();
  const { selectedFurnitureId, clearSelection } = useSelectionStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      // Special handling for Ctrl+S - prevent browser's native save dialog
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        e.stopPropagation();
        performAutoSave?.();
        return;
      }

      // Copy: Ctrl+C or Cmd+C (copy selected furniture)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && !e.shiftKey) {
        if (selectedFurnitureId) {
          e.preventDefault();
          const selectedItem = furniture.find(f => f.id === selectedFurnitureId);
          if (selectedItem) {
            copyToClipboard(selectedItem);
          }
        }
        return;
      }

      // Paste: Ctrl+V or Cmd+V
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') {
        if (isPasteMode && keyboardFocusedCell && clipboardItem && isGhostPositionValid) {
          e.preventDefault();
          pasteFromClipboard(keyboardFocusedCell.x, keyboardFocusedCell.y);
          // Stay in paste mode to allow multiple pastes
        }
        return;
      }

      // Undo: Ctrl+Z or Cmd+Z
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
        return;
      }

      // Redo: Ctrl+Y or Cmd+Shift+Z
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        redo();
        return;
      }

      // Escape: Exit paste mode, clear pending furniture, deselect furniture, or clear keyboard focus
      if (e.key === 'Escape') {
        if (isPasteMode) {
          exitPasteMode();
          return;
        }
        if (pendingFurnitureType) {
          setPendingFurniture(null);
          setKeyboardFocusedCell(null);
          return;
        }
        if (selectedFurnitureId) {
          clearSelection();
          return;
        }
        if (keyboardFocusedCell !== null) {
          setKeyboardFocusedCell(null);
          return;
        }
        return;
      }

      // Arrow keys for grid navigation (only when playing)
      if (gameState === 'playing') {
        const step = e.shiftKey ? 4 : 1;

        // Function to update validity after moving
        const updateValidity = () => {
          if (isPasteMode) {
            updateGhostValidity();
          }
          if (pendingFurnitureType) {
            updatePendingFurnitureValidity(pendingFurnitureType);
          }
        };

        // If furniture is selected AND NOT in paste mode AND NOT placing new furniture, move it with arrow keys
        if (selectedFurnitureId && !isPasteMode && !pendingFurnitureType) {
          const selectedItem = furniture.find(f => f.id === selectedFurnitureId);
          if (selectedItem) {
            const definition = getFurnitureDefinition(selectedItem.type);
            if (definition) {
              const itemWidth = selectedItem.rotation % 180 === 0
                ? definition.width
                : definition.height;
              const itemDepth = selectedItem.rotation % 180 === 0
                ? definition.height
                : definition.width;

              let newX = selectedItem.x;
              let newY = selectedItem.y;
              let moved = false;

              switch (e.key) {
                case 'ArrowUp':
                  e.preventDefault();
                  newY = Math.max(0, selectedItem.y - step);
                  moved = true;
                  break;
                case 'ArrowDown':
                  e.preventDefault();
                  newY = Math.min(gridHeight - itemDepth, selectedItem.y + step);
                  moved = true;
                  break;
                case 'ArrowLeft':
                  e.preventDefault();
                  newX = Math.max(0, selectedItem.x - step);
                  moved = true;
                  break;
                case 'ArrowRight':
                  e.preventDefault();
                  newX = Math.min(gridWidth - itemWidth, selectedItem.x + step);
                  moved = true;
                  break;
                case 'Escape':
                  e.preventDefault();
                  clearSelection();
                  return;
                case 'r':
                case 'R':
                  // Rotate selected furniture
                  e.preventDefault();
                  const newRotation = (selectedItem.rotation + 90) % 360;
                  updateFurniture(selectedItem.id, { rotation: newRotation });
                  return;
              }

              if (moved) {
                updateFurniture(selectedItem.id, { x: newX, y: newY });
                return;
              }
            }
          }
        }

        // In paste mode, OR placing new furniture, OR no furniture selected - use keyboard grid navigation
        switch (e.key) {
          case 'ArrowUp':
            e.preventDefault();
            moveKeyboardFocus(0, -1, step, updateValidity);
            return;
          case 'ArrowDown':
            e.preventDefault();
            moveKeyboardFocus(0, 1, step, updateValidity);
            return;
          case 'ArrowLeft':
            e.preventDefault();
            moveKeyboardFocus(-1, 0, step, updateValidity);
            return;
          case 'ArrowRight':
            e.preventDefault();
            moveKeyboardFocus(1, 0, step, updateValidity);
            return;
          case 'Enter':
            // Place item at keyboard-focused cell
            if (keyboardFocusedCell) {
              e.preventDefault();
              const { x, y } = keyboardFocusedCell;

              // If in paste mode, paste the clipboard item (only if valid position)
              if (isPasteMode && clipboardItem) {
                if (isGhostPositionValid) {
                  pasteFromClipboard(x, y);
                }
                return;
              }

              // If placing new furniture, place it (only if valid position)
              if (pendingFurnitureType) {
                if (isPendingFurnitureValid) {
                  const definition = getFurnitureDefinition(pendingFurnitureType);
                  if (definition) {
                    const newItem: FurnitureItem = {
                      id: `furniture_${Date.now()}`,
                      type: pendingFurnitureType,
                      x,
                      y,
                      width: definition.width,
                      height: definition.height,
                      rotation: 0,
                    };
                    addFurniture(newItem);
                  }
                }
                // Clear pending furniture after attempting to place
                setPendingFurniture(null);
                return;
              }

              // Otherwise, place based on current tool
              switch (currentTool) {
                case 'wall':
                  setCell(x, y, 'wall');
                  break;
                case 'erase':
                  clearCell(x, y);
                  break;
                case 'fill':
                  fillRoom(x, y, roomColorIndex);
                  break;
                case 'door':
                  setCell(x, y, 'door');
                  break;
                case 'window':
                  setCell(x, y, 'window');
                  break;
              }
            }
            return;
        }
      }

      // Floor navigation with PageUp/PageDown (always available when playing)
      if (gameState === 'playing' && floors.length > 1) {
        if (e.key === 'PageUp' || e.key === 'PageDown') {
          e.preventDefault();
          const direction = e.key === 'PageUp' ? -1 : 1;
          const newFloorIndex = currentFloorIndex + direction;
          if (newFloorIndex >= 0 && newFloorIndex < floors.length) {
            setCurrentFloor(newFloorIndex);
          }
          return;
        }
      }

      // Tool shortcuts (only when playing)
      if (gameState === 'playing') {
        const tool = toolShortcuts[e.key.toLowerCase()];
        if (tool) {
          setTool(tool);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false, capture: true });
    return () => window.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, [
    undo,
    redo,
    setTool,
    gameState,
    performAutoSave,
    keyboardFocusedCell,
    moveKeyboardFocus,
    setKeyboardFocusedCell,
    setCell,
    clearCell,
    fillRoom,
    currentTool,
    roomColorIndex,
    selectedFurnitureId,
    updateFurniture,
    addFurniture,
    furniture,
    gridWidth,
    gridHeight,
    clearSelection,
    clipboardItem,
    isPasteMode,
    isGhostPositionValid,
    isPendingFurnitureValid,
    copyToClipboard,
    pasteFromClipboard,
    exitPasteMode,
    updateGhostValidity,
    updatePendingFurnitureValidity,
    pendingFurnitureType,
    setPendingFurniture,
    floors,
    currentFloorIndex,
    setCurrentFloor,
  ]);

  // Initialize keyboard focus when pending furniture is set
  const previousPendingFurnitureRef = useRef<string | null>(null);
  useEffect(() => {
    if (pendingFurnitureType && pendingFurnitureType !== previousPendingFurnitureRef.current) {
      previousPendingFurnitureRef.current = pendingFurnitureType;
      if (!keyboardFocusedCell) {
        setKeyboardFocusedCell({
          x: Math.floor(gridWidth / 2),
          y: Math.floor(gridHeight / 2),
        });
      }
      // Update validity
      updatePendingFurnitureValidity(pendingFurnitureType);
    }
  }, [pendingFurnitureType, keyboardFocusedCell, setKeyboardFocusedCell, gridWidth, gridHeight, updatePendingFurnitureValidity]);
}
