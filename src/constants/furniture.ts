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
