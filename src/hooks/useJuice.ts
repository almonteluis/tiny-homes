import { useContext } from 'react';
import { JuiceContext, type JuiceEffect } from '../components/providers/JuiceProvider';

export function useJuice() {
  const context = useContext(JuiceContext);
  if (!context) {
    throw new Error('useJuice must be used within a JuiceProvider');
  }
  return context;
}

export type { JuiceEffect };
