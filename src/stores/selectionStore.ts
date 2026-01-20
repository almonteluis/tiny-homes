import { create } from 'zustand';

interface SelectionStore {
  selectedFurnitureId: string | null;
  isDragging: boolean;
  dragOffset: { x: number; z: number };

  selectFurniture: (id: string | null) => void;
  startDragging: (offsetX: number, offsetZ: number) => void;
  stopDragging: () => void;
  clearSelection: () => void;
}

export const useSelectionStore = create<SelectionStore>((set) => ({
  selectedFurnitureId: null,
  isDragging: false,
  dragOffset: { x: 0, z: 0 },

  selectFurniture: (id) => set({ selectedFurnitureId: id }),

  startDragging: (offsetX, offsetZ) => set({
    isDragging: true,
    dragOffset: { x: offsetX, z: offsetZ },
  }),

  stopDragging: () => set({ isDragging: false }),

  clearSelection: () => set({
    selectedFurnitureId: null,
    isDragging: false,
  }),
}));
