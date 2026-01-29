import { create } from 'zustand';

interface RoomTypeSelectorState {
  isOpen: boolean;
  roomId: string | null;
  roomCenter: [number, number] | null;
  openSelector: (roomId: string, roomCenter: [number, number]) => void;
  closeSelector: () => void;
}

export const useRoomTypeSelectorStore = create<RoomTypeSelectorState>((set) => ({
  isOpen: false,
  roomId: null,
  roomCenter: null,
  openSelector: (roomId, roomCenter) => set({ isOpen: true, roomId, roomCenter }),
  closeSelector: () => set({ isOpen: false, roomId: null, roomCenter: null }),
}));
