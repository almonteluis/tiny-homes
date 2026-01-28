import type { FurnitureType } from '../types';

export interface FurnitureDefinition {
  type: FurnitureType;
  name: string;
  width: number;  // in grid units (feet)
  height: number; // in grid units (feet)
  modelHeight: number; // 3D model height for scaling
  color: string;  // fallback color if model fails
  category: 'bedroom' | 'living' | 'bathroom' | 'kitchen' | 'storage' | 'doors';
  modelPath: string; // OBJ file path
  thumbnail?: string; // Preview image path
  unlockLevel?: number; // Level required to unlock (undefined = always available)
}

export const furnitureLibrary: FurnitureDefinition[] = [
  // Bedroom
  {
    type: 'bed-single',
    name: 'Twin Bed',
    width: 3,
    height: 6,
    modelHeight: 1.2,
    color: '#8B7355',
    category: 'bedroom',
    modelPath: '/assets/furniture/OBJ/BedTwin.obj',
    unlockLevel: 1,
  },
  {
    type: 'bed-double',
    name: 'Double Bed',
    width: 5,
    height: 6,
    modelHeight: 1.2,
    color: '#8B7355',
    category: 'bedroom',
    modelPath: '/assets/furniture/OBJ/BedDouble.obj',
    unlockLevel: 2,
  },

  // Living Room
  {
    type: 'sofa',
    name: 'Sofa',
    width: 6,
    height: 3,
    modelHeight: 1.0,
    color: '#6B8E23',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/Sofa.obj',
    unlockLevel: 1,
  },
  {
    type: 'sofa-2',
    name: 'Sofa 2-Seat',
    width: 4,
    height: 3,
    modelHeight: 1.0,
    color: '#4A3728',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/Sofa2.obj',
    unlockLevel: 2,
  },
  {
    type: 'sofa-3',
    name: 'L-Shape Sofa',
    width: 6,
    height: 4,
    modelHeight: 1.0,
    color: '#3D3D3D',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/Sofa3.obj',
    unlockLevel: 4,
  },
  {
    type: 'chair',
    name: 'Chair',
    width: 2,
    height: 2,
    modelHeight: 1.0,
    color: '#A0522D',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/Chair.obj',
    unlockLevel: 1,
  },
  {
    type: 'sofa-chair',
    name: 'Armchair',
    width: 3,
    height: 3,
    modelHeight: 1.0,
    color: '#8B4513',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/Sofa_individual.obj',
    unlockLevel: 3,
  },
  {
    type: 'table',
    name: 'Coffee Table',
    width: 3,
    height: 2,
    modelHeight: 0.5,
    color: '#DEB887',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/Table.obj',
    unlockLevel: 1,
  },
  {
    type: 'table-2',
    name: 'Dining Table',
    width: 4,
    height: 3,
    modelHeight: 0.8,
    color: '#8B7355',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/Table2.obj',
    unlockLevel: 2,
  },
  {
    type: 'desk',
    name: 'Desk',
    width: 4,
    height: 2,
    modelHeight: 0.8,
    color: '#D2691E',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/Desk.obj',
    unlockLevel: 3,
  },
  {
    type: 'office-chair',
    name: 'Office Chair',
    width: 2,
    height: 2,
    modelHeight: 1.2,
    color: '#4169E1',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/OfficeChair.obj',
    unlockLevel: 3,
  },
  {
    type: 'stool',
    name: 'Stool',
    width: 1,
    height: 1,
    modelHeight: 0.6,
    color: '#CD853F',
    category: 'living',
    modelPath: '/assets/furniture/OBJ/Stool.obj',
    unlockLevel: 2,
  },
  {
    type: 'nightstand',
    name: 'Nightstand',
    width: 2,
    height: 2,
    modelHeight: 0.6,
    color: '#8B7355',
    category: 'bedroom',
    modelPath: '/assets/furniture/OBJ/NightStand.obj',
    unlockLevel: 2,
  },

  // Storage
  {
    type: 'bookcase',
    name: 'Bookcase',
    width: 3,
    height: 1,
    modelHeight: 2.0,
    color: '#8B7355',
    category: 'storage',
    modelPath: '/assets/furniture/OBJ/Bookcase.obj',
    unlockLevel: 2,
  },
  {
    type: 'bookcase-books',
    name: 'Bookcase with Books',
    width: 3,
    height: 1,
    modelHeight: 2.0,
    color: '#8B7355',
    category: 'storage',
    modelPath: '/assets/furniture/OBJ/Bookcase_Books.obj',
    unlockLevel: 4,
  },
  {
    type: 'closet',
    name: 'Tall Closet',
    width: 3,
    height: 2,
    modelHeight: 2.2,
    color: '#8B7355',
    category: 'storage',
    modelPath: '/assets/furniture/OBJ/Closet.obj',
    unlockLevel: 3,
  },
  {
    type: 'closet-short',
    name: 'Short Closet',
    width: 3,
    height: 2,
    modelHeight: 1.5,
    color: '#8B7355',
    category: 'storage',
    modelPath: '/assets/furniture/OBJ/ShortCloset.obj',
    unlockLevel: 2,
  },

  // Doors
  {
    type: 'door-1',
    name: 'Door',
    width: 1,
    height: 1,
    modelHeight: 2.2,
    color: '#8B4513',
    category: 'doors',
    modelPath: '/assets/furniture/OBJ/Door1.obj',
    unlockLevel: 1,
  },
  {
    type: 'door-2',
    name: 'Glass Door',
    width: 1,
    height: 1,
    modelHeight: 2.2,
    color: '#5D4037',
    category: 'doors',
    modelPath: '/assets/furniture/OBJ/Door2.obj',
    unlockLevel: 4,
  },
  {
    type: 'door-3',
    name: 'Panel Door',
    width: 1,
    height: 1,
    modelHeight: 2.2,
    color: '#6D4C41',
    category: 'doors',
    modelPath: '/assets/furniture/OBJ/Door3.obj',
    unlockLevel: 5,
  },

  // Bathroom (keeping primitives for now - no OBJ models)
  {
    type: 'toilet',
    name: 'Toilet',
    width: 2,
    height: 2,
    modelHeight: 0.6,
    color: '#F5F5F5',
    category: 'bathroom',
    modelPath: '', // No OBJ, use primitive
    unlockLevel: 1,
  },
  {
    type: 'sink',
    name: 'Sink',
    width: 2,
    height: 1,
    modelHeight: 0.85,
    color: '#E0E0E0',
    category: 'bathroom',
    modelPath: '',
    unlockLevel: 1,
  },
  {
    type: 'shower',
    name: 'Shower',
    width: 3,
    height: 3,
    modelHeight: 2.0,
    color: '#ADD8E6',
    category: 'bathroom',
    modelPath: '',
    unlockLevel: 3,
  },

  // Kitchen (keeping primitives for now)
  {
    type: 'stove',
    name: 'Stove',
    width: 2,
    height: 2,
    modelHeight: 0.9,
    color: '#2F2F2F',
    category: 'kitchen',
    modelPath: '',
    unlockLevel: 1,
  },
  {
    type: 'fridge',
    name: 'Fridge',
    width: 2,
    height: 3,
    modelHeight: 1.8,
    color: '#C0C0C0',
    category: 'kitchen',
    modelPath: '',
    unlockLevel: 2,
  },
  {
    type: 'counter',
    name: 'Counter',
    width: 4,
    height: 2,
    modelHeight: 0.9,
    color: '#8B8682',
    category: 'kitchen',
    modelPath: '',
    unlockLevel: 1,
  },
];

export const furnitureCategories = [
  { id: 'bedroom', name: 'Bedroom', icon: 'bed' },
  { id: 'living', name: 'Living', icon: 'sofa' },
  { id: 'storage', name: 'Storage', icon: 'archive' },
  { id: 'doors', name: 'Doors', icon: 'door-open' },
  { id: 'bathroom', name: 'Bathroom', icon: 'bath' },
  { id: 'kitchen', name: 'Kitchen', icon: 'utensils' },
] as const;

export const getFurnitureByCategory = (category: FurnitureDefinition['category']) => {
  return furnitureLibrary.filter(f => f.category === category);
};

export const getFurnitureDefinition = (type: FurnitureType) => {
  return furnitureLibrary.find(f => f.type === type);
};

/**
 * Check if a furniture item is unlocked based on the current level
 * @param furniture - The furniture definition to check
 * @param currentLevel - The user's current level
 * @returns true if the item is unlocked, false otherwise
 */
export const isFurnitureUnlocked = (furniture: FurnitureDefinition, currentLevel: number): boolean => {
  // If no unlockLevel specified, it's available from level 1
  if (!furniture.unlockLevel) return true;
  return currentLevel >= furniture.unlockLevel;
};

/**
 * Get all unlocked furniture for a given level
 */
export const getUnlockedFurniture = (currentLevel: number): FurnitureDefinition[] => {
  return furnitureLibrary.filter(f => isFurnitureUnlocked(f, currentLevel));
};

/**
 * Get locked furniture for a given level
 */
export const getLockedFurniture = (currentLevel: number): FurnitureDefinition[] => {
  return furnitureLibrary.filter(f => !isFurnitureUnlocked(f, currentLevel));
};
