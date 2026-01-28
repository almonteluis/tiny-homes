import { useState } from 'react';
import { X, Heart, HeartOff, Calendar, Trash2, Eye, Filter, Grid, List } from 'lucide-react';
import { useGallery } from '../../hooks/useGallery';
import { useGalleryStore, type SortOption, type FilterOption } from '../../stores/galleryStore';
import type { GalleryDesign } from '../../stores/galleryStore';

interface GalleryPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'likes', label: 'Most Liked' },
  { value: 'name', label: 'Name' },
];

const filterOptions: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All Designs' },
  { value: 'my-designs', label: 'My Designs' },
  { value: 'community', label: 'Community' },
];

// Generate a placeholder thumbnail based on house type
function generatePlaceholderThumbnail(houseType: string): string {
  const colors: Record<string, string> = {
    'shipping-container': '#E8DCC8',
    'cabin': '#C8E6C9',
    'school-bus': '#FFCCBC',
  };

  return colors[houseType] || '#E0E0E0';
}

// Mini thumbnail component for grid view
function DesignThumbnail({
  design,
  isSelected,
  onClick,
  onLike,
  onUnlike,
  onDelete,
  isCommunity,
}: {
  design: GalleryDesign;
  isSelected: boolean;
  onClick: () => void;
  onLike?: () => void;
  onUnlike?: () => void;
  onDelete?: () => void;
  isCommunity: boolean;
}) {
  const thumbColor = generatePlaceholderThumbnail(design.houseType);

  return (
    <div
      onClick={onClick}
      className={`
        bg-white/70 rounded-2xl border-2 transition-all duration-200 overflow-hidden cursor-pointer
        ${isSelected ? 'border-accent shadow-lg shadow-accent/20' : 'border-white/40 hover:border-primary/30'}
      `}
    >
      {/* Thumbnail Preview */}
      <div
        className="h-32 w-full relative"
        style={{ backgroundColor: thumbColor }}
      >
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }} />

        {/* House type badge */}
        <div className="absolute top-2 left-2 px-2 py-1 bg-white/80 backdrop-blur-sm rounded-lg text-xs font-sans font-medium text-primary">
          {design.houseType.replace('-', ' ')}
        </div>

        {/* Author badge for community */}
        {isCommunity && design.author && (
          <div className="absolute top-2 right-2 px-2 py-1 bg-primary/80 backdrop-blur-sm rounded-lg text-xs font-sans font-medium text-white">
            {design.author}
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="p-3">
        <h3 className="font-display font-bold text-primary truncate text-sm">
          {design.name}
        </h3>
        {design.description && (
          <p className="text-xs text-gray-500 font-sans mt-1 line-clamp-2">
            {design.description}
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 font-sans">
          <span>{design.roomCount} rooms</span>
          <span>{design.furnitureCount} items</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center gap-2">
            {isCommunity ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  design.isLiked ? onUnlike?.() : onLike?.();
                }}
                className={`
                  flex items-center gap-1 px-2 py-1 rounded-lg transition-colors
                  ${design.isLiked
                    ? 'text-red-500 bg-red-50'
                    : 'text-gray-500 hover:text-red-500 hover:bg-red-50'
                  }
                `}
              >
                {design.isLiked ? <HeartOff size={14} fill="currentColor" /> : <Heart size={14} />}
                <span className="text-xs font-medium">{design.likes}</span>
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete?.();
                }}
                className="flex items-center gap-1 px-2 py-1 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>

          <span className="text-xs text-gray-400 font-sans flex items-center gap-1">
            <Calendar size={12} />
            {new Date(design.timestamp).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
}

export function GalleryPanel({ isOpen, onClose }: GalleryPanelProps) {
  const gallery = useGallery();
  const { selectedDesign } = useGalleryStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [previewMode, setPreviewMode] = useState(false);

  const handleLoadDesign = (design: GalleryDesign) => {
    gallery.loadDesign(design);
    onClose();
  };

  const handleDeleteDesign = (id: string) => {
    if (confirm('Delete this design? This action cannot be undone.')) {
      gallery.deleteDesign(id);
    }
  };

  const handleLike = (id: string) => {
    gallery.likeDesign(id);
  };

  const handleUnlike = (id: string) => {
    gallery.unlikeDesign(id);
  };

  const filteredDesigns = gallery.getFilteredDesigns();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] shadow-xl w-full max-w-5xl max-h-[90vh] mx-4 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-3xl font-display font-bold text-primary">Design Gallery</h2>
              <button
                onClick={onClose}
                className="text-gray-600 hover:text-primary transition-colors text-2xl leading-none p-1"
                aria-label="Close"
              >
                <X size={24} />
              </button>
            </div>

            {/* Filters and Sort */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Tab Filters */}
              <div className="flex bg-white/50 rounded-xl p-1">
                {filterOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => gallery.setFilter(option.value)}
                    className={`
                      px-4 py-2 rounded-lg font-sans font-medium text-sm transition-all
                      ${gallery.activeFilter === option.value
                        ? 'bg-primary text-white shadow-md'
                        : 'text-gray-600 hover:text-primary'
                      }
                    `}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-gray-500" />
                <select
                  value={gallery.activeSort}
                  onChange={(e) => gallery.setSort(e.target.value as SortOption)}
                  className="px-3 py-2 rounded-lg border border-gray-200 bg-white/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex bg-white/50 rounded-lg p-1 ml-auto">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-gray-500'}`}
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-primary text-white' : 'text-gray-500'}`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {filteredDesigns.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                  <Grid size={40} className="text-gray-400" />
                </div>
                <p className="text-xl font-display text-primary mb-2">No designs yet</p>
                <p className="text-gray-500 font-sans">
                  {gallery.activeFilter === 'my-designs'
                    ? 'Save your first design to see it here'
                    : 'Community designs coming soon'}
                </p>
              </div>
            ) : viewMode === 'grid' ? (
              /* Grid View */
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredDesigns.map((design) => (
                  <DesignThumbnail
                    key={design.id}
                    design={design}
                    isSelected={selectedDesign?.id === design.id}
                    onClick={() => {
                      gallery.selectDesign(design);
                      setPreviewMode(true);
                    }}
                    onLike={() => handleLike(design.id)}
                    onUnlike={() => handleUnlike(design.id)}
                    onDelete={!gallery.sharedDesigns.includes(design) ? () => handleDeleteDesign(design.id) : undefined}
                    isCommunity={gallery.sharedDesigns.includes(design)}
                  />
                ))}
              </div>
            ) : (
              /* List View */
              <div className="space-y-3">
                {filteredDesigns.map((design) => (
                  <div
                    key={design.id}
                    onClick={() => {
                      gallery.selectDesign(design);
                      setPreviewMode(true);
                    }}
                    className={`
                      bg-white/70 rounded-xl border-2 p-4 transition-all cursor-pointer flex items-center gap-4
                      ${selectedDesign?.id === design.id ? 'border-accent' : 'border-white/40 hover:border-primary/30'}
                    `}
                  >
                    {/* Thumbnail */}
                    <div
                      className="w-20 h-20 rounded-lg flex-shrink-0"
                      style={{ backgroundColor: generatePlaceholderThumbnail(design.houseType) }}
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold text-primary truncate">
                        {design.name}
                      </h3>
                      {design.description && (
                        <p className="text-sm text-gray-500 font-sans truncate">
                          {design.description}
                        </p>
                      )}
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 font-sans">
                        <span>{design.roomCount} rooms</span>
                        <span>{design.furnitureCount} items</span>
                        {design.author && <span>by {design.author}</span>}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      {gallery.sharedDesigns.includes(design) && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            design.isLiked ? handleUnlike(design.id) : handleLike(design.id);
                          }}
                          className={`
                            p-2 rounded-lg transition-colors
                            ${design.isLiked
                              ? 'text-red-500 bg-red-50'
                              : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                            }
                          `}
                        >
                          {design.isLiked ? <HeartOff size={18} fill="currentColor" /> : <Heart size={18} />}
                          <span className="ml-1 text-sm font-medium">{design.likes}</span>
                        </button>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLoadDesign(design);
                        }}
                        className="px-4 py-2 bg-primary text-white rounded-lg font-sans text-sm hover:bg-primary/90 transition-colors flex items-center gap-2"
                      >
                        <Eye size={16} />
                        Load
                      </button>

                      {!gallery.sharedDesigns.includes(design) && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteDesign(design.id);
                          }}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer with stats */}
          <div className="p-4 border-t border-white/20 bg-white/30">
            <div className="flex items-center justify-between text-sm font-sans text-gray-600">
              <span>
                Showing {filteredDesigns.length} design{filteredDesigns.length !== 1 ? 's' : ''}
              </span>
              <span>
                {gallery.savedDesigns.length} saved • {gallery.sharedDesigns.length} community
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Design Preview Modal */}
      {previewMode && selectedDesign && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] shadow-xl w-full max-w-2xl mx-4 overflow-hidden">
            {/* Preview Header */}
            <div className="p-4 border-b border-white/20 flex items-center justify-between">
              <h3 className="font-display font-bold text-xl text-primary">{selectedDesign.name}</h3>
              <button
                onClick={() => setPreviewMode(false)}
                className="text-gray-600 hover:text-primary transition-colors p-1"
              >
                <X size={24} />
              </button>
            </div>

            {/* Preview Content */}
            <div className="p-6">
              {selectedDesign.description && (
                <p className="font-sans text-gray-600 mb-4">{selectedDesign.description}</p>
              )}

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-primary">{selectedDesign.roomCount}</div>
                  <div className="text-xs font-sans text-gray-500">Rooms</div>
                </div>
                <div className="bg-white/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-primary">{selectedDesign.furnitureCount}</div>
                  <div className="text-xs font-sans text-gray-500">Furniture</div>
                </div>
                <div className="bg-white/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-accent">{selectedDesign.likes}</div>
                  <div className="text-xs font-sans text-gray-500">Likes</div>
                </div>
              </div>

              {/* Tags */}
              {selectedDesign.tags && selectedDesign.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedDesign.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-sans font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* House Type Badge */}
              <div className="flex items-center justify-center py-8">
                <div
                  className="w-48 h-32 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: generatePlaceholderThumbnail(selectedDesign.houseType) }}
                >
                  <span className="font-display font-bold text-primary text-lg capitalize">
                    {selectedDesign.houseType.replace('-', ' ')}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    handleLoadDesign(selectedDesign);
                    setPreviewMode(false);
                  }}
                  className="flex-1 px-6 py-3 bg-primary text-white rounded-xl font-sans font-medium hover:bg-primary/90 transition-colors"
                >
                  Load Design
                </button>

                {gallery.sharedDesigns.includes(selectedDesign) && (
                  <button
                    onClick={() => {
                      selectedDesign.isLiked ? handleUnlike(selectedDesign.id) : handleLike(selectedDesign.id);
                    }}
                    className={`
                      px-6 py-3 rounded-xl font-sans font-medium transition-colors flex items-center gap-2
                      ${selectedDesign.isLiked
                        ? 'bg-red-100 text-red-500 hover:bg-red-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }
                    `}
                  >
                    {selectedDesign.isLiked ? <HeartOff size={18} fill="currentColor" /> : <Heart size={18} />}
                    {selectedDesign.isLiked ? 'Unlike' : 'Like'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
