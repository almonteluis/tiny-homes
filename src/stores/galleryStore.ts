import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { HouseType } from '../types';

// Storage keys
const GALLERY_STORAGE_KEY = 'tiny-homes-gallery';

// Design metadata for gallery
export interface GalleryDesign {
  id: string;
  name: string;
  description?: string;
  timestamp: number;
  houseType: HouseType;
  thumbnail?: string; // Base64 or URL
  designState: string; // Compressed/encoded state
  isShared: boolean;
  likes: number;
  isLiked?: boolean; // For community designs
  author?: string; // For community designs
  tags?: string[];
  roomCount: number;
  furnitureCount: number;
}

// Filter options
export type SortOption = 'newest' | 'oldest' | 'likes' | 'name';
export type FilterOption = 'all' | 'my-designs' | 'community';

interface GalleryState {
  savedDesigns: GalleryDesign[];
  sharedDesigns: GalleryDesign[];
  activeFilter: FilterOption;
  activeSort: SortOption;
  isGalleryOpen: boolean;
  selectedDesign: GalleryDesign | null;
}

interface GalleryActions {
  // Design management
  saveDesign: (design: Omit<GalleryDesign, 'id' | 'timestamp'>) => string;
  deleteDesign: (id: string) => void;
  getDesign: (id: string) => GalleryDesign | null;
  updateDesign: (id: string, updates: Partial<GalleryDesign>) => void;

  // Community/sharing
  shareDesign: (id: string) => GalleryDesign | null;
  likeDesign: (id: string) => void;
  unlikeDesign: (id: string) => void;

  // UI state
  setGalleryOpen: (open: boolean) => void;
  setSelectedDesign: (design: GalleryDesign | null) => void;
  setFilter: (filter: FilterOption) => void;
  setSort: (sort: SortOption) => void;

  // Get filtered/sorted designs
  getFilteredDesigns: () => GalleryDesign[];
}

// Mock community designs
const mockCommunityDesigns: GalleryDesign[] = [
  {
    id: 'community_1',
    name: 'Cozy Container Retreat',
    description: 'A minimalist 160 sq ft shipping container home with smart storage solutions.',
    timestamp: Date.now() - 86400000 * 5,
    houseType: 'shipping-container',
    designState: '',
    isShared: true,
    likes: 42,
    isLiked: false,
    author: 'TinyLiving_Fan',
    tags: ['minimal', 'storage', 'eco-friendly'],
    roomCount: 3,
    furnitureCount: 8,
  },
  {
    id: 'community_2',
    name: 'Forest Cabin Escape',
    description: 'Rustic cabin design with large windows for natural light and forest views.',
    timestamp: Date.now() - 86400000 * 3,
    houseType: 'cabin',
    designState: '',
    isShared: true,
    likes: 67,
    isLiked: true,
    author: 'MountainDweller',
    tags: ['rustic', 'windows', 'nature'],
    roomCount: 4,
    furnitureCount: 12,
  },
  {
    id: 'community_3',
    name: 'Bus Life Adventure',
    description: 'Converted school bus with full kitchen, bathroom, and sleeping loft.',
    timestamp: Date.now() - 86400000 * 7,
    houseType: 'school-bus',
    designState: '',
    isShared: true,
    likes: 89,
    isLiked: false,
    author: 'NomadLife',
    tags: ['conversion', 'loft', 'mobile'],
    roomCount: 5,
    furnitureCount: 15,
  },
  {
    id: 'community_4',
    name: 'Studio Container',
    description: 'Perfect home office or art studio with optimized workflow layout.',
    timestamp: Date.now() - 86400000 * 1,
    houseType: 'shipping-container',
    designState: '',
    isShared: true,
    likes: 34,
    isLiked: false,
    author: 'CreativeSpaces',
    tags: ['office', 'studio', 'minimal'],
    roomCount: 2,
    furnitureCount: 6,
  },
  {
    id: 'community_5',
    name: 'A-Frame Cabin',
    description: 'Classic A-frame design with loft bedroom and open living area.',
    timestamp: Date.now() - 86400000 * 10,
    houseType: 'cabin',
    designState: '',
    isShared: true,
    likes: 156,
    isLiked: true,
    author: 'RetroBuilder',
    tags: ['a-frame', 'loft', 'classic'],
    roomCount: 3,
    furnitureCount: 10,
  },
  {
    id: 'community_6',
    name: 'Tiny Family Home',
    description: 'Smart layout for a small family with separate sleeping areas.',
    timestamp: Date.now() - 86400000 * 14,
    houseType: 'cabin',
    designState: '',
    isShared: true,
    likes: 78,
    isLiked: false,
    author: 'FamilyTiny',
    tags: ['family', 'two-bedrooms', 'efficient'],
    roomCount: 5,
    furnitureCount: 14,
  },
  {
    id: 'community_7',
    name: 'Off-Grid Container',
    description: 'Self-contained shipping container with solar and water collection setup.',
    timestamp: Date.now() - 86400000 * 4,
    houseType: 'shipping-container',
    designState: '',
    isShared: true,
    likes: 92,
    isLiked: false,
    author: 'OffGridLiving',
    tags: ['solar', 'water', 'self-sufficient'],
    roomCount: 3,
    furnitureCount: 9,
  },
  {
    id: 'community_8',
    name: 'Skoolie Conversion',
    description: 'Full school bus conversion with Murphy bed and expandable dining.',
    timestamp: Date.now() - 86400000 * 6,
    houseType: 'school-bus',
    designState: '',
    isShared: true,
    likes: 124,
    isLiked: true,
    author: 'BusLifePro',
    tags: ['murphy-bed', 'expandable', 'tiny-kitchen'],
    roomCount: 4,
    furnitureCount: 11,
  },
];

type GalleryStore = GalleryState & GalleryActions;

export const useGalleryStore = create<GalleryStore>()(
  persist(
    (set, get) => ({
      // Initial state
      savedDesigns: [],
      sharedDesigns: mockCommunityDesigns,
      activeFilter: 'all',
      activeSort: 'newest',
      isGalleryOpen: false,
      selectedDesign: null,

      // Save a design to gallery
      saveDesign: (design) => {
        const newDesign: GalleryDesign = {
          ...design,
          id: `gallery_${Date.now()}`,
          timestamp: Date.now(),
          isShared: design.isShared ?? false,
          likes: 0,
        };

        set((state) => ({
          savedDesigns: [newDesign, ...state.savedDesigns],
        }));

        return newDesign.id;
      },

      // Delete a design from gallery
      deleteDesign: (id) => {
        set((state) => ({
          savedDesigns: state.savedDesigns.filter((d) => d.id !== id),
          selectedDesign: state.selectedDesign?.id === id ? null : state.selectedDesign,
        }));
      },

      // Get a specific design
      getDesign: (id) => {
        const state = get();
        return (
          state.savedDesigns.find((d) => d.id === id) ||
          state.sharedDesigns.find((d) => d.id === id) ||
          null
        );
      },

      // Update a design
      updateDesign: (id, updates) => {
        set((state) => ({
          savedDesigns: state.savedDesigns.map((d) =>
            d.id === id ? { ...d, ...updates } : d
          ),
        }));
      },

      // Share a design (moves to community)
      shareDesign: (id) => {
        const state = get();
        const design = state.savedDesigns.find((d) => d.id === id);

        if (!design) return null;

        const sharedDesign: GalleryDesign = {
          ...design,
          isShared: true,
          likes: 0,
          isLiked: false,
          author: 'You',
        };

        set((state) => ({
          savedDesigns: state.savedDesigns.map((d) =>
            d.id === id ? { ...d, isShared: true } : d
          ),
          sharedDesigns: [sharedDesign, ...state.sharedDesigns],
        }));

        return sharedDesign;
      },

      // Like a community design
      likeDesign: (id) => {
        set((state) => ({
          sharedDesigns: state.sharedDesigns.map((d) =>
            d.id === id
              ? { ...d, likes: d.likes + 1, isLiked: true }
              : d
          ),
        }));
      },

      // Unlike a community design
      unlikeDesign: (id) => {
        set((state) => ({
          sharedDesigns: state.sharedDesigns.map((d) =>
            d.id === id
              ? { ...d, likes: Math.max(0, d.likes - 1), isLiked: false }
              : d
          ),
        }));
      },

      // UI state setters
      setGalleryOpen: (open) => set({ isGalleryOpen: open }),
      setSelectedDesign: (design) => set({ selectedDesign: design }),
      setFilter: (filter) => set({ activeFilter: filter }),
      setSort: (sort) => set({ activeSort: sort }),

      // Get filtered and sorted designs
      getFilteredDesigns: () => {
        const state = get();
        let designs: GalleryDesign[];

        // Filter
        switch (state.activeFilter) {
          case 'my-designs':
            designs = state.savedDesigns;
            break;
          case 'community':
            designs = state.sharedDesigns;
            break;
          default:
            designs = [...state.savedDesigns, ...state.sharedDesigns];
        }

        // Sort
        switch (state.activeSort) {
          case 'newest':
            designs.sort((a, b) => b.timestamp - a.timestamp);
            break;
          case 'oldest':
            designs.sort((a, b) => a.timestamp - b.timestamp);
            break;
          case 'likes':
            designs.sort((a, b) => b.likes - a.likes);
            break;
          case 'name':
            designs.sort((a, b) => a.name.localeCompare(b.name));
            break;
        }

        return designs;
      },
    }),
    {
      name: GALLERY_STORAGE_KEY,
      partialize: (state) => ({
        savedDesigns: state.savedDesigns,
        // Don't persist shared designs (they're mock data)
        // Only persist UI state if desired
      }),
    }
  )
);
