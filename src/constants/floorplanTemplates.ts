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

/**
 * Finds a valid starting point within a bounding box by searching from center outward in a spiral.
 * A valid point is non-blocked and not a wall.
 * @param minX - Left boundary of search area
 * @param maxX - Right boundary of search area
 * @param minY - Top boundary of search area
 * @param maxY - Bottom boundary of search area
 * @param gridWidth - Grid width for bounds checking
 * @param gridHeight - Grid height for bounds checking
 * @param cells - Current cell map to check for walls
 * @param blockedCells - Set of blocked cell keys
 * @returns [x, y] coordinates or null if no valid point found
 */
const findValidStartingPoint = (
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  gridWidth: number,
  gridHeight: number,
  cells: Map<string, CellData>,
  blockedCells: Set<string>
): [number, number] | null => {
  // Clamp bounds to grid
  minX = Math.max(0, minX);
  minY = Math.max(0, minY);
  maxX = Math.min(gridWidth - 1, maxX);
  maxY = Math.min(gridHeight - 1, maxY);

  const centerX = Math.floor((minX + maxX) / 2);
  const centerY = Math.floor((minY + maxY) / 2);

  // Check center point first
  const centerKey = createCellKey(centerX, centerY);
  if (!isBlocked(centerX, centerY, blockedCells) && cells.get(centerKey)?.type !== 'wall') {
    return [centerX, centerY];
  }

  // Spiral search: check positions at increasing distances from center
  const maxRadius = Math.max(maxX - minX, maxY - minY);

  for (let radius = 1; radius <= maxRadius; radius++) {
    // Check all points at this radius from center
    for (let dx = -radius; dx <= radius; dx++) {
      for (let dy = -radius; dy <= radius; dy++) {
        // Only check perimeter of the square at this radius
        if (Math.abs(dx) !== radius && Math.abs(dy) !== radius) continue;

        const x = centerX + dx;
        const y = centerY + dy;

        if (x < minX || x > maxX || y < minY || y > maxY) continue;
        if (x < 0 || x >= gridWidth || y < 0 || y >= gridHeight) continue;

        const key = createCellKey(x, y);
        if (!isBlocked(x, y, blockedCells) && cells.get(key)?.type !== 'wall') {
          return [x, y];
        }
      }
    }
  }

  return null;
};

/**
 * Validates a template result for common issues.
 * Logs errors but does not throw - returns validation result.
 */
interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

const validateTemplate = (
  _cells: Map<string, CellData>,
  rooms: Room[],
  doors: DoorElement[],
  gridWidth: number,
  gridHeight: number
): ValidationResult => {
  const errors: string[] = [];

  // Check for empty rooms
  for (const room of rooms) {
    if (room.cells.length === 0) {
      errors.push(`Room "${room.label}" has no cells`);
    }
    // Check for rooms too small (< 4 sq ft)
    if (room.cells.length > 0 && room.cells.length < 4) {
      errors.push(`Room "${room.label}" is too small (${room.cells.length} sq ft, minimum 4)`);
    }
  }

  // Check for overlapping cells (cell belongs to multiple rooms)
  const cellToRooms = new Map<string, string[]>();
  for (const room of rooms) {
    for (const cellKey of room.cells) {
      if (!cellToRooms.has(cellKey)) {
        cellToRooms.set(cellKey, []);
      }
      const roomList = cellToRooms.get(cellKey);
      if (roomList && room.label) {
        roomList.push(room.label);
      }
    }
  }

  for (const [cellKey, roomLabels] of cellToRooms.entries()) {
    if (roomLabels.length > 1) {
      errors.push(`Cell ${cellKey} belongs to multiple rooms: ${roomLabels.join(', ')}`);
    }
  }

  // Check doors are within bounds
  for (const door of doors) {
    if (door.x < 0 || door.x >= gridWidth || door.y < 0 || door.y >= gridHeight) {
      errors.push(`Door "${door.id}" is out of bounds at (${door.x}, ${door.y})`);
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Creates a minimal valid fallback state when template generation fails.
 */
const createMinimalValidState = (
  gridWidth: number,
  gridHeight: number
): { cells: Map<string, CellData>; rooms: Room[]; doors: DoorElement[] } => {
  const cells = new Map<string, CellData>();
  const rooms: Room[] = [];

  // Create a simple rectangular room in the center
  const roomWidth = Math.max(4, Math.floor(gridWidth * 0.6));
  const roomHeight = Math.max(4, Math.floor(gridHeight * 0.6));
  const startX = Math.floor((gridWidth - roomWidth) / 2);
  const startY = Math.floor((gridHeight - roomHeight) / 2);

  const roomId = `room_fallback_${Date.now()}`;
  const roomCells: string[] = [];

  // Draw walls
  for (let x = startX; x < startX + roomWidth; x++) {
    cells.set(createCellKey(x, startY), { type: 'wall' });
    cells.set(createCellKey(x, startY + roomHeight - 1), { type: 'wall' });
  }
  for (let y = startY; y < startY + roomHeight; y++) {
    cells.set(createCellKey(startX, y), { type: 'wall' });
    cells.set(createCellKey(startX + roomWidth - 1, y), { type: 'wall' });
  }

  // Fill interior
  for (let x = startX + 1; x < startX + roomWidth - 1; x++) {
    for (let y = startY + 1; y < startY + roomHeight - 1; y++) {
      const key = createCellKey(x, y);
      roomCells.push(key);
      cells.set(key, { type: 'floor', roomId, color: colors.rooms[0] });
    }
  }

  rooms.push({
    id: roomId,
    cells: roomCells,
    color: colors.rooms[0],
    label: 'Room',
    area: roomCells.length,
    perimeter: calculatePerimeter(roomCells)
  });

  return { cells, rooms, doors: [] };
};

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

    // Skip cells that already belong to another room
    if (cell?.roomId) continue;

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

    // Mark door gap as explicitly empty (not a wall)
    const doorGapKey = createCellKey(bathroomStartX + bathroomWidth, bathroomDoorY);
    cells.delete(doorGapKey);

    // Fill bathroom using findValidStartingPoint
    const bathroomStartPoint = findValidStartingPoint(
      bathroomStartX + 1,
      bathroomStartX + bathroomWidth - 1,
      bathroomStartY + 1,
      gridHeight - 2,
      gridWidth,
      gridHeight,
      cells,
      blockedCells
    );

    let bathroomCells: string[] = [];
    if (bathroomStartPoint) {
      bathroomCells = floodFillRoom(
        bathroomStartPoint[0],
        bathroomStartPoint[1],
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );
    }

    // Only add bathroom if it has cells
    const rooms: Room[] = [];
    if (bathroomCells.length > 0) {
      const bathroomColor = colors.rooms[0];
      const bathroomId = `room_bathroom_${Date.now()}`;
      bathroomCells.forEach(cellKey => {
        cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: bathroomColor });
      });
      rooms.push({
        id: bathroomId,
        cells: bathroomCells,
        color: bathroomColor,
        label: 'Bathroom',
        area: bathroomCells.length,
        perimeter: calculatePerimeter(bathroomCells)
      });
    }

    // Fill main living area using findValidStartingPoint
    const livingStartPoint = findValidStartingPoint(
      bathroomWidth + 1,
      gridWidth - 2,
      1,
      gridHeight - 2,
      gridWidth,
      gridHeight,
      cells,
      blockedCells
    );

    let livingCells: string[] = [];
    if (livingStartPoint) {
      livingCells = floodFillRoom(
        livingStartPoint[0],
        livingStartPoint[1],
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );
    }

    // Add living area if it has cells, otherwise ensure we have at least one room
    if (livingCells.length > 0) {
      const livingColor = colors.rooms[rooms.length % colors.rooms.length];
      const livingId = `room_living_${Date.now() + 1}`;
      livingCells.forEach(cellKey => {
        cells.set(cellKey, { type: 'floor', roomId: livingId, color: livingColor });
      });
      rooms.push({
        id: livingId,
        cells: livingCells,
        color: livingColor,
        label: 'Living Area',
        area: livingCells.length,
        perimeter: calculatePerimeter(livingCells)
      });
    }

    // Validate the result
    const validation = validateTemplate(cells, rooms, doors, gridWidth, gridHeight);
    if (!validation.isValid) {
      console.warn('Studio template validation failed:', validation.errors);
      // If we have no valid rooms, return minimal state
      if (rooms.filter(r => r.cells.length >= 4).length === 0) {
        return createMinimalValidState(gridWidth, gridHeight);
      }
    }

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
      const bedroomDoorY = Math.floor(gridHeight / 2);
      const bathroomDoorY = bathroomStartY + Math.floor(bathroomDepth / 2);
      doors.push({
        id: `door_bedroom_${Date.now()}`,
        x: bedroomWidth,
        y: bedroomDoorY,
        orientation: 'vertical'
      });
      doors.push({
        id: `door_bathroom_${Date.now()}`,
        x: bathroomStartX,
        y: bathroomDoorY,
        orientation: 'vertical'
      });

      // Mark door gaps as explicitly empty
      cells.delete(createCellKey(bedroomWidth, bedroomDoorY));
      cells.delete(createCellKey(bathroomStartX, bathroomDoorY));

      // Fill rooms using findValidStartingPoint
      const bedroomStartPoint = findValidStartingPoint(
        1,
        bedroomWidth - 1,
        1,
        gridHeight - 2,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const bathroomStartPoint = findValidStartingPoint(
        bathroomStartX + 1,
        gridWidth - 2,
        bathroomStartY + 1,
        gridHeight - 2,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const livingStartPoint = findValidStartingPoint(
        bedroomWidth + 1,
        bathroomStartX - 1,
        1,
        bathroomStartY - 1,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const rooms: Room[] = [];
      let roomIndex = 0;

      // Bedroom
      if (bedroomStartPoint) {
        const bedroomCells = floodFillRoom(
          bedroomStartPoint[0],
          bedroomStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (bedroomCells.length >= 4) {
          const bedroomId = `room_bedroom_${Date.now()}`;
          const bedroomColor = colors.rooms[roomIndex % colors.rooms.length];
          bedroomCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: bedroomId, color: bedroomColor });
          });
          rooms.push({
            id: bedroomId,
            cells: bedroomCells,
            color: bedroomColor,
            label: 'Bedroom',
            area: bedroomCells.length,
            perimeter: calculatePerimeter(bedroomCells)
          });
          roomIndex++;
        }
      }

      // Bathroom
      if (bathroomStartPoint) {
        const bathroomCells = floodFillRoom(
          bathroomStartPoint[0],
          bathroomStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (bathroomCells.length >= 4) {
          const bathroomId = `room_bathroom_${Date.now() + 1}`;
          const bathroomColor = colors.rooms[roomIndex % colors.rooms.length];
          bathroomCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: bathroomColor });
          });
          rooms.push({
            id: bathroomId,
            cells: bathroomCells,
            color: bathroomColor,
            label: 'Bathroom',
            area: bathroomCells.length,
            perimeter: calculatePerimeter(bathroomCells)
          });
          roomIndex++;
        }
      }

      // Living area
      if (livingStartPoint) {
        const livingCells = floodFillRoom(
          livingStartPoint[0],
          livingStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (livingCells.length >= 4) {
          const livingId = `room_living_${Date.now() + 2}`;
          const livingColor = colors.rooms[roomIndex % colors.rooms.length];
          livingCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: livingId, color: livingColor });
          });
          rooms.push({
            id: livingId,
            cells: livingCells,
            color: livingColor,
            label: 'Living Area',
            area: livingCells.length,
            perimeter: calculatePerimeter(livingCells)
          });
        }
      }

      // Validate the result
      const validation = validateTemplate(cells, rooms, doors, gridWidth, gridHeight);
      if (!validation.isValid) {
        console.warn('One Bedroom (wide) template validation failed:', validation.errors);
        if (rooms.filter(r => r.cells.length >= 4).length === 0) {
          return createMinimalValidState(gridWidth, gridHeight);
        }
      }

      return { cells, rooms, doors };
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
      const bedroomDoorX = Math.floor(gridWidth / 2);
      const bathroomDoorX = Math.floor(gridWidth / 2);
      doors.push({
        id: `door_bedroom_${Date.now()}`,
        x: bedroomDoorX,
        y: gridHeight - bedroomDepth - 1,
        orientation: 'horizontal'
      });
      doors.push({
        id: `door_bathroom_${Date.now()}`,
        x: bathroomDoorX,
        y: bathroomDepth,
        orientation: 'horizontal'
      });

      // Mark door gaps as explicitly empty
      cells.delete(createCellKey(bedroomDoorX, gridHeight - bedroomDepth - 1));
      cells.delete(createCellKey(bathroomDoorX, bathroomDepth));

      // Fill rooms using findValidStartingPoint
      const bedroomStartPoint = findValidStartingPoint(
        1,
        gridWidth - 2,
        gridHeight - bedroomDepth,
        gridHeight - 2,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const bathroomStartPoint = findValidStartingPoint(
        1,
        gridWidth - 2,
        1,
        bathroomDepth - 1,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const livingStartPoint = findValidStartingPoint(
        1,
        gridWidth - 2,
        bathroomDepth + 1,
        gridHeight - bedroomDepth - 2,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const rooms: Room[] = [];
      let roomIndex = 0;

      // Bedroom
      if (bedroomStartPoint) {
        const bedroomCells = floodFillRoom(
          bedroomStartPoint[0],
          bedroomStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (bedroomCells.length >= 4) {
          const bedroomId = `room_bedroom_${Date.now()}`;
          const bedroomColor = colors.rooms[roomIndex % colors.rooms.length];
          bedroomCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: bedroomId, color: bedroomColor });
          });
          rooms.push({
            id: bedroomId,
            cells: bedroomCells,
            color: bedroomColor,
            label: 'Bedroom',
            area: bedroomCells.length,
            perimeter: calculatePerimeter(bedroomCells)
          });
          roomIndex++;
        }
      }

      // Bathroom
      if (bathroomStartPoint) {
        const bathroomCells = floodFillRoom(
          bathroomStartPoint[0],
          bathroomStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (bathroomCells.length >= 4) {
          const bathroomId = `room_bathroom_${Date.now() + 1}`;
          const bathroomColor = colors.rooms[roomIndex % colors.rooms.length];
          bathroomCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: bathroomColor });
          });
          rooms.push({
            id: bathroomId,
            cells: bathroomCells,
            color: bathroomColor,
            label: 'Bathroom',
            area: bathroomCells.length,
            perimeter: calculatePerimeter(bathroomCells)
          });
          roomIndex++;
        }
      }

      // Living area
      if (livingStartPoint) {
        const livingCells = floodFillRoom(
          livingStartPoint[0],
          livingStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (livingCells.length >= 4) {
          const livingId = `room_living_${Date.now() + 2}`;
          const livingColor = colors.rooms[roomIndex % colors.rooms.length];
          livingCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: livingId, color: livingColor });
          });
          rooms.push({
            id: livingId,
            cells: livingCells,
            color: livingColor,
            label: 'Living Area',
            area: livingCells.length,
            perimeter: calculatePerimeter(livingCells)
          });
        }
      }

      // Validate the result
      const validation = validateTemplate(cells, rooms, doors, gridWidth, gridHeight);
      if (!validation.isValid) {
        console.warn('One Bedroom (tall) template validation failed:', validation.errors);
        if (rooms.filter(r => r.cells.length >= 4).length === 0) {
          return createMinimalValidState(gridWidth, gridHeight);
        }
      }

      return { cells, rooms, doors };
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

      // Mark door gaps as explicitly empty
      cells.delete(createCellKey(bathroomStartX - 1, doorY));
      cells.delete(createCellKey(bathroomStartX + bathroomWidth, doorY));

      // Fill rooms using findValidStartingPoint
      const leftStartPoint = findValidStartingPoint(
        1,
        bathroomStartX - 2,
        1,
        gridHeight - 2,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const bathroomStartPoint = findValidStartingPoint(
        bathroomStartX + 1,
        bathroomStartX + bathroomWidth - 1,
        1,
        gridHeight - 2,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const rightStartPoint = findValidStartingPoint(
        bathroomStartX + bathroomWidth + 1,
        gridWidth - 2,
        1,
        gridHeight - 2,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const rooms: Room[] = [];
      let roomIndex = 0;

      // Create rooms in order: bathroom first (enclosed space), then left and right rooms
      // This prevents overlapping cells since bathroom is enclosed by walls

      // Bathroom (create first to claim its enclosed space)
      if (bathroomStartPoint) {
        const bathroomCells = floodFillRoom(
          bathroomStartPoint[0],
          bathroomStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (bathroomCells.length >= 4) {
          const bathroomId = `room_bathroom_${Date.now() + 1}`;
          const bathroomColor = colors.rooms[roomIndex % colors.rooms.length];
          bathroomCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: bathroomColor });
          });
          rooms.push({
            id: bathroomId,
            cells: bathroomCells,
            color: bathroomColor,
            label: 'Bathroom',
            area: bathroomCells.length,
            perimeter: calculatePerimeter(bathroomCells)
          });
          roomIndex++;
        }
      }

      // Left room
      if (leftStartPoint) {
        const leftCells = floodFillRoom(
          leftStartPoint[0],
          leftStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (leftCells.length >= 4) {
          const leftId = `room_left_${Date.now()}`;
          const leftColor = colors.rooms[roomIndex % colors.rooms.length];
          leftCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: leftId, color: leftColor });
          });
          rooms.push({
            id: leftId,
            cells: leftCells,
            color: leftColor,
            label: 'Room 1',
            area: leftCells.length,
            perimeter: calculatePerimeter(leftCells)
          });
          roomIndex++;
        }
      }

      // Right room
      if (rightStartPoint) {
        const rightCells = floodFillRoom(
          rightStartPoint[0],
          rightStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (rightCells.length >= 4) {
          const rightId = `room_right_${Date.now() + 2}`;
          const rightColor = colors.rooms[roomIndex % colors.rooms.length];
          rightCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: rightId, color: rightColor });
          });
          rooms.push({
            id: rightId,
            cells: rightCells,
            color: rightColor,
            label: 'Room 2',
            area: rightCells.length,
            perimeter: calculatePerimeter(rightCells)
          });
        }
      }

      // Validate the result
      const validation = validateTemplate(cells, rooms, doors, gridWidth, gridHeight);
      if (!validation.isValid) {
        console.warn('Two Room (wide) template validation failed:', validation.errors);
        if (rooms.filter(r => r.cells.length >= 4).length === 0) {
          return createMinimalValidState(gridWidth, gridHeight);
        }
      }

      return { cells, rooms, doors };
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

      // Mark door gaps as explicitly empty
      cells.delete(createCellKey(doorX, bathroomStartY + bathroomDepth));
      cells.delete(createCellKey(doorX, bathroomStartY));

      // Fill rooms using findValidStartingPoint
      const backStartPoint = findValidStartingPoint(
        1,
        gridWidth - 2,
        bathroomStartY + bathroomDepth + 1,
        gridHeight - 2,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const bathroomStartPoint = findValidStartingPoint(
        1,
        gridWidth - 2,
        bathroomStartY + 1,
        bathroomStartY + bathroomDepth - 1,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const frontStartPoint = findValidStartingPoint(
        1,
        gridWidth - 2,
        1,
        bathroomStartY - 1,
        gridWidth,
        gridHeight,
        cells,
        blockedCells
      );

      const rooms: Room[] = [];
      let roomIndex = 0;

      // Back room
      if (backStartPoint) {
        const backCells = floodFillRoom(
          backStartPoint[0],
          backStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (backCells.length >= 4) {
          const backId = `room_back_${Date.now()}`;
          const backColor = colors.rooms[roomIndex % colors.rooms.length];
          backCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: backId, color: backColor });
          });
          rooms.push({
            id: backId,
            cells: backCells,
            color: backColor,
            label: 'Room 1',
            area: backCells.length,
            perimeter: calculatePerimeter(backCells)
          });
          roomIndex++;
        }
      }

      // Bathroom
      if (bathroomStartPoint) {
        const bathroomCells = floodFillRoom(
          bathroomStartPoint[0],
          bathroomStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (bathroomCells.length >= 4) {
          const bathroomId = `room_bathroom_${Date.now() + 1}`;
          const bathroomColor = colors.rooms[roomIndex % colors.rooms.length];
          bathroomCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: bathroomId, color: bathroomColor });
          });
          rooms.push({
            id: bathroomId,
            cells: bathroomCells,
            color: bathroomColor,
            label: 'Bathroom',
            area: bathroomCells.length,
            perimeter: calculatePerimeter(bathroomCells)
          });
          roomIndex++;
        }
      }

      // Front room
      if (frontStartPoint) {
        const frontCells = floodFillRoom(
          frontStartPoint[0],
          frontStartPoint[1],
          gridWidth,
          gridHeight,
          cells,
          blockedCells
        );
        if (frontCells.length >= 4) {
          const frontId = `room_front_${Date.now() + 2}`;
          const frontColor = colors.rooms[roomIndex % colors.rooms.length];
          frontCells.forEach(cellKey => {
            cells.set(cellKey, { type: 'floor', roomId: frontId, color: frontColor });
          });
          rooms.push({
            id: frontId,
            cells: frontCells,
            color: frontColor,
            label: 'Room 2',
            area: frontCells.length,
            perimeter: calculatePerimeter(frontCells)
          });
        }
      }

      // Validate the result
      const validation = validateTemplate(cells, rooms, doors, gridWidth, gridHeight);
      if (!validation.isValid) {
        console.warn('Two Room (tall) template validation failed:', validation.errors);
        if (rooms.filter(r => r.cells.length >= 4).length === 0) {
          return createMinimalValidState(gridWidth, gridHeight);
        }
      }

      return { cells, rooms, doors };
    }
  }
};

export const floorplanTemplates: FloorplanTemplate[] = [
  studioTemplate,
  oneBedroomTemplate,
  twoRoomTemplate
];
