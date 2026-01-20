import { create } from 'zustand';
import type { Tool, FurnitureType } from '../types';

interface ToolStore {
  currentTool: Tool;
  selectedFurnitureType: FurnitureType | null;
  roomColorIndex: number;

  setTool: (tool: Tool) => void;
  setSelectedFurniture: (type: FurnitureType | null) => void;
  nextRoomColor: () => void;
  setRoomColorIndex: (index: number) => void;
}

export const useToolStore = create<ToolStore>((set) => ({
  currentTool: 'wall',
  selectedFurnitureType: null,
  roomColorIndex: 0,

  setTool: (tool) => set({
    currentTool: tool,
    selectedFurnitureType: tool === 'furniture' ? null : null,
  }),

  setSelectedFurniture: (type) => set({
    selectedFurnitureType: type,
    currentTool: type ? 'furniture' : 'select',
  }),

  nextRoomColor: () => set((state) => ({
    roomColorIndex: (state.roomColorIndex + 1) % 8
  })),

  setRoomColorIndex: (index) => set({ roomColorIndex: index }),
}));
