import { create } from 'zustand';
import type { CellData, CellType, Room, FurnitureItem, DoorElement, WindowElement, HouseType, RoomType, FurnitureType } from '../types';
import { colors } from '../constants/colors';
import { getHouseConfig, getBlockedCells } from '../constants/houseTypes';
import { floorplanTemplates } from '../constants/floorplanTemplates';
import { getFurnitureDefinition } from '../constants/furniture';

interface DesignState {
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
  keyboardFocusedCell: { x: number; y: number } | null;
  clipboardItem: FurnitureItem | null;
  isPasteMode: boolean;
  isGhostPositionValid: boolean;
  isPendingFurnitureValid: boolean;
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
  setKeyboardFocusedCell: (cell: { x: number; y: number } | null) => void;
  moveKeyboardFocus: (dx: number, dy: number, step?: number, onUpdate?: () => void) => void;
  updateGhostValidity: () => void;
  updatePendingFurnitureValidity: (pendingFurnitureType: FurnitureType | null) => void;
  selectCell: (key: string) => void;
  deselectCell: (key: string) => void;
  clearSelection: () => void;
  copyToClipboard: (item: FurnitureItem) => void;
  pasteFromClipboard: (x: number, y: number) => void;
  exitPasteMode: () => void;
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
  keyboardFocusedCell: null,
  clipboardItem: null,
  isPasteMode: false,
  isGhostPositionValid: true,
  isPendingFurnitureValid: true,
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
      keyboardFocusedCell: null,
      clipboardItem: null,
      isPasteMode: false,
      isGhostPositionValid: true,
      isPendingFurnitureValid: true,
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

  setKeyboardFocusedCell: (cell) => set({ keyboardFocusedCell: cell }),

  moveKeyboardFocus: (dx, dy, step = 1, onUpdate) => {
    const state = get();
    let newX: number;
    let newY: number;

    if (state.keyboardFocusedCell) {
      // Move from current position
      newX = state.keyboardFocusedCell.x + dx * step;
      newY = state.keyboardFocusedCell.y + dy * step;
    } else {
      // Initialize to center of grid if no focus exists
      newX = Math.floor(state.gridWidth / 2);
      newY = Math.floor(state.gridHeight / 2);
    }

    // Clamp to grid bounds
    newX = Math.max(0, Math.min(state.gridWidth - 1, newX));
    newY = Math.max(0, Math.min(state.gridHeight - 1, newY));

    set({ keyboardFocusedCell: { x: newX, y: newY } });

    // Call onUpdate callback if provided (for updating validity states)
    if (onUpdate) {
      onUpdate();
    }
  },

  updateGhostValidity: () => {
    const state = get();
    const { clipboardItem, keyboardFocusedCell, furniture, gridWidth, gridHeight } = state;

    // Default to valid if not in paste mode
    if (!state.isPasteMode || !clipboardItem || !keyboardFocusedCell) {
      set({ isGhostPositionValid: true });
      return;
    }

    const definition = getFurnitureDefinition(clipboardItem.type);
    if (!definition) {
      set({ isGhostPositionValid: true });
      return;
    }

    const itemWidth = clipboardItem.rotation % 180 === 0
      ? definition.width
      : definition.height;
    const itemDepth = clipboardItem.rotation % 180 === 0
      ? definition.height
      : definition.width;
    const { x, y } = keyboardFocusedCell;

    // Check bounds - item must be fully within grid
    const outOfBounds = x < 0 || y < 0 || x + itemWidth > gridWidth || y + itemDepth > gridHeight;

    // Check collision with existing furniture
    let hasCollision = false;
    for (const other of furniture) {
      const otherDef = getFurnitureDefinition(other.type);
      if (!otherDef) continue;

      const otherWidth = other.rotation % 180 === 0 ? otherDef.width : otherDef.height;
      const otherDepth = other.rotation % 180 === 0 ? otherDef.height : otherDef.width;

      // Check if rectangles overlap
      const overlapX = x < other.x + otherWidth && x + itemWidth > other.x;
      const overlapY = y < other.y + otherDepth && y + itemDepth > other.y;

      if (overlapX && overlapY) {
        hasCollision = true;
        break;
      }
    }

    set({ isGhostPositionValid: !outOfBounds && !hasCollision });
  },

  updatePendingFurnitureValidity: (pendingFurnitureType) => {
    const state = get();
    const { keyboardFocusedCell, furniture, gridWidth, gridHeight } = state;

    // Default to valid if no pending furniture
    if (!pendingFurnitureType || !keyboardFocusedCell) {
      set({ isPendingFurnitureValid: true });
      return;
    }

    const definition = getFurnitureDefinition(pendingFurnitureType);
    if (!definition) {
      set({ isPendingFurnitureValid: true });
      return;
    }

    const itemWidth = definition.width;
    const itemDepth = definition.height;
    const { x, y } = keyboardFocusedCell;

    // Check bounds - item must be fully within grid
    const outOfBounds = x < 0 || y < 0 || x + itemWidth > gridWidth || y + itemDepth > gridHeight;

    // Check collision with existing furniture
    let hasCollision = false;
    for (const other of furniture) {
      const otherDef = getFurnitureDefinition(other.type);
      if (!otherDef) continue;

      const otherWidth = other.rotation % 180 === 0 ? otherDef.width : otherDef.height;
      const otherDepth = other.rotation % 180 === 0 ? otherDef.height : otherDef.width;

      // Check if rectangles overlap
      const overlapX = x < other.x + otherWidth && x + itemWidth > other.x;
      const overlapY = y < other.y + otherDepth && y + itemDepth > other.y;

      if (overlapX && overlapY) {
        hasCollision = true;
        break;
      }
    }

    set({ isPendingFurnitureValid: !outOfBounds && !hasCollision });
  },

  copyToClipboard: (item) => {
    const state = get();
    set({
      clipboardItem: { ...item, id: `${item.type}_${Date.now()}` },
      isPasteMode: true,
      isGhostPositionValid: true,
      // Initialize keyboard focus to center if not set
      keyboardFocusedCell: state.keyboardFocusedCell || {
        x: Math.floor(state.gridWidth / 2),
        y: Math.floor(state.gridHeight / 2),
      },
    });
    // Update validity after state is set
    setTimeout(() => get().updateGhostValidity(), 0);
  },

  pasteFromClipboard: (x, y) => {
    const state = get();
    if (!state.clipboardItem) return;

    const newItem: FurnitureItem = {
      ...state.clipboardItem,
      id: `${state.clipboardItem.type}_${Date.now()}`,
      x,
      y,
    };

    set((state) => ({
      furniture: [...state.furniture, newItem],
    }));
  },

  exitPasteMode: () => set({
    isPasteMode: false,
    clipboardItem: null,
    isGhostPositionValid: true,
  }),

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
      keyboardFocusedCell: state.keyboardFocusedCell,
      clipboardItem: state.clipboardItem,
      isPasteMode: state.isPasteMode,
      isGhostPositionValid: state.isGhostPositionValid,
      isPendingFurnitureValid: state.isPendingFurnitureValid,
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
    keyboardFocusedCell: snapshot.keyboardFocusedCell,
    clipboardItem: snapshot.clipboardItem,
    isPasteMode: snapshot.isPasteMode,
    isGhostPositionValid: snapshot.isGhostPositionValid,
    isPendingFurnitureValid: snapshot.isPendingFurnitureValid,
  }),

  clearDesign: () => {
    set({
      cells: new Map(),
      rooms: [],
      furniture: [],
      doors: [],
      windows: [],
      selectedCells: new Set(),
      keyboardFocusedCell: null,
      clipboardItem: null,
      isPasteMode: false,
      isGhostPositionValid: true,
      isPendingFurnitureValid: true,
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
