import type { HouseConfig } from '../types';

export interface BlockedArea {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
}

export interface ExtendedHouseConfig extends HouseConfig {
  blockedAreas?: BlockedArea[];
}

export const houseTypes: ExtendedHouseConfig[] = [
  {
    type: 'shipping-container',
    name: 'Shipping Container',
    description: '8ft x 20ft compact living space',
    gridWidth: 20,
    gridHeight: 8,
  },
  {
    type: 'cabin',
    name: 'Tiny Cabin',
    description: '16ft x 12ft cozy cabin design',
    gridWidth: 16,
    gridHeight: 12,
  },
  {
    type: 'school-bus',
    name: 'School Bus',
    description: '35ft x 8ft converted bus layout',
    gridWidth: 35,
    gridHeight: 8,
    blockedAreas: [
      // Driver area (front 4ft, full width)
      { x: 0, y: 0, width: 4, height: 8, label: 'Driver Area' },
      // Front wheel wells (both sides, around 6-9ft from front)
      { x: 6, y: 0, width: 3, height: 2, label: 'Wheel Well' },
      { x: 6, y: 6, width: 3, height: 2, label: 'Wheel Well' },
      // Rear wheel wells (both sides, around 28-31ft from front)
      { x: 28, y: 0, width: 3, height: 2, label: 'Wheel Well' },
      { x: 28, y: 6, width: 3, height: 2, label: 'Wheel Well' },
    ],
  },
];

export const getHouseConfig = (type: string): ExtendedHouseConfig => {
  return houseTypes.find(h => h.type === type) || houseTypes[0];
};

// Get all blocked cell keys for a house type
export const getBlockedCells = (type: string): Set<string> => {
  const config = getHouseConfig(type);
  const blocked = new Set<string>();

  if (config.blockedAreas) {
    for (const area of config.blockedAreas) {
      for (let x = area.x; x < area.x + area.width; x++) {
        for (let y = area.y; y < area.y + area.height; y++) {
          blocked.add(`${x},${y}`);
        }
      }
    }
  }

  return blocked;
};
