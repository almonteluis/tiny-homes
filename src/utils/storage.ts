import type { DesignSave, CellData, Room, FurnitureItem, DoorElement, WindowElement, HouseType } from '../types';

const STORAGE_PREFIX = 'THDS_';
const USER_ID = 'local'; // V1 uses local user

// Storage keys
export const getDesignKey = (designId: string) => `${STORAGE_PREFIX}design_${USER_ID}_${designId}`;
export const getProgressKey = () => `${STORAGE_PREFIX}progress_${USER_ID}`;
export const getDesignListKey = () => `${STORAGE_PREFIX}designs_${USER_ID}`;

// Save a design
export function saveDesign(
  designId: string,
  name: string,
  houseType: HouseType,
  cells: Map<string, CellData>,
  rooms: Room[],
  furniture: FurnitureItem[],
  doors: DoorElement[],
  windows: WindowElement[]
): DesignSave {
  const now = Date.now();

  const design: DesignSave = {
    id: designId,
    name,
    houseType,
    cells: Object.fromEntries(cells),
    rooms,
    furniture,
    doors,
    windows,
    questions: [],
    createdAt: now,
    updatedAt: now,
  };

  // Check if design already exists to preserve createdAt
  const existing = loadDesign(designId);
  if (existing) {
    design.createdAt = existing.createdAt;
    design.questions = existing.questions;
  }

  localStorage.setItem(getDesignKey(designId), JSON.stringify(design));

  // Update design list
  const designList = getDesignList();
  if (!designList.includes(designId)) {
    designList.push(designId);
    localStorage.setItem(getDesignListKey(), JSON.stringify(designList));
  }

  return design;
}

// Load a design
export function loadDesign(designId: string): DesignSave | null {
  const data = localStorage.getItem(getDesignKey(designId));
  if (!data) return null;

  try {
    return JSON.parse(data) as DesignSave;
  } catch {
    return null;
  }
}

// Delete a design
export function deleteDesign(designId: string): void {
  localStorage.removeItem(getDesignKey(designId));

  const designList = getDesignList().filter(id => id !== designId);
  localStorage.setItem(getDesignListKey(), JSON.stringify(designList));
}

// Get list of all design IDs
export function getDesignList(): string[] {
  const data = localStorage.getItem(getDesignListKey());
  if (!data) return [];

  try {
    return JSON.parse(data) as string[];
  } catch {
    return [];
  }
}

// Get all designs
export function getAllDesigns(): DesignSave[] {
  const designIds = getDesignList();
  const designs: DesignSave[] = [];

  for (const id of designIds) {
    const design = loadDesign(id);
    if (design) {
      designs.push(design);
    }
  }

  return designs.sort((a, b) => b.updatedAt - a.updatedAt);
}

// Auto-save with debounce tracking
let autoSaveTimeout: ReturnType<typeof setTimeout> | null = null;

export function scheduleAutoSave(
  designId: string,
  name: string,
  houseType: HouseType,
  cells: Map<string, CellData>,
  rooms: Room[],
  furniture: FurnitureItem[],
  doors: DoorElement[],
  windows: WindowElement[],
  delay: number = 2000
): void {
  if (autoSaveTimeout) {
    clearTimeout(autoSaveTimeout);
  }

  autoSaveTimeout = setTimeout(() => {
    saveDesign(designId, name, houseType, cells, rooms, furniture, doors, windows);
    autoSaveTimeout = null;
  }, delay);
}

// Export design as JSON for teachers
export function exportDesignAsJSON(design: DesignSave): string {
  const exportData = {
    ...design,
    exportedAt: new Date().toISOString(),
    version: '1.0',
  };

  return JSON.stringify(exportData, null, 2);
}

// Download design as file
export function downloadDesign(design: DesignSave): void {
  const json = exportDesignAsJSON(design);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `${design.name.replace(/\s+/g, '_')}_${design.id}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Import design from JSON
export function importDesignFromJSON(json: string): DesignSave | null {
  try {
    const data = JSON.parse(json);

    // Validate required fields
    if (!data.id || !data.houseType || !data.cells) {
      return null;
    }

    // Generate new ID to avoid conflicts
    const newId = `imported_${Date.now()}`;

    return {
      ...data,
      id: newId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
  } catch {
    return null;
  }
}
