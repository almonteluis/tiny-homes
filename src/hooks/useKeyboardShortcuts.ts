import { useEffect } from 'react';
import { useHistoryStore } from '../stores/historyStore';
import { useToolStore } from '../stores/toolStore';
import { useGameStateStore } from '../stores/gameStateStore';
import type { Tool } from '../types';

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
  const { gameState, pauseGame, resumeGame } = useGameStateStore();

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

      // Escape: Pause/Resume
      if (e.key === 'Escape') {
        if (gameState === 'playing') {
          pauseGame();
        } else if (gameState === 'paused') {
          resumeGame();
        }
        return;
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
  }, [undo, redo, setTool, gameState, pauseGame, resumeGame, performAutoSave]);
}
