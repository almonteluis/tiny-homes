import { create } from 'zustand';

export interface ChallengeToast {
  message: string;
  subMessage?: string;
  type: 'success' | 'progress';
}

interface ChallengeToastStore {
  toast: ChallengeToast | null;
  showToast: (message: string, subMessage?: string, type?: 'success' | 'progress') => void;
  clearToast: () => void;
}

export const useChallengeToastStore = create<ChallengeToastStore>((set) => ({
  toast: null,

  showToast: (message, subMessage, type = 'progress') => {
    set({ toast: { message, subMessage, type } });
  },

  clearToast: () => set({ toast: null }),
}));
