export type CellType = 'empty' | 'wall' | 'floor' | 'door' | 'window' | 'blocked';

export interface CellData {
  type: CellType;
  roomId?: string;
  color?: string;
}

export type RoomType = 'bedroom' | 'bathroom' | 'kitchen' | 'living' | 'dining' | 'other';

export interface Room {
  id: string;
  cells: string[];
  color: string;
  label?: string;
  roomType?: RoomType;
  area: number;
  perimeter: number;
}

export interface FurnitureItem {
  id: string;
  type: FurnitureType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

export type FurnitureType =
  | 'bed-single' | 'bed-double' | 'nightstand'
  | 'sofa' | 'sofa-2' | 'sofa-3' | 'sofa-chair'
  | 'chair' | 'office-chair' | 'stool'
  | 'table' | 'table-2' | 'desk'
  | 'bookcase' | 'bookcase-books' | 'closet' | 'closet-short'
  | 'door-1' | 'door-2' | 'door-3'
  | 'toilet' | 'sink' | 'shower'
  | 'stove' | 'fridge' | 'counter';

export interface DoorElement {
  id: string;
  x: number;
  y: number;
  orientation: 'horizontal' | 'vertical';
}

export interface WindowElement {
  id: string;
  x: number;
  y: number;
  orientation: 'horizontal' | 'vertical';
  width: number;
}

export type HouseType = 'shipping-container' | 'cabin' | 'school-bus';

export interface HouseConfig {
  type: HouseType;
  name: string;
  description: string;
  gridWidth: number;
  gridHeight: number;
}

export type Tool = 'select' | 'wall' | 'erase' | 'fill' | 'door' | 'window' | 'furniture' | 'label';

export type GameState = 'menu' | 'playing' | 'paused' | 'gameover';

export interface BudgetBreakdown {
  flooringCost: number;
  wallCost: number;
  furnitureCost: number;
  totalCost: number;
  budgetCap: number | null;
  isOverBudget: boolean;
  remainingBudget: number | null;
}

export type QuestionType = 'area' | 'perimeter';

export interface Question {
  id: string;
  type: QuestionType;
  roomId: string;
  prompt: string;
  answer: number;
  unit: string;
  createdAt: number;
}

export interface DesignSave {
  id: string;
  name: string;
  houseType: HouseType;
  cells: Record<string, CellData>;
  rooms: Room[];
  furniture: FurnitureItem[];
  doors: DoorElement[];
  windows: WindowElement[];
  questions: Question[];
  createdAt: number;
  updatedAt: number;
  floors?: FloorData[];
  currentFloorIndex?: number;
}

// Multi-floor support
export interface FloorData {
  id: number;
  name: string;
  cells: Record<string, CellData>;
  rooms: Room[];
  furniture: FurnitureItem[];
  doors: DoorElement[];
  windows: WindowElement[];
  stairs?: StairElement[];
}

export interface StairElement {
  id: string;
  x: number;
  y: number;
  width: number;
  depth: number;
  fromFloor: number;
  toFloor: number;
}

export const MAX_FLOORS = 3;
