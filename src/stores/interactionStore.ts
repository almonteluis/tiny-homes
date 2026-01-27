import { create } from 'zustand';

interface InteractionStore {
  isShiftPressed: boolean;
  setShiftPressed: (pressed: boolean) => void;
}

export const useInteractionStore = create<InteractionStore>((set) => ({
  isShiftPressed: false,
  setShiftPressed: (pressed) => set({ isShiftPressed: pressed }),
}));

// Initialize keyboard listeners (call once in App)
export function initializeInteractionListeners() {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Shift') {
      useInteractionStore.getState().setShiftPressed(true);
    }
  };

  const handleKeyUp = (e: KeyboardEvent) => {
    if (e.key === 'Shift') {
      useInteractionStore.getState().setShiftPressed(false);
    }
  };

  const handleBlur = () => {
    useInteractionStore.getState().setShiftPressed(false);
  };

  window.addEventListener('keydown', handleKeyDown, { passive: true });
  window.addEventListener('keyup', handleKeyUp, { passive: true });
  window.addEventListener('blur', handleBlur, { passive: true });

  return () => {
    window.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('keyup', handleKeyUp);
    window.removeEventListener('blur', handleBlur);
  };
}
