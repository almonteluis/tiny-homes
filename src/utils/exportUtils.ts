import type { DesignState } from '../stores/designStore';
import type { HouseType, Room, FurnitureItem } from '../types';

// Design state for URL sharing (minimal version)
export interface ShareableDesignState {
  h: HouseType; // houseType
  w: number; // gridWidth
  ht: number; // gridHeight
  c: string[]; // cells as compact array
  r: string; // rooms (compressed)
  f: string; // furniture (compressed)
}

/**
 * Compress design state for URL sharing
 * Uses a compact encoding scheme to minimize URL length
 */
export function encodeDesignState(state: DesignState): string {
  const shareable: ShareableDesignState = {
    h: state.houseType,
    w: state.gridWidth,
    ht: state.gridHeight,
    c: Array.from(state.cells.entries()).map(([key, value]) => {
      const [x, y] = key.split(',').map(Number);
      return `${x}:${y}:${value.type}${value.roomId ? `|${value.roomId}` : ''}${value.color ? `|${value.color.slice(0, 7)}` : ''}`;
    }),
    r: state.rooms.map((r: Room) => `${r.id}|${r.area}|${r.perimeter}|${r.cells.join(';')}`).join('/'),
    f: state.furniture.map((f: FurnitureItem) => `${f.type},${f.x},${f.y},${f.width},${f.height},${f.rotation}`).join(';'),
  };

  // Convert to base64 for URL-safe encoding
  const json = JSON.stringify(shareable);
  return btoa(encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode(parseInt(p1, 16))));
}

/**
 * Decode design state from URL
 */
export function decodeDesignState(encoded: string): ShareableDesignState | null {
  try {
    const json = decodeURIComponent(atob(encoded).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
    return JSON.parse(json) as ShareableDesignState;
  } catch (e) {
    console.error('Failed to decode design state:', e);
    return null;
  }
}

/**
 * Generate a shareable URL for a design
 */
export function generateShareableUrl(state: DesignState, baseUrl: string = window.location.origin): string {
  const encoded = encodeDesignState(state);
  return `${baseUrl}?design=${encoded}`;
}

/**
 * Parse design from current URL
 */
export function parseDesignFromUrl(): ShareableDesignState | null {
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get('design');
  if (!encoded) return null;
  return decodeDesignState(encoded);
}

/**
 * Generate shareable text for social media
 */
export function generateShareableText(
  designName: string,
  houseType: HouseType,
  roomCount: number,
  furnitureCount: number
): string {
  const houseNames: Record<HouseType, string> = {
    'shipping-container': 'Shipping Container',
    'cabin': 'Tiny Cabin',
    'school-bus': 'School Bus',
  };

  return `Check out my "${designName}" tiny ${houseNames[houseType]} design!\n\n` +
    `🏠 ${roomCount} rooms\n` +
    `🪑 ${furnitureCount} furniture pieces\n\n` +
    `Create your own tiny home design at Tiny Homes Floor Plan Designer!`;
}

/**
 * Get social share URLs
 */
export interface SocialShareUrls {
  twitter: string;
  facebook: string;
  pinterest: string;
  linkedIn: string;
}

export function getSocialShareUrls(
  shareableText: string,
  url: string,
  imageUrl?: string
): SocialShareUrls {
  const encodedText = encodeURIComponent(shareableText);
  const encodedUrl = encodeURIComponent(url);
  const encodedImage = imageUrl ? encodeURIComponent(imageUrl) : '';

  return {
    twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    pinterest: `https://pinterest.com/pin/create/button/?description=${encodedText}&url=${encodedUrl}${encodedImage ? `&media=${encodedImage}` : ''}`,
    linkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  };
}

/**
 * Export canvas to PNG
 * @param canvasElement - The HTMLCanvasElement to export
 * @param filename - The filename for the downloaded image
 * @returns Promise that resolves when download is complete
 */
export async function exportCanvasToPng(
  canvasElement: HTMLCanvasElement,
  filename: string = `tiny-home-design-${Date.now()}.png`
): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      // Create a temporary canvas for the export
      const tempCanvas = document.createElement('canvas');
      const ctx = tempCanvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Failed to get canvas context'));
        return;
      }

      // Set canvas size (add padding for title)
      const padding = 60;
      const titleHeight = 80;
      tempCanvas.width = canvasElement.width + padding * 2;
      tempCanvas.height = canvasElement.height + padding * 2 + titleHeight;

      // Fill background
      ctx.fillStyle = '#F8F6F1';
      ctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

      // Add title
      ctx.fillStyle = '#2D5A3D';
      ctx.font = 'bold 32px "Fraunces", serif';
      ctx.textAlign = 'center';
      ctx.fillText('My Tiny Home Design', tempCanvas.width / 2, 50);

      // Draw the original canvas
      ctx.drawImage(canvasElement, padding, padding + titleHeight);

      // Add footer
      ctx.fillStyle = '#C67B4E';
      ctx.font = '16px "Urbanist", sans-serif';
      ctx.fillText('Created with Tiny Homes Floor Plan Designer', tempCanvas.width / 2, tempCanvas.height - 20);

      // Convert to blob and download
      tempCanvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Failed to create blob'));
          return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        resolve();
      }, 'image/png');
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Generate a thumbnail from the canvas
 * @param canvasElement - The HTMLCanvasElement
 * @param maxSize - Maximum width/height of the thumbnail
 * @returns Promise resolving to base64 data URL
 */
export async function generateThumbnail(
  canvasElement: HTMLCanvasElement,
  maxSize: number = 300
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const tempCanvas = document.createElement('canvas');
      const ctx = tempCanvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Failed to get canvas context'));
        return;
      }

      // Calculate thumbnail dimensions
      const scale = Math.min(maxSize / canvasElement.width, maxSize / canvasElement.height, 1);
      tempCanvas.width = canvasElement.width * scale;
      tempCanvas.height = canvasElement.height * scale;

      // Draw scaled version
      ctx.drawImage(canvasElement, 0, 0, tempCanvas.width, tempCanvas.height);

      // Convert to base64
      resolve(tempCanvas.toDataURL('image/png', 0.8));
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch {
      document.body.removeChild(textArea);
      return false;
    }
  } catch {
    return false;
  }
}

/**
 * Download design as JSON file
 */
export function downloadDesignJson(
  state: DesignState,
  metadata: {
    name: string;
    description?: string;
    houseType: HouseType;
  }
): void {
  const exportData = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    metadata,
    state: {
      houseType: state.houseType,
      gridWidth: state.gridWidth,
      gridHeight: state.gridHeight,
      cells: Array.from(state.cells.entries()),
      rooms: state.rooms,
      furniture: state.furniture,
      doors: state.doors,
      windows: state.windows,
    },
  };

  const json = JSON.stringify(exportData, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${metadata.name.replace(/[^a-z0-9]/gi, '_')}_${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
