import { useCallback } from 'react';
import { useDesignStore } from '../stores/designStore';
import { useGalleryStore, type GalleryDesign } from '../stores/galleryStore';
import { serializeDesignState } from '../utils/persistence';
import { generateShareableUrl, generateShareableText, getSocialShareUrls, copyToClipboard } from '../utils/exportUtils';

export interface UseGalleryReturn {
  // State
  savedDesigns: GalleryDesign[];
  sharedDesigns: GalleryDesign[];
  isGalleryOpen: boolean;
  selectedDesign: GalleryDesign | null;
  activeFilter: string;
  activeSort: string;

  // Actions
  openGallery: () => void;
  closeGallery: () => void;
  saveCurrentDesign: (name: string, description?: string, thumbnail?: string) => string;
  deleteDesign: (id: string) => void;
  loadDesign: (design: GalleryDesign) => void;
  likeDesign: (id: string) => void;
  unlikeDesign: (id: string) => void;
  shareDesign: (id: string) => { url: string; text: string };
  copyShareUrl: (url: string) => Promise<boolean>;
  getFilteredDesigns: () => GalleryDesign[];
  setFilter: (filter: string) => void;
  setSort: (sort: string) => void;
  selectDesign: (design: GalleryDesign | null) => void;
}

export function useGallery(): UseGalleryReturn {
  const designStore = useDesignStore();
  const galleryStore = useGalleryStore();

  const saveCurrentDesign = useCallback((
    name: string,
    description?: string,
    thumbnail?: string
  ): string => {
    const snapshot = designStore.getSnapshot();
    const serialized = serializeDesignState(snapshot);

    // Compress for storage
    const designState = JSON.stringify(serialized);

    return galleryStore.saveDesign({
      name,
      description,
      houseType: snapshot.houseType,
      thumbnail,
      designState,
      roomCount: snapshot.rooms.length,
      furnitureCount: snapshot.furniture.length,
      likes: 0,
      isShared: false,
    });
  }, [designStore, galleryStore]);

  const deleteDesign = useCallback((id: string) => {
    galleryStore.deleteDesign(id);
  }, [galleryStore]);

  const loadDesign = useCallback((design: GalleryDesign) => {
    try {
      const parsed = JSON.parse(design.designState);
      designStore.restoreSnapshot(parsed);
    } catch (error) {
      console.error('Failed to load design:', error);
    }
  }, [designStore]);

  const likeDesign = useCallback((id: string) => {
    galleryStore.likeDesign(id);
  }, [galleryStore]);

  const unlikeDesign = useCallback((id: string) => {
    galleryStore.unlikeDesign(id);
  }, [galleryStore]);

  const shareDesign = useCallback((id: string) => {
    const design = galleryStore.getDesign(id);
    if (!design) {
      throw new Error('Design not found');
    }

    // Parse the design state to create shareable URL
    try {
      const parsed = JSON.parse(design.designState);
      const url = generateShareableUrl(parsed);
      const text = generateShareableText(
        design.name,
        design.houseType,
        design.roomCount,
        design.furnitureCount
      );

      return { url, text };
    } catch (error) {
      console.error('Failed to create share:', error);
      throw new Error('Failed to create shareable link');
    }
  }, [galleryStore]);

  const copyShareUrl = useCallback(async (url: string): Promise<boolean> => {
    return copyToClipboard(url);
  }, []);

  return {
    // State
    savedDesigns: galleryStore.savedDesigns,
    sharedDesigns: galleryStore.sharedDesigns,
    isGalleryOpen: galleryStore.isGalleryOpen,
    selectedDesign: galleryStore.selectedDesign,
    activeFilter: galleryStore.activeFilter,
    activeSort: galleryStore.activeSort,

    // Actions
    openGallery: () => galleryStore.setGalleryOpen(true),
    closeGallery: () => galleryStore.setGalleryOpen(false),
    saveCurrentDesign,
    deleteDesign,
    loadDesign,
    likeDesign,
    unlikeDesign,
    shareDesign,
    copyShareUrl,
    getFilteredDesigns: () => galleryStore.getFilteredDesigns(),
    setFilter: (filter) => galleryStore.setFilter(filter as any),
    setSort: (sort) => galleryStore.setSort(sort as any),
    selectDesign: (design) => galleryStore.setSelectedDesign(design),
  };
}

export { getSocialShareUrls };
