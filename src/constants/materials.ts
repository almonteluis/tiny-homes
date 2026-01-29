import type { FurnitureType } from '../types';

// Material pricing constants
export const FLOORING_RATE = 0.5;  // $/sq ft
export const WALL_RATE = 0.75;     // $/linear ft

// Furniture pricing by type
export const FURNITURE_PRICES: Record<FurnitureType, number> = {
  // Bedroom
  'bed-single': 150,
  'bed-double': 300,
  'nightstand': 50,

  // Living room
  'sofa': 400,
  'sofa-2': 500,
  'sofa-3': 600,
  'sofa-chair': 250,

  // Seating
  'chair': 75,
  'office-chair': 150,
  'stool': 40,

  // Tables
  'table': 200,
  'table-2': 350,
  'desk': 250,

  // Storage
  'bookcase': 120,
  'bookcase-books': 150,
  'closet': 400,
  'closet-short': 250,

  // Doors
  'door-1': 100,
  'door-2': 150,
  'door-3': 200,

  // Bathroom
  'toilet': 200,
  'sink': 150,
  'shower': 500,

  // Kitchen
  'stove': 600,
  'fridge': 800,
  'counter': 300,
};
