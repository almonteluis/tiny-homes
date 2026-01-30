import { create } from 'zustand';
import type { CellData, CellType, Room, FurnitureItem, DoorElement, WindowElement, HouseType, RoomType, FurnitureType, FloorData, StairElement } from '../types';
import { colors } from '../constants/colors';
import { getHouseConfig, getBlockedCells } from '../constants/houseTypes';
import { floorplanTemplates } from '../constants/floorplanTemplates';
import { getFurnitureDefinition } from '../constants/furniture';

interface DesignState {
  houseType: HouseType;
  gridWidth: number;
  gridHeight: number;
  cells: Map<string, CellData>;  // Computed from current floor
  rooms: Room[];  // Computed from current floor
  furniture: FurnitureItem[];  // Computed from current floor
  doors: DoorElement[];  // Computed from current floor
  windows: WindowElement[];  // Computed from current floor
  stairs: StairElement[];  // Computed from current floor
  floors: FloorData[];
  currentFloorIndex: number;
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

  // Floor management
  setCurrentFloor: (index: number) => void;
  addFloor: () => void;
  removeFloor: (index: number) => void;
  renameFloor: (index: number, name: string) => void;
  getCurrentFloor: () => FloorData;

  // Stair management
  addStairs: (stairs: Omit<StairElement, 'id'>) => void;
  removeStairs: (id: string) => void;
}

const createCellKey = (x: number, y: number) => `${x},${y}`;

// Helper to get computed properties from current floor
const getComputedFromFloor = (floors: FloorData[], currentIndex: number) => {
  const currentFloor = floors[currentIndex];
  return {
    cells: new Map(Object.entries(currentFloor.cells)),
    rooms: currentFloor.rooms,
    furniture: currentFloor.furniture,
    doors: currentFloor.doors,
    windows: currentFloor.windows,
    stairs: currentFloor.stairs || [],
  };
};

export const useDesignStore = create<DesignStore>((set, get) => ({
  houseType: 'shipping-container',
  gridWidth: 20,
  gridHeight: 8,
  floors: [{ id: 0, name: 'Floor 1', cells: {}, rooms: [], furniture: [], doors: [], windows: [], stairs: [] }],
  currentFloorIndex: 0,
  cells: new Map(),
  rooms: [],
  furniture: [],
  doors: [],
  windows: [],
  stairs: [],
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

    // Create initial cells object with blocked areas
    const initialCells: Record<string, CellData> = {};
    blockedCells.forEach((key) => {
      initialCells[key] = { type: 'blocked' };
    });

    const firstFloor: FloorData = {
      id: 0,
      name: 'Floor 1',
      cells: initialCells,
      rooms: [],
      furniture: [],
      doors: [],
      windows: [],
      stairs: [],
    };

    const computed = getComputedFromFloor([firstFloor], 0);

    set({
      houseType,
      gridWidth: config.gridWidth,
      gridHeight: config.gridHeight,
      floors: [firstFloor],
      currentFloorIndex: 0,
      ...computed,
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
      const currentFloor = state.floors[state.currentFloorIndex];
      const existingCell = currentFloor.cells[key];
      if (existingCell?.type === 'blocked') {
        return state;
      }

      const updatedFloor = {
        ...currentFloor,
        cells: { ...currentFloor.cells, [key]: { type, roomId } },
      };

      const newFloors = [...state.floors];
      newFloors[state.currentFloorIndex] = updatedFloor;

      return {
        floors: newFloors,
        cells: new Map(Object.entries(updatedFloor.cells)),
      };
    });
  },

  setCells: (cellUpdates) => {
    set((state) => {
      const currentFloor = state.floors[state.currentFloorIndex];
      const newCells = { ...currentFloor.cells };

      for (const { x, y, type } of cellUpdates) {
        const key = createCellKey(x, y);
        newCells[key] = { type };
      }

      const updatedFloor = { ...currentFloor, cells: newCells };
      const newFloors = [...state.floors];
      newFloors[state.currentFloorIndex] = updatedFloor;

      return {
        floors: newFloors,
        cells: new Map(Object.entries(newCells)),
      };
    });
  },

  clearCell: (x, y) => {
    const key = createCellKey(x, y);
    set((state) => {
      // Don't clear blocked cells
      const currentFloor = state.floors[state.currentFloorIndex];
      const existingCell = currentFloor.cells[key];
      if (existingCell?.type === 'blocked') {
        return state;
      }

      const newCells = { ...currentFloor.cells };
      delete newCells[key];

      const updatedFloor = { ...currentFloor, cells: newCells };
      const newFloors = [...state.floors];
      newFloors[state.currentFloorIndex] = updatedFloor;

      return {
        floors: newFloors,
        cells: new Map(Object.entries(newCells)),
      };
    });
  },

  fillRoom: (startX, startY, colorIndex) => {
    const state = get();
    const currentFloor = state.floors[state.currentFloorIndex];
    const key = createCellKey(startX, startY);
    const existingCell = currentFloor.cells[key];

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

      const cell = currentFloor.cells[cellKey];
      // Stop at walls and blocked cells
      if (cell?.type === 'wall' || cell?.type === 'blocked') continue;

      visited.add(cellKey);
      roomCells.push(cellKey);

      queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }

    const newCells = { ...currentFloor.cells };
    for (const cellKey of roomCells) {
      newCells[cellKey] = { type: 'floor', roomId, color: roomColor };
    }

    const newRoom: Room = {
      id: roomId,
      cells: roomCells,
      color: roomColor,
      area: roomCells.length,
      perimeter: calculatePerimeter(roomCells, state.gridWidth, state.gridHeight),
    };

    const updatedFloor = {
      ...currentFloor,
      cells: newCells,
      rooms: [...currentFloor.rooms, newRoom],
    };

    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;

    set({
      floors: newFloors,
      cells: new Map(Object.entries(newCells)),
      rooms: updatedFloor.rooms,
    });
  },

  addFurniture: (item) => set((state) => {
    const currentFloor = state.floors[state.currentFloorIndex];
    const updatedFloor = {
      ...currentFloor,
      furniture: [...currentFloor.furniture, item],
    };
    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;
    return {
      floors: newFloors,
      furniture: updatedFloor.furniture,
    };
  }),

  removeFurniture: (id) => set((state) => {
    const currentFloor = state.floors[state.currentFloorIndex];
    const updatedFloor = {
      ...currentFloor,
      furniture: currentFloor.furniture.filter((f) => f.id !== id),
    };
    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;
    return {
      floors: newFloors,
      furniture: updatedFloor.furniture,
    };
  }),

  updateFurniture: (id, updates) => set((state) => {
    const currentFloor = state.floors[state.currentFloorIndex];
    const updatedFloor = {
      ...currentFloor,
      furniture: currentFloor.furniture.map((f) =>
        f.id === id ? { ...f, ...updates } : f
      ),
    };
    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;
    return {
      floors: newFloors,
      furniture: updatedFloor.furniture,
    };
  }),

  addDoor: (door) => set((state) => {
    const currentFloor = state.floors[state.currentFloorIndex];
    const updatedFloor = {
      ...currentFloor,
      doors: [...currentFloor.doors, door],
    };
    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;
    return {
      floors: newFloors,
      doors: updatedFloor.doors,
    };
  }),

  removeDoor: (id) => set((state) => {
    const currentFloor = state.floors[state.currentFloorIndex];
    const updatedFloor = {
      ...currentFloor,
      doors: currentFloor.doors.filter((d) => d.id !== id),
    };
    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;
    return {
      floors: newFloors,
      doors: updatedFloor.doors,
    };
  }),

  addWindow: (window) => set((state) => {
    const currentFloor = state.floors[state.currentFloorIndex];
    const updatedFloor = {
      ...currentFloor,
      windows: [...currentFloor.windows, window],
    };
    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;
    return {
      floors: newFloors,
      windows: updatedFloor.windows,
    };
  }),

  removeWindow: (id) => set((state) => {
    const currentFloor = state.floors[state.currentFloorIndex];
    const updatedFloor = {
      ...currentFloor,
      windows: currentFloor.windows.filter((w) => w.id !== id),
    };
    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;
    return {
      floors: newFloors,
      windows: updatedFloor.windows,
    };
  }),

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

    const currentFloor = state.floors[state.currentFloorIndex];
    const updatedFloor = {
      ...currentFloor,
      furniture: [...currentFloor.furniture, newItem],
    };
    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;

    set({
      floors: newFloors,
      furniture: updatedFloor.furniture,
    });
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
      floors: state.floors,
      currentFloorIndex: state.currentFloorIndex,
      cells: new Map(state.cells),
      rooms: [...state.rooms],
      furniture: [...state.furniture],
      doors: [...state.doors],
      windows: [...state.windows],
      stairs: [...state.stairs],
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

  restoreSnapshot: (snapshot) => {
    // Handle legacy snapshots (without floors)
    const hasFloors = snapshot.floors && snapshot.floors.length > 0;
    let floors: FloorData[];
    let currentFloorIndex = 0;

    if (hasFloors) {
      floors = snapshot.floors;
      currentFloorIndex = snapshot.currentFloorIndex ?? 0;
    } else {
      // Migrate legacy snapshot to floor 0
      floors = [{
        id: 0,
        name: 'Floor 1',
        cells: Object.fromEntries(snapshot.cells),
        rooms: snapshot.rooms,
        furniture: snapshot.furniture,
        doors: snapshot.doors,
        windows: snapshot.windows,
        stairs: [],
      }];
    }

    const computed = getComputedFromFloor(floors, currentFloorIndex);

    set({
      houseType: snapshot.houseType,
      gridWidth: snapshot.gridWidth,
      gridHeight: snapshot.gridHeight,
      floors,
      currentFloorIndex,
      ...computed,
      selectedCells: new Set(snapshot.selectedCells),
      hoveredCell: snapshot.hoveredCell,
      keyboardFocusedCell: snapshot.keyboardFocusedCell,
      clipboardItem: snapshot.clipboardItem,
      isPasteMode: snapshot.isPasteMode,
      isGhostPositionValid: snapshot.isGhostPositionValid,
      isPendingFurnitureValid: snapshot.isPendingFurnitureValid,
    });
  },

  clearDesign: () => {
    set((state) => {
      const emptyFloor: FloorData = {
        id: 0,
        name: 'Floor 1',
        cells: {},
        rooms: [],
        furniture: [],
        doors: [],
        windows: [],
        stairs: [],
      };

      // Keep blocked cells in first floor
      const blockedCells = getBlockedCells(state.houseType);
      const cellsWithBlocked: Record<string, CellData> = {};
      blockedCells.forEach((key) => {
        cellsWithBlocked[key] = { type: 'blocked' };
      });
      emptyFloor.cells = cellsWithBlocked;

      const computed = getComputedFromFloor([emptyFloor], 0);

      return {
        floors: [emptyFloor],
        currentFloorIndex: 0,
        ...computed,
        selectedCells: new Set(),
        keyboardFocusedCell: null,
        clipboardItem: null,
        isPasteMode: false,
        isGhostPositionValid: true,
        isPendingFurnitureValid: true,
      };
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

    // Update current floor with template
    const currentFloor = state.floors[state.currentFloorIndex];
    const updatedFloor = {
      ...currentFloor,
      cells: Object.fromEntries(cells),
      rooms,
      doors,
      windows: [],
      furniture: [],
    };

    const newFloors = [...state.floors];
    newFloors[state.currentFloorIndex] = updatedFloor;

    set({
      floors: newFloors,
      cells: new Map(Object.entries(updatedFloor.cells)),
      rooms: updatedFloor.rooms,
      doors: updatedFloor.doors,
      windows: updatedFloor.windows,
      furniture: updatedFloor.furniture,
      selectedCells: new Set(),
    });
  },

  setRoomType: (roomId, roomType) => {
    set((state) => {
      const currentFloor = state.floors[state.currentFloorIndex];
      const updatedFloor = {
        ...currentFloor,
        rooms: currentFloor.rooms.map((room) =>
          room.id === roomId ? { ...room, roomType } : room
        ),
      };
      const newFloors = [...state.floors];
      newFloors[state.currentFloorIndex] = updatedFloor;
      return {
        floors: newFloors,
        rooms: updatedFloor.rooms,
      };
    });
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

  // Floor management
  setCurrentFloor: (index: number) => {
    set((state) => {
      if (index < 0 || index >= state.floors.length) return state;

      const computed = getComputedFromFloor(state.floors, index);

      return {
        currentFloorIndex: index,
        ...computed,
        selectedCells: new Set(),
        keyboardFocusedCell: null,
        hoveredCell: null,
      };
    });
  },

  addFloor: () => {
    set((state) => {
      if (state.floors.length >= 3) return state; // MAX_FLOORS = 3

      const blockedCells = getBlockedCells(state.houseType);
      const cellsWithBlocked: Record<string, CellData> = {};
      blockedCells.forEach((key) => {
        cellsWithBlocked[key] = { type: 'blocked' };
      });

      // Create stairs connecting to the new floor
      // Stairs will be placed at a corner of the current floor, going up to the new floor
      const fromFloorIndex = state.currentFloorIndex;
      const toFloorIndex = state.floors.length;

      // Stair dimensions - 2x3 cells
      const stairWidth = 2;
      const stairDepth = 3;
      const stairId = `stairs_${Date.now()}`;

      // Position stairs in the corner (avoiding blocked cells if possible)
      const stairX = 1; // Offset from edge
      const stairY = 1; // Offset from edge

      const newStairs: StairElement = {
        id: stairId,
        x: stairX,
        y: stairY,
        width: stairWidth,
        depth: stairDepth,
        fromFloor: fromFloorIndex,
        toFloor: toFloorIndex,
      };

      // Update the floor below to include the stairs
      const floorBelow = { ...state.floors[fromFloorIndex] };
      if (!floorBelow.stairs) floorBelow.stairs = [];
      floorBelow.stairs = [...floorBelow.stairs, newStairs];

      const newFloor: FloorData = {
        id: state.floors.length,
        name: `Floor ${state.floors.length + 1}`,
        cells: cellsWithBlocked,
        rooms: [],
        furniture: [],
        doors: [],
        windows: [],
        stairs: [],
      };

      const newFloors = [...state.floors];
      newFloors[fromFloorIndex] = floorBelow;
      newFloors.push(newFloor);

      return {
        floors: newFloors,
      };
    });
  },

  removeFloor: (index: number) => {
    set((state) => {
      // Can't remove the last floor
      if (state.floors.length <= 1) return state;
      // Can't remove index out of bounds
      if (index < 0 || index >= state.floors.length) return state;

      const newFloors = state.floors.filter((_, i) => i !== index);
      const newIndex = Math.min(index, newFloors.length - 1);
      const computed = getComputedFromFloor(newFloors, newIndex);

      return {
        floors: newFloors,
        currentFloorIndex: newIndex,
        ...computed,
        selectedCells: new Set(),
        keyboardFocusedCell: null,
        hoveredCell: null,
      };
    });
  },

  renameFloor: (index: number, name: string) => {
    set((state) => {
      if (index < 0 || index >= state.floors.length) return state;

      const newFloors = [...state.floors];
      newFloors[index] = { ...newFloors[index], name };

      return { floors: newFloors };
    });
  },

  getCurrentFloor: () => {
    const state = get();
    return state.floors[state.currentFloorIndex];
  },

  // Stair management
  addStairs: (stairs) => {
    set((state) => {
      // Add stairs to the floor they originate from
      const floorIndex = stairs.fromFloor;
      if (floorIndex < 0 || floorIndex >= state.floors.length) return state;

      const newFloor = { ...state.floors[floorIndex] };
      if (!newFloor.stairs) newFloor.stairs = [];
      newFloor.stairs = [...newFloor.stairs, { ...stairs, id: `stairs_${Date.now()}` }];

      const newFloors = [...state.floors];
      newFloors[floorIndex] = newFloor;

      return { floors: newFloors };
    });
  },

  removeStairs: (id) => {
    set((state) => {
      // Find and remove stairs from whichever floor has them
      for (let i = 0; i < state.floors.length; i++) {
        const floor = state.floors[i];
        if (floor.stairs?.some(s => s.id === id)) {
          const newFloor = {
            ...floor,
            stairs: floor.stairs.filter(s => s.id !== id),
          };
          const newFloors = [...state.floors];
          newFloors[i] = newFloor;
          return { floors: newFloors };
        }
      }
      return state;
    });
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
