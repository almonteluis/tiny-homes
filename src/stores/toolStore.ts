import { create } from 'zustand';
import type { Tool, FurnitureType } from '../types';

interface DragState {
  isDragging: boolean;
  draggedFurnitureType: FurnitureType | null;
  dragPosition: { x: number; y: number } | null;
}

interface ToolStore {
  currentTool: Tool;
  selectedFurnitureType: FurnitureType | null;
  pendingFurnitureType: FurnitureType | null;
  roomColorIndex: number;
  dragState: DragState;

  setTool: (tool: Tool) => void;
  setSelectedFurniture: (type: FurnitureType | null) => void;
  setPendingFurniture: (type: FurnitureType | null) => void;
  nextRoomColor: () => void;
  setRoomColorIndex: (index: number) => void;
  setDragState: (state: Partial<DragState>) => void;
}

export const useToolStore = create<ToolStore>((set) => ({
  currentTool: 'wall',
  selectedFurnitureType: null,
  pendingFurnitureType: null,
  roomColorIndex: 0,
  dragState: {
    isDragging: false,
    draggedFurnitureType: null,
    dragPosition: null,
  },

  setTool: (tool) => set({
    currentTool: tool,
    selectedFurnitureType: tool === 'furniture' ? null : null,
    pendingFurnitureType: null,
  }),

  setSelectedFurniture: (type) => set({
    selectedFurnitureType: type,
    currentTool: type ? 'furniture' : 'select',
  }),

  setPendingFurniture: (type) => set({
    pendingFurnitureType: type,
    currentTool: type ? 'furniture' : 'select',
  }),

  nextRoomColor: () => set((state) => ({
    roomColorIndex: (state.roomColorIndex + 1) % 8
  })),

  setRoomColorIndex: (index) => set({ roomColorIndex: index }),

  setDragState: (state) => set((prev) => ({
    dragState: { ...prev.dragState, ...state },
  })),
}));
