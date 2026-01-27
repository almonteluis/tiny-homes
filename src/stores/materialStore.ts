import { create } from 'zustand';
import type { MaterialQuality } from '../constants/materialQuality';

interface MaterialState {
  flooringQuality: MaterialQuality;
  wallQuality: MaterialQuality;
}

interface MaterialStore extends MaterialState {
  setFlooringQuality: (quality: MaterialQuality) => void;
  setWallQuality: (quality: MaterialQuality) => void;
  resetMaterials: () => void;
}

export const useMaterialStore = create<MaterialStore>((set) => ({
  flooringQuality: 'standard',
  wallQuality: 'standard',

  setFlooringQuality: (quality) => set({ flooringQuality: quality }),

  setWallQuality: (quality) => set({ wallQuality: quality }),

  resetMaterials: () => set({
    flooringQuality: 'standard',
    wallQuality: 'standard',
  }),
}));
