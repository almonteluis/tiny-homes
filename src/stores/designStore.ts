import { create } from 'zustand';
import type { CellData, CellType, Room, FurnitureItem, DoorElement, WindowElement, HouseType, RoomType } from '../types';
import { colors } from '../constants/colors';
import { getHouseConfig, getBlockedCells } from '../constants/houseTypes';
import { floorplanTemplates } from '../constants/floorplanTemplates';

export interface DesignState {
  houseType: HouseType;
  gridWidth: number;
  gridHeight: number;
  cells: Map<string, CellData>;
  rooms: Room[];
  furniture: FurnitureItem[];
  doors: DoorElement[];
  windows: WindowElement[];
  selectedCells: Set<string>;
  hoveredCell: string | null;
  hasCreatedFirstRoom: boolean;
}

interface DesignStore extends DesignState {
  initializeGrid: (houseType: HouseType) => void;
  setCell: (x: number, y: number, type: CellType, roomId?: string) => void;
  setCells: (cellUpdates: Array<{ x: number; y: number; type: CellType }>) => void;
  clearCell: (x: number, y: number) => void;
  fillRoom: (startX: number, startY: number, colorIndex: number) => void;
  addFurniture: (item: FurnitureItem) => void;
  removeFurniture: (id: string) => void;
  updateFurniture: (id: string, updates: Partial<FurnitureItem>) => void;
  addDoor: (door: DoorElement) => void;
  removeDoor: (id: string) => void;
  addWindow: (window: WindowElement) => void;
  removeWindow: (id: string) => void;
  setHoveredCell: (key: string | null) => void;
  selectCell: (key: string) => void;
  deselectCell: (key: string) => void;
  clearSelection: () => void;
  getSnapshot: () => DesignState;
  restoreSnapshot: (snapshot: DesignState) => void;
  clearDesign: () => void;
  applyFloorplanTemplate: (templateId: string) => void;
  setRoomType: (roomId: string, roomType: RoomType) => void;
  getRoomTypeCount: (roomType: RoomType) => number;
  canAddRoomType: (roomType: RoomType, excludeRoomId?: string) => boolean;
  markFirstRoomCreated: () => void;
}

const createCellKey = (x: number, y: number) => `${x},${y}`;

export const useDesignStore = create<DesignStore>((set, get) => ({
  houseType: 'shipping-container',
  gridWidth: 20,
  gridHeight: 8,
  cells: new Map(),
  rooms: [],
  furniture: [],
  doors: [],
  windows: [],
  selectedCells: new Set(),
  hoveredCell: null,
  hasCreatedFirstRoom: false,

  initializeGrid: (houseType) => {
    const config = getHouseConfig(houseType);
    const blockedCells = getBlockedCells(houseType);

    // Create initial cells map with blocked areas
    const initialCells = new Map<string, CellData>();
    blockedCells.forEach((key) => {
      initialCells.set(key, { type: 'blocked' });
    });

    set({
      houseType,
      gridWidth: config.gridWidth,
      gridHeight: config.gridHeight,
      cells: initialCells,
      rooms: [],
      furniture: [],
      doors: [],
      windows: [],
      selectedCells: new Set(),
      hasCreatedFirstRoom: false,
    });
  },

  setCell: (x, y, type, roomId) => {
    const key = createCellKey(x, y);
    set((state) => {
      // Don't overwrite blocked cells
      const existingCell = state.cells.get(key);
      if (existingCell?.type === 'blocked') {
        return state;
      }
      const newCells = new Map(state.cells);
      newCells.set(key, { type, roomId });
      return { cells: newCells };
    });
  },

  setCells: (cellUpdates) => {
    set((state) => {
      const newCells = new Map(state.cells);
      for (const { x, y, type } of cellUpdates) {
        const key = createCellKey(x, y);
        newCells.set(key, { type });
      }
      return { cells: newCells };
    });
  },

  clearCell: (x, y) => {
    const key = createCellKey(x, y);
    set((state) => {
      // Don't clear blocked cells
      const existingCell = state.cells.get(key);
      if (existingCell?.type === 'blocked') {
        return state;
      }
      const newCells = new Map(state.cells);
      newCells.delete(key);
      return { cells: newCells };
    });
  },

  fillRoom: (startX, startY, colorIndex) => {
    const state = get();
    const key = createCellKey(startX, startY);
    const existingCell = state.cells.get(key);

    // Can't fill on walls or blocked cells
    if (existingCell?.type === 'wall' || existingCell?.type === 'blocked') {
      return;
    }

    const roomColor = colors.rooms[colorIndex % colors.rooms.length];
    const roomId = `room_${Date.now()}`;
    const visited = new Set<string>();
    const roomCells: string[] = [];
    const queue: [number, number][] = [[startX, startY]];

    while (queue.length > 0) {
      const [x, y] = queue.shift()!;
      const cellKey = createCellKey(x, y);

      if (visited.has(cellKey)) continue;
      if (x < 0 || x >= state.gridWidth || y < 0 || y >= state.gridHeight) continue;

      const cell = state.cells.get(cellKey);
      // Stop at walls and blocked cells
      if (cell?.type === 'wall' || cell?.type === 'blocked') continue;

      visited.add(cellKey);
      roomCells.push(cellKey);

      queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }

    const newCells = new Map(state.cells);
    for (const cellKey of roomCells) {
      newCells.set(cellKey, { type: 'floor', roomId, color: roomColor });
    }

    const newRoom: Room = {
      id: roomId,
      cells: roomCells,
      color: roomColor,
      area: roomCells.length,
      perimeter: calculatePerimeter(roomCells, state.gridWidth, state.gridHeight),
    };

    set({
      cells: newCells,
      rooms: [...state.rooms, newRoom],
    });
  },

  addFurniture: (item) => set((state) => ({
    furniture: [...state.furniture, item],
  })),

  removeFurniture: (id) => set((state) => ({
    furniture: state.furniture.filter((f) => f.id !== id),
  })),

  updateFurniture: (id, updates) => set((state) => ({
    furniture: state.furniture.map((f) =>
      f.id === id ? { ...f, ...updates } : f
    ),
  })),

  addDoor: (door) => set((state) => ({
    doors: [...state.doors, door],
  })),

  removeDoor: (id) => set((state) => ({
    doors: state.doors.filter((d) => d.id !== id),
  })),

  addWindow: (window) => set((state) => ({
    windows: [...state.windows, window],
  })),

  removeWindow: (id) => set((state) => ({
    windows: state.windows.filter((w) => w.id !== id),
  })),

  setHoveredCell: (key) => set({ hoveredCell: key }),

  selectCell: (key) => set((state) => {
    const newSelected = new Set(state.selectedCells);
    newSelected.add(key);
    return { selectedCells: newSelected };
  }),

  deselectCell: (key) => set((state) => {
    const newSelected = new Set(state.selectedCells);
    newSelected.delete(key);
    return { selectedCells: newSelected };
  }),

  clearSelection: () => set({ selectedCells: new Set() }),

  getSnapshot: () => {
    const state = get();
    return {
      houseType: state.houseType,
      gridWidth: state.gridWidth,
      gridHeight: state.gridHeight,
      cells: new Map(state.cells),
      rooms: [...state.rooms],
      furniture: [...state.furniture],
      doors: [...state.doors],
      windows: [...state.windows],
      selectedCells: new Set(state.selectedCells),
      hoveredCell: state.hoveredCell,
      hasCreatedFirstRoom: state.hasCreatedFirstRoom,
    };
  },

  restoreSnapshot: (snapshot) => set({
    houseType: snapshot.houseType,
    gridWidth: snapshot.gridWidth,
    gridHeight: snapshot.gridHeight,
    cells: new Map(snapshot.cells),
    rooms: [...snapshot.rooms],
    furniture: [...snapshot.furniture],
    doors: [...snapshot.doors],
    windows: [...snapshot.windows],
    selectedCells: new Set(snapshot.selectedCells),
    hoveredCell: snapshot.hoveredCell,
  }),

  clearDesign: () => {
    set({
      cells: new Map(),
      rooms: [],
      furniture: [],
      doors: [],
      windows: [],
      selectedCells: new Set(),
    });
  },

  applyFloorplanTemplate: (templateId: string) => {
    const state = get();
    const template = floorplanTemplates.find(t => t.id === templateId);

    if (!template) {
      console.error(`Template ${templateId} not found`);
      return;
    }

    // Get blocked cells for current house type
    const blockedCells = new Set(getBlockedCells(state.houseType));

    // Generate the template layout
    const { cells, rooms, doors } = template.generate(
      state.gridWidth,
      state.gridHeight,
      blockedCells
    );

    // Preserve blocked cells
    blockedCells.forEach((key) => {
      cells.set(key, { type: 'blocked' });
    });

    // Apply the template to the store
    set({
      cells,
      rooms,
      doors,
      windows: [], // Clear windows
      furniture: [], // Clear furniture
      selectedCells: new Set(),
    });
  },

  setRoomType: (roomId, roomType) => {
    set((state) => ({
      rooms: state.rooms.map((room) =>
        room.id === roomId ? { ...room, roomType } : room
      ),
    }));
  },

  getRoomTypeCount: (roomType) => {
    const state = get();
    return state.rooms.filter((room) => room.roomType === roomType).length;
  },

  canAddRoomType: (roomType, excludeRoomId) => {
    const state = get();
    // Kitchen and bathroom are limited to 1 each
    if (roomType === 'kitchen' || roomType === 'bathroom') {
      const count = state.rooms.filter(
        (room) => room.roomType === roomType && room.id !== excludeRoomId
      ).length;
      return count === 0;
    }
    return true;
  },

  markFirstRoomCreated: () => {
    set({ hasCreatedFirstRoom: true });
  },
}));

function calculatePerimeter(cells: string[], _gridWidth: number, _gridHeight: number): number {
  const cellSet = new Set(cells);
  let perimeter = 0;

  for (const cellKey of cells) {
    const [x, y] = cellKey.split(',').map(Number);

    // Check all 4 directions
    if (!cellSet.has(`${x + 1},${y}`)) perimeter++;
    if (!cellSet.has(`${x - 1},${y}`)) perimeter++;
    if (!cellSet.has(`${x},${y + 1}`)) perimeter++;
    if (!cellSet.has(`${x},${y - 1}`)) perimeter++;
  }

  return perimeter;
}
