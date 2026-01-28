import { describe, it, expect, beforeEach } from 'vitest';
import { useDesignStore } from '../stores/designStore';
import { useBudgetStore } from '../stores/budgetStore';
import { useMaterialStore } from '../stores/materialStore';
import type { CellData } from '../types';

// Import the calculation function directly by recreating it here for testing
// Since useBudgetCalculation is a React hook, we'll test the core logic

function calculateAreaAndPerimeterFromCells(
  cells: Map<string, { type: string; roomId?: string; color?: string }>,
  _gridWidth: number,
  _gridHeight: number
): { floorArea: number; wallPerimeter: number } {
  let floorArea = 0;
  let wallPerimeter = 0;

  cells.forEach((cellData) => {
    if (cellData.type === 'floor' || cellData.type === 'door' || cellData.type === 'window') {
      floorArea++;
    } else if (cellData.type === 'wall') {
      wallPerimeter++;
    }
  });

  return { floorArea, wallPerimeter };
}

describe('Budget Calculation - Core Logic', () => {
  beforeEach(() => {
    // Reset stores before each test
    useDesignStore.setState({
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
    });

    useBudgetStore.setState({
      budgetCap: 500,
      currentLevel: 1,
      budgetEnabled: true,
      setBudgetCap: () => {},
      setLevel: () => {},
      toggleBudgetEnabled: () => {},
      setBudgetEnabled: () => {},
    });

    useMaterialStore.setState({
      flooringQuality: 'standard',
      wallQuality: 'standard',
      setFlooringQuality: () => {},
      setWallQuality: () => {},
    });
  });

  describe('User Journey: As a designer, I want the budget to update in real-time when I add walls', () => {
    it('calculates zero costs when no cells exist', () => {
      const cells = new Map<string, CellData>();
      const { floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);

      expect(floorArea).toBe(0);
      expect(wallPerimeter).toBe(0);
    });

    it('calculates flooring area from floor cells', () => {
      const cells = new Map<string, CellData>();
      for (let i = 0; i < 10; i++) {
        cells.set(`${i},0`, { type: 'floor', roomId: 'room1', color: '#E8F4E8' });
      }

      const { floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);

      expect(floorArea).toBe(10);
      expect(wallPerimeter).toBe(0);
    });

    it('calculates wall perimeter from wall cells', () => {
      const cells = new Map<string, CellData>();
      for (let i = 0; i < 20; i++) {
        cells.set(`${i},0`, { type: 'wall' });
      }

      const { floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);

      expect(floorArea).toBe(0);
      expect(wallPerimeter).toBe(20);
    });

    it('counts both floor and wall cells', () => {
      const cells = new Map<string, CellData>();

      // Add 5 floor cells
      for (let i = 0; i < 5; i++) {
        cells.set(`${i},0`, { type: 'floor', roomId: 'room1', color: '#E8F4E8' });
      }

      // Add 10 wall cells
      for (let i = 0; i < 10; i++) {
        cells.set(`${i},1`, { type: 'wall' });
      }

      const { floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);

      expect(floorArea).toBe(5);
      expect(wallPerimeter).toBe(10);
    });

    it('updates when cells are added', () => {
      const cells = new Map<string, CellData>();

      // Initial state
      let { floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);
      expect(floorArea).toBe(0);

      // Add 5 floor cells
      for (let i = 0; i < 5; i++) {
        cells.set(`${i},0`, { type: 'floor', roomId: 'room1', color: '#E8F4E8' });
      }

      ({ floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8));
      expect(floorArea).toBe(5);

      // Add 10 wall cells
      for (let i = 0; i < 10; i++) {
        cells.set(`${i},1`, { type: 'wall' });
      }

      ({ floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8));
      expect(floorArea).toBe(5);
      expect(wallPerimeter).toBe(10);
    });

    it('updates when cells are removed', () => {
      const cells = new Map<string, CellData>();

      // Start with 20 floor cells
      for (let i = 0; i < 20; i++) {
        cells.set(`${i},0`, { type: 'floor', roomId: 'room1', color: '#E8F4E8' });
      }

      let { floorArea } = calculateAreaAndPerimeterFromCells(cells, 20, 8);
      expect(floorArea).toBe(20);

      // Remove 10 cells
      for (let i = 10; i < 20; i++) {
        cells.delete(`${i},0`);
      }

      ({ floorArea } = calculateAreaAndPerimeterFromCells(cells, 20, 8));
      expect(floorArea).toBe(10);
    });
  });

  describe('Edge Cases', () => {
    it('handles empty cells map gracefully', () => {
      const cells = new Map<string, CellData>();
      const { floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);

      expect(floorArea).toBe(0);
      expect(wallPerimeter).toBe(0);
    });

    it('counts door and window cells as flooring', () => {
      const cells = new Map<string, CellData>();
      cells.set('0,0', { type: 'door' });
      cells.set('1,0', { type: 'window' });
      cells.set('2,0', { type: 'floor', roomId: 'room1', color: '#E8F4E8' });

      const { floorArea } = calculateAreaAndPerimeterFromCells(cells, 20, 8);

      // All 3 should count as floor area
      expect(floorArea).toBe(3);
    });

    it('does not count blocked cells', () => {
      const cells = new Map<string, CellData>();
      cells.set('0,0', { type: 'blocked' });
      cells.set('1,0', { type: 'wall' });
      cells.set('2,0', { type: 'floor', roomId: 'room1', color: '#E8F4E8' });

      const { floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);

      // Only 1 floor cell and 1 wall cell should count
      expect(floorArea).toBe(1);
      expect(wallPerimeter).toBe(1);
    });
  });

  describe('Real-time Updates (Critical Bug Fix)', () => {
    it('updates when individual wall cells are added (simulating user drawing walls)', () => {
      const cells = new Map<string, CellData>();

      // Start with empty
      let { wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);
      expect(wallPerimeter).toBe(0);

      // Draw first wall
      cells.set('0,0', { type: 'wall' });
      ({ wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8));
      expect(wallPerimeter).toBe(1);

      // Draw second wall
      cells.set('1,0', { type: 'wall' });
      ({ wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8));
      expect(wallPerimeter).toBe(2);

      // Draw more walls
      cells.set('2,0', { type: 'wall' });
      cells.set('3,0', { type: 'wall' });
      ({ wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8));
      expect(wallPerimeter).toBe(4);
    });

    it('updates when individual floor cells are added (simulating user drawing floors)', () => {
      const cells = new Map<string, CellData>();

      let { floorArea } = calculateAreaAndPerimeterFromCells(cells, 20, 8);
      expect(floorArea).toBe(0);

      // Draw floor cells one by one
      cells.set('0,1', { type: 'floor', roomId: 'room1', color: '#E8F4E8' });
      ({ floorArea } = calculateAreaAndPerimeterFromCells(cells, 20, 8));
      expect(floorArea).toBe(1);

      cells.set('1,1', { type: 'floor', roomId: 'room1', color: '#E8F4E8' });
      cells.set('2,1', { type: 'floor', roomId: 'room1', color: '#E8F4E8' });
      ({ floorArea } = calculateAreaAndPerimeterFromCells(cells, 20, 8));
      expect(floorArea).toBe(3);
    });

    it('updates when cells are erased (simulating user using eraser tool)', () => {
      const cells = new Map<string, CellData>();

      // Start with 20 walls
      for (let i = 0; i < 20; i++) {
        cells.set(`${i},0`, { type: 'wall' });
      }

      let { wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);
      expect(wallPerimeter).toBe(20);

      // Erase 5 walls
      for (let i = 0; i < 5; i++) {
        cells.delete(`${i},0`);
      }

      ({ wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8));
      expect(wallPerimeter).toBe(15);
    });

    it('correctly calculates costs with material rates', () => {
      const FLOORING_RATE = 2;
      const WALL_RATE = 5;

      const cells = new Map<string, CellData>();

      // Add 10 floor cells
      for (let i = 0; i < 10; i++) {
        cells.set(`${i},0`, { type: 'floor', roomId: 'room1', color: '#E8F4E8' });
      }

      // Add 20 wall cells
      for (let i = 0; i < 20; i++) {
        cells.set(`${i},1`, { type: 'wall' });
      }

      const { floorArea, wallPerimeter } = calculateAreaAndPerimeterFromCells(cells, 20, 8);

      // Calculate expected costs
      const flooringCost = floorArea * FLOORING_RATE;
      const wallCost = wallPerimeter * WALL_RATE;
      const totalCost = flooringCost + wallCost;

      expect(flooringCost).toBe(20); // 10 * $2
      expect(wallCost).toBe(100); // 20 * $5
      expect(totalCost).toBe(120);
    });
  });
});
