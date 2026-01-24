import type { CellData, Room, DoorElement } from '../types';
import { colors } from './colors';

export interface FloorplanTemplate {
  id: string;
  name: string;
  description: string;
  generate: (gridWidth: number, gridHeight: number, blockedCells: Set<string>) => {
    cells: Map<string, CellData>;
    rooms: Room[];
    doors: DoorElement[];
  };
}

const createCellKey = (x: number, y: number) => `${x},${y}`;

const isBlocked = (x: number, y: number, blockedCells: Set<string>) =>
  blockedCells.has(createCellKey(x, y));

const createWall = (x: number, y: number, cells: Map<string, CellData>, blockedCells: Set<string>) => {
  if (!isBlocked(x, y, blockedCells)) {
    cells.set(createCellKey(x, y), { type: 'wall' });
  }
};

const floodFillRoom = (
  startX: number,
  startY: number,
  gridWidth: number,
  gridHeight: number,
  cells: Map<string, CellData>,
  blockedCells: Set<string>
): string[] => {
  const roomCells: string[] = [];
  const visited = new Set<string>();
  const queue: [number, number][] = [[startX, startY]];

  while (queue.length > 0) {
    const [x, y] = queue.shift()!;
    const cellKey = createCellKey(x, y);

    if (visited.has(cellKey)) continue;
    if (x < 0 || x >= gridWidth || y < 0 || y >= gridHeight) continue;
    if (isBlocked(x, y, blockedCells)) continue;

    const cell = cells.get(cellKey);
    if (cell?.type === 'wall') continue;

    visited.add(cellKey);
    roomCells.push(cellKey);

    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }

  return roomCells;
};

const calculatePerimeter = (cells: string[]): number => {
  const cellSet = new Set(cells);
  let perimeter = 0;

  for (const cellKey of cells) {
    const [x, y] = cellKey.split(',').map(Number);
    if (!cellSet.has(`${x + 1},${y}`)) perimeter++;
    if (!cellSet.has(`${x - 1},${y}`)) perimeter++;
    if (!cellSet.has(`${x},${y + 1}`)) perimeter++;
    if (!cellSet.has(`${x},${y - 1}`)) perimeter++;
  }

  return perimeter;
};

// Template 1: Studio Layout - Simple bathroom + open living space
const studioTemplate: FloorplanTemplate = {
  id: 'studio',
  name: 'Studio Layout',
  description: 'Open living space with compact bathroom',
  generate: (gridWidth, gridHeight, blockedCells) => {
    const cells = new Map<string, CellData>();
    const doors: DoorElement[] = [];

    // Calculate bathroom dimensions (20-25% of width, 30% of height from back)
    const bathroomWidth = Math.max(3, Math.floor(gridWidth * 0.22));
    const bathroomDepth = Math.max(3, Math.floor(gridHeight * 0.35));

    // Position bathroom in back-left corner
    const bathroomStartX = 0;
    const bathroomStartY = gridHeight - bathroomDepth;

    // Draw bathroom walls
    // Left wall (outer boundary)
    for (let y = bathroomStartY; y < gridHeight; y++) {
      createWall(bathroomStartX, y, cells, blockedCells);
    }
    // Right wall (partition)
    for (let y = bathroomStartY; y < gridHeight; y++) {
      if (y !== bathroomStartY + Math.floor(bathroomDepth / 2)) { // Leave door gap
        createWall(bathroomStartX + bathroomWidth, y, cells, blockedCells);
      }
    }
    // Back wall
    for (let x = bathroomStartX; x <= bathroomStartX + bathroomWidth; x++) {
      createWall(x, gridHeight - 1, cells, blockedCells);
    }
    // Front wall (partial)
    for (let x = bathroomStartX; x <= bathroomStartX + bathroomWidth; x++) {
      createWall(x, bathroomStartY, cells, blockedCells);
    }

    // Draw perimeter walls for main living area
    // Left wall (from front to bathroom)
    for (let y = 0; y < bathroomStartY; y++) {
      createWall(0, y, cells, blockedCells);
    }
    // Right wall
    for (let y = 0; y < gridHeight; y++) {
      createWall(gridWidth - 1, y, cells, blockedCells);
    }
    // Front wall
    for (let x = 0; x < gridWidth; x++) {
      createWall(x, 0, cells, blockedCells);
    }
    // Back wall (from bathroom to right edge)
    for (let x = bathroomStartX + bathroomWidth + 1; x < gridWidth; x++) {
      createWall(x, gridHeight - 1, cells, blockedCells);
    }

    // Add door to bathroom
    const bathroomDoorY = bathroomStartY + Math.floor(bathroomDepth / 2);
    doors.push({
      id: `door_bathroom_${Date.now()}`,
      x: bathroomStartX + bathroomWidth,
      y: bathroomDoorY,
      orientation: 'vertical'
    });

    // Fill bathroom
    const bathroomCells = floodFillRoom(
      bathroomStartX + 1,
      bathroomStartY + 1,
      gridWidth,
      gridHeight,
      cells,
      blockedCells
    );
    const bathroomColor = colors.rooms[0];
    const bathroomId = `room_bathroom_${Date.now()}`;
    bathroomCells.forEach(cellKey => {
      cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: bathroomColor });
    });

    // Fill main living area
    const livingCells = floodFillRoom(
      Math.floor(gridWidth / 2),
      Math.floor(gridHeight / 2),
      gridWidth,
      gridHeight,
      cells,
      blockedCells
    );
    const livingColor = colors.rooms[1];
    const livingId = `room_living_${Date.now() + 1}`;
    livingCells.forEach(cellKey => {
      cells.set(cellKey, { type: 'floor', roomId: livingId, color: livingColor });
    });

    const rooms: Room[] = [
      {
        id: bathroomId,
        cells: bathroomCells,
        color: bathroomColor,
        label: 'Bathroom',
        area: bathroomCells.length,
        perimeter: calculatePerimeter(bathroomCells)
      },
      {
        id: livingId,
        cells: livingCells,
        color: livingColor,
        label: 'Living Area',
        area: livingCells.length,
        perimeter: calculatePerimeter(livingCells)
      }
    ];

    return { cells, rooms, doors };
  }
};

// Template 2: One Bedroom Layout - Bedroom + bathroom + living area
const oneBedroomTemplate: FloorplanTemplate = {
  id: 'one-bedroom',
  name: 'One Bedroom',
  description: 'Separate bedroom, bathroom, and living space',
  generate: (gridWidth, gridHeight, blockedCells) => {
    const cells = new Map<string, CellData>();
    const doors: DoorElement[] = [];

    // Calculate proportions based on layout orientation
    const isWide = gridWidth > gridHeight;

    if (isWide) {
      // Wide layout: divide along width (bedroom | living+bathroom)
      const bedroomWidth = Math.floor(gridWidth * 0.4);
      const bathroomWidth = Math.max(3, Math.floor(gridWidth * 0.2));

      // Bedroom on the left
      // Left wall
      for (let y = 0; y < gridHeight; y++) {
        createWall(0, y, cells, blockedCells);
      }
      // Partition wall between bedroom and rest
      for (let y = 0; y < gridHeight; y++) {
        if (y !== Math.floor(gridHeight / 2)) { // Door gap
          createWall(bedroomWidth, y, cells, blockedCells);
        }
      }
      // Front wall
      for (let x = 0; x <= bedroomWidth; x++) {
        createWall(x, 0, cells, blockedCells);
      }
      // Back wall
      for (let x = 0; x <= bedroomWidth; x++) {
        createWall(x, gridHeight - 1, cells, blockedCells);
      }

      // Bathroom in back-right area
      const bathroomStartX = gridWidth - bathroomWidth - 1;
      const bathroomDepth = Math.floor(gridHeight * 0.5);
      const bathroomStartY = gridHeight - bathroomDepth;

      // Bathroom walls
      for (let y = bathroomStartY; y < gridHeight; y++) {
        if (y !== bathroomStartY + Math.floor(bathroomDepth / 2)) {
          createWall(bathroomStartX, y, cells, blockedCells);
        }
      }
      for (let x = bathroomStartX; x < gridWidth; x++) {
        createWall(x, bathroomStartY, cells, blockedCells);
      }
      for (let x = bathroomStartX; x < gridWidth; x++) {
        createWall(x, gridHeight - 1, cells, blockedCells);
      }
      for (let y = bathroomStartY; y < gridHeight; y++) {
        createWall(gridWidth - 1, y, cells, blockedCells);
      }

      // Perimeter walls for living area
      for (let x = bedroomWidth + 1; x < gridWidth; x++) {
        createWall(x, 0, cells, blockedCells);
      }
      for (let x = bathroomStartX + 1; x < gridWidth; x++) {
        createWall(x, gridHeight - 1, cells, blockedCells);
      }
      for (let y = 0; y < bathroomStartY; y++) {
        createWall(gridWidth - 1, y, cells, blockedCells);
      }

      // Doors
      doors.push({
        id: `door_bedroom_${Date.now()}`,
        x: bedroomWidth,
        y: Math.floor(gridHeight / 2),
        orientation: 'vertical'
      });
      doors.push({
        id: `door_bathroom_${Date.now()}`,
        x: bathroomStartX,
        y: bathroomStartY + Math.floor(bathroomDepth / 2),
        orientation: 'vertical'
      });

      // Fill rooms
      const bedroomCells = floodFillRoom(Math.floor(bedroomWidth / 2), Math.floor(gridHeight / 2), gridWidth, gridHeight, cells, blockedCells);
      const bathroomCells = floodFillRoom(bathroomStartX + 1, bathroomStartY + 1, gridWidth, gridHeight, cells, blockedCells);
      const livingCells = floodFillRoom(bedroomWidth + Math.floor((bathroomStartX - bedroomWidth) / 2), Math.floor(gridHeight / 2), gridWidth, gridHeight, cells, blockedCells);

      const bedroomId = `room_bedroom_${Date.now()}`;
      const bathroomId = `room_bathroom_${Date.now() + 1}`;
      const livingId = `room_living_${Date.now() + 2}`;

      bedroomCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: bedroomId, color: colors.rooms[0] }));
      bathroomCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: colors.rooms[1] }));
      livingCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: livingId, color: colors.rooms[2] }));

      return {
        cells,
        rooms: [
          { id: bedroomId, cells: bedroomCells, color: colors.rooms[0], label: 'Bedroom', area: bedroomCells.length, perimeter: calculatePerimeter(bedroomCells) },
          { id: bathroomId, cells: bathroomCells, color: colors.rooms[1], label: 'Bathroom', area: bathroomCells.length, perimeter: calculatePerimeter(bathroomCells) },
          { id: livingId, cells: livingCells, color: colors.rooms[2], label: 'Living Area', area: livingCells.length, perimeter: calculatePerimeter(livingCells) }
        ],
        doors
      };
    } else {
      // Tall layout: divide along height (bedroom | living | bathroom)
      const bedroomDepth = Math.floor(gridHeight * 0.4);
      const bathroomDepth = Math.max(3, Math.floor(gridHeight * 0.25));

      // Bedroom in back
      for (let x = 0; x < gridWidth; x++) {
        createWall(x, gridHeight - 1, cells, blockedCells);
      }
      for (let x = 0; x < gridWidth; x++) {
        if (x !== Math.floor(gridWidth / 2)) {
          createWall(x, gridHeight - bedroomDepth - 1, cells, blockedCells);
        }
      }
      for (let y = gridHeight - bedroomDepth - 1; y < gridHeight; y++) {
        createWall(0, y, cells, blockedCells);
      }
      for (let y = gridHeight - bedroomDepth - 1; y < gridHeight; y++) {
        createWall(gridWidth - 1, y, cells, blockedCells);
      }

      // Bathroom in front
      for (let x = 0; x < gridWidth; x++) {
        createWall(x, 0, cells, blockedCells);
      }
      for (let x = 0; x < gridWidth; x++) {
        if (x !== Math.floor(gridWidth / 2)) {
          createWall(x, bathroomDepth, cells, blockedCells);
        }
      }
      for (let y = 0; y <= bathroomDepth; y++) {
        createWall(0, y, cells, blockedCells);
      }
      for (let y = 0; y <= bathroomDepth; y++) {
        createWall(gridWidth - 1, y, cells, blockedCells);
      }

      // Living area perimeter
      for (let y = bathroomDepth + 1; y < gridHeight - bedroomDepth - 1; y++) {
        createWall(0, y, cells, blockedCells);
      }
      for (let y = bathroomDepth + 1; y < gridHeight - bedroomDepth - 1; y++) {
        createWall(gridWidth - 1, y, cells, blockedCells);
      }

      // Doors
      doors.push({
        id: `door_bedroom_${Date.now()}`,
        x: Math.floor(gridWidth / 2),
        y: gridHeight - bedroomDepth - 1,
        orientation: 'horizontal'
      });
      doors.push({
        id: `door_bathroom_${Date.now()}`,
        x: Math.floor(gridWidth / 2),
        y: bathroomDepth,
        orientation: 'horizontal'
      });

      // Fill rooms
      const bedroomCells = floodFillRoom(Math.floor(gridWidth / 2), gridHeight - Math.floor(bedroomDepth / 2), gridWidth, gridHeight, cells, blockedCells);
      const bathroomCells = floodFillRoom(Math.floor(gridWidth / 2), Math.floor(bathroomDepth / 2), gridWidth, gridHeight, cells, blockedCells);
      const livingCells = floodFillRoom(Math.floor(gridWidth / 2), bathroomDepth + Math.floor((gridHeight - bedroomDepth - bathroomDepth) / 2), gridWidth, gridHeight, cells, blockedCells);

      const bedroomId = `room_bedroom_${Date.now()}`;
      const bathroomId = `room_bathroom_${Date.now() + 1}`;
      const livingId = `room_living_${Date.now() + 2}`;

      bedroomCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: bedroomId, color: colors.rooms[0] }));
      bathroomCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: colors.rooms[1] }));
      livingCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: livingId, color: colors.rooms[2] }));

      return {
        cells,
        rooms: [
          { id: bedroomId, cells: bedroomCells, color: colors.rooms[0], label: 'Bedroom', area: bedroomCells.length, perimeter: calculatePerimeter(bedroomCells) },
          { id: bathroomId, cells: bathroomCells, color: colors.rooms[1], label: 'Bathroom', area: bathroomCells.length, perimeter: calculatePerimeter(bathroomCells) },
          { id: livingId, cells: livingCells, color: colors.rooms[2], label: 'Living Area', area: livingCells.length, perimeter: calculatePerimeter(livingCells) }
        ],
        doors
      };
    }
  }
};

// Template 3: Two Room Split - Two equal main rooms with shared bathroom
const twoRoomTemplate: FloorplanTemplate = {
  id: 'two-room',
  name: 'Two Room Split',
  description: 'Two main rooms with central bathroom',
  generate: (gridWidth, gridHeight, blockedCells) => {
    const cells = new Map<string, CellData>();
    const doors: DoorElement[] = [];

    const isWide = gridWidth > gridHeight;

    if (isWide) {
      // Wide layout: Room1 | Bathroom | Room2 (vertical divisions)
      const bathroomWidth = Math.max(3, Math.floor(gridWidth * 0.25));
      const bathroomStartX = Math.floor((gridWidth - bathroomWidth) / 2);

      // Left room
      for (let y = 0; y < gridHeight; y++) {
        createWall(0, y, cells, blockedCells);
      }
      for (let y = 0; y < gridHeight; y++) {
        if (y !== Math.floor(gridHeight / 2)) {
          createWall(bathroomStartX - 1, y, cells, blockedCells);
        }
      }
      for (let x = 0; x < bathroomStartX; x++) {
        createWall(x, 0, cells, blockedCells);
      }
      for (let x = 0; x < bathroomStartX; x++) {
        createWall(x, gridHeight - 1, cells, blockedCells);
      }

      // Bathroom in center
      for (let y = 0; y < gridHeight; y++) {
        if (y !== Math.floor(gridHeight / 2)) {
          createWall(bathroomStartX - 1, y, cells, blockedCells);
        }
      }
      for (let y = 0; y < gridHeight; y++) {
        if (y !== Math.floor(gridHeight / 2)) {
          createWall(bathroomStartX + bathroomWidth, y, cells, blockedCells);
        }
      }
      for (let x = bathroomStartX; x <= bathroomStartX + bathroomWidth; x++) {
        createWall(x, 0, cells, blockedCells);
      }
      for (let x = bathroomStartX; x <= bathroomStartX + bathroomWidth; x++) {
        createWall(x, gridHeight - 1, cells, blockedCells);
      }

      // Right room
      for (let y = 0; y < gridHeight; y++) {
        if (y !== Math.floor(gridHeight / 2)) {
          createWall(bathroomStartX + bathroomWidth, y, cells, blockedCells);
        }
      }
      for (let y = 0; y < gridHeight; y++) {
        createWall(gridWidth - 1, y, cells, blockedCells);
      }
      for (let x = bathroomStartX + bathroomWidth; x < gridWidth; x++) {
        createWall(x, 0, cells, blockedCells);
      }
      for (let x = bathroomStartX + bathroomWidth; x < gridWidth; x++) {
        createWall(x, gridHeight - 1, cells, blockedCells);
      }

      // Doors
      const doorY = Math.floor(gridHeight / 2);
      doors.push({
        id: `door_left_${Date.now()}`,
        x: bathroomStartX - 1,
        y: doorY,
        orientation: 'vertical'
      });
      doors.push({
        id: `door_right_${Date.now()}`,
        x: bathroomStartX + bathroomWidth,
        y: doorY,
        orientation: 'vertical'
      });

      // Fill rooms
      const leftCells = floodFillRoom(Math.floor(bathroomStartX / 2), Math.floor(gridHeight / 2), gridWidth, gridHeight, cells, blockedCells);
      const bathroomCells = floodFillRoom(bathroomStartX + Math.floor(bathroomWidth / 2), Math.floor(gridHeight / 2), gridWidth, gridHeight, cells, blockedCells);
      const rightCells = floodFillRoom(bathroomStartX + bathroomWidth + Math.floor((gridWidth - bathroomStartX - bathroomWidth) / 2), Math.floor(gridHeight / 2), gridWidth, gridHeight, cells, blockedCells);

      const leftId = `room_left_${Date.now()}`;
      const bathroomId = `room_bathroom_${Date.now() + 1}`;
      const rightId = `room_right_${Date.now() + 2}`;

      leftCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: leftId, color: colors.rooms[0] }));
      bathroomCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: colors.rooms[1] }));
      rightCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: rightId, color: colors.rooms[2] }));

      return {
        cells,
        rooms: [
          { id: leftId, cells: leftCells, color: colors.rooms[0], label: 'Room 1', area: leftCells.length, perimeter: calculatePerimeter(leftCells) },
          { id: bathroomId, cells: bathroomCells, color: colors.rooms[1], label: 'Bathroom', area: bathroomCells.length, perimeter: calculatePerimeter(bathroomCells) },
          { id: rightId, cells: rightCells, color: colors.rooms[2], label: 'Room 2', area: rightCells.length, perimeter: calculatePerimeter(rightCells) }
        ],
        doors
      };
    } else {
      // Tall layout: Room1 (back) | Bathroom (middle) | Room2 (front) - horizontal divisions
      const bathroomDepth = Math.max(3, Math.floor(gridHeight * 0.25));
      const bathroomStartY = Math.floor((gridHeight - bathroomDepth) / 2);

      // Back room
      for (let x = 0; x < gridWidth; x++) {
        createWall(x, gridHeight - 1, cells, blockedCells);
      }
      for (let x = 0; x < gridWidth; x++) {
        if (x !== Math.floor(gridWidth / 2)) {
          createWall(x, bathroomStartY + bathroomDepth, cells, blockedCells);
        }
      }
      for (let y = bathroomStartY + bathroomDepth; y < gridHeight; y++) {
        createWall(0, y, cells, blockedCells);
      }
      for (let y = bathroomStartY + bathroomDepth; y < gridHeight; y++) {
        createWall(gridWidth - 1, y, cells, blockedCells);
      }

      // Bathroom in middle
      for (let x = 0; x < gridWidth; x++) {
        if (x !== Math.floor(gridWidth / 2)) {
          createWall(x, bathroomStartY, cells, blockedCells);
        }
      }
      for (let x = 0; x < gridWidth; x++) {
        if (x !== Math.floor(gridWidth / 2)) {
          createWall(x, bathroomStartY + bathroomDepth, cells, blockedCells);
        }
      }
      for (let y = bathroomStartY; y <= bathroomStartY + bathroomDepth; y++) {
        createWall(0, y, cells, blockedCells);
      }
      for (let y = bathroomStartY; y <= bathroomStartY + bathroomDepth; y++) {
        createWall(gridWidth - 1, y, cells, blockedCells);
      }

      // Front room
      for (let x = 0; x < gridWidth; x++) {
        createWall(x, 0, cells, blockedCells);
      }
      for (let x = 0; x < gridWidth; x++) {
        if (x !== Math.floor(gridWidth / 2)) {
          createWall(x, bathroomStartY, cells, blockedCells);
        }
      }
      for (let y = 0; y < bathroomStartY; y++) {
        createWall(0, y, cells, blockedCells);
      }
      for (let y = 0; y < bathroomStartY; y++) {
        createWall(gridWidth - 1, y, cells, blockedCells);
      }

      // Doors
      const doorX = Math.floor(gridWidth / 2);
      doors.push({
        id: `door_back_${Date.now()}`,
        x: doorX,
        y: bathroomStartY + bathroomDepth,
        orientation: 'horizontal'
      });
      doors.push({
        id: `door_front_${Date.now()}`,
        x: doorX,
        y: bathroomStartY,
        orientation: 'horizontal'
      });

      // Fill rooms
      const backCells = floodFillRoom(Math.floor(gridWidth / 2), bathroomStartY + bathroomDepth + Math.floor((gridHeight - bathroomStartY - bathroomDepth) / 2), gridWidth, gridHeight, cells, blockedCells);
      const bathroomCells = floodFillRoom(Math.floor(gridWidth / 2), bathroomStartY + Math.floor(bathroomDepth / 2), gridWidth, gridHeight, cells, blockedCells);
      const frontCells = floodFillRoom(Math.floor(gridWidth / 2), Math.floor(bathroomStartY / 2), gridWidth, gridHeight, cells, blockedCells);

      const backId = `room_back_${Date.now()}`;
      const bathroomId = `room_bathroom_${Date.now() + 1}`;
      const frontId = `room_front_${Date.now() + 2}`;

      backCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: backId, color: colors.rooms[0] }));
      bathroomCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: colors.rooms[1] }));
      frontCells.forEach(cellKey => cells.set(cellKey, { type: 'floor', roomId: frontId, color: colors.rooms[2] }));

      return {
        cells,
        rooms: [
          { id: backId, cells: backCells, color: colors.rooms[0], label: 'Room 1', area: backCells.length, perimeter: calculatePerimeter(backCells) },
          { id: bathroomId, cells: bathroomCells, color: colors.rooms[1], label: 'Bathroom', area: bathroomCells.length, perimeter: calculatePerimeter(bathroomCells) },
          { id: frontId, cells: frontCells, color: colors.rooms[2], label: 'Room 2', area: frontCells.length, perimeter: calculatePerimeter(frontCells) }
        ],
        doors
      };
    }
  }
};

export const floorplanTemplates: FloorplanTemplate[] = [
  studioTemplate,
  oneBedroomTemplate,
  twoRoomTemplate
];
