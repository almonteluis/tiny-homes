import { useState, useMemo } from 'react';
import { X, Heart, Calendar, Trash2, Eye, Filter, Grid, List, Search, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGallery } from '../../hooks/useGallery';
import { useGalleryStore, type SortOption, type FilterOption } from '../../stores/galleryStore';
import type { GalleryDesign } from '../../stores/galleryStore';

interface GalleryPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const sortOptions: { value: SortOption; label: string; icon: string }[] = [
  { value: 'newest', label: 'Newest', icon: 'clock' },
  { value: 'oldest', label: 'Oldest', icon: 'history' },
  { value: 'likes', label: 'Most Liked', icon: 'heart' },
  { value: 'name', label: 'Name', icon: 'type' },
];

const filterOptions: { value: FilterOption; label: string; icon: string }[] = [
  { value: 'all', label: 'All Designs', icon: 'grid' },
  { value: 'my-designs', label: 'My Designs', icon: 'user' },
  { value: 'community', label: 'Community', icon: 'users' },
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

// Improved design thumbnail card
function DesignThumbnail({
  design,
  isSelected,
  onClick,
  onLike,
  onUnlike,
  onDelete,
  isCommunity,
  index,
}: {
  design: GalleryDesign;
  isSelected: boolean;
  onClick: () => void;
  onLike?: () => void;
  onUnlike?: () => void;
  onDelete?: () => void;
  isCommunity: boolean;
  index: number;
}) {
  const thumbColor = generatePlaceholderThumbnail(design.houseType);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className={`
        bg-white/80 rounded-2xl border-2 transition-all duration-300 overflow-hidden cursor-pointer
        ${isSelected ? 'border-accent shadow-xl shadow-accent/20' : 'border-white/40 hover:border-primary/30 hover:shadow-lg'}
      `}
    >
      {/* Thumbnail Preview */}
      <div className="h-36 w-full relative" style={{ backgroundColor: thumbColor }}>
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* House type badge */}
        <div className="absolute top-2 left-2 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-sans font-semibold text-primary shadow-sm">
          {design.houseType.replace('-', ' ')}
        </div>

        {/* Author badge for community */}
        {isCommunity && design.author && (
          <div className="absolute top-2 right-2 px-2.5 py-1 bg-primary/90 backdrop-blur-sm rounded-lg text-xs font-sans font-semibold text-white shadow-sm flex items-center gap-1">
            <Sparkles size={12} />
            {design.author}
          </div>
        )}

        {/* Stats overlay on hover */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between opacity-0 hover:opacity-100 transition-opacity">
          <span className="px-2 py-1 bg-black/50 backdrop-blur-sm rounded-lg text-[10px] text-white font-medium">
            {design.roomCount} rooms
          </span>
          <span className="px-2 py-1 bg-black/50 backdrop-blur-sm rounded-lg text-[10px] text-white font-medium">
            {design.furnitureCount} items
          </span>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-4">
        <h3 className="font-display font-bold text-primary truncate text-base mb-1">
          {design.name}
        </h3>
        {design.description && (
          <p className="text-sm text-text-muted font-sans mt-1 line-clamp-2 leading-relaxed">
            {design.description}
          </p>
        )}

        {/* Quick stats */}
        <div className="flex items-center gap-3 mt-3 text-xs text-text-muted font-sans">
          <span className="flex items-center gap-1">
            <Grid size={12} />
            {design.roomCount} rooms
          </span>
          <span className="flex items-center gap-1">
            <Sparkles size={12} />
            {design.furnitureCount} items
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-primary/10">
          <div className="flex items-center gap-2">
            {isCommunity ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  design.isLiked ? onUnlike?.() : onLike?.();
                }}
                className={`
                  flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all
                  ${design.isLiked
                    ? 'text-red-500 bg-red-50 shadow-sm'
                    : 'text-text-muted hover:text-red-500 hover:bg-red-50'
                  }
                `}
              >
                <Heart size={14} fill={design.isLiked ? 'currentColor' : 'none'} />
                <span className="text-xs font-medium">{design.likes}</span>
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete?.();
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-text-muted hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>

          <span className="text-xs text-text-muted/60 font-sans flex items-center gap-1">
            <Calendar size={12} />
            {new Date(design.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function GalleryPanel({ isOpen, onClose }: GalleryPanelProps) {
  const gallery = useGallery();
  const { selectedDesign } = useGalleryStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [previewMode, setPreviewMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDesigns = useMemo(() => {
    const designs = gallery.getFilteredDesigns();
    if (!searchQuery) return designs;
    return designs.filter(d =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [gallery, searchQuery]);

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

  if (!isOpen) return null;

  const designCount = filteredDesigns.length;
  const savedCount = gallery.savedDesigns.length;
  const communityCount = gallery.sharedDesigns.length;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="pointer-events-auto w-full max-w-6xl max-h-[90vh] mx-4 flex flex-col"
        >
          <div className="bg-surface/95 backdrop-blur-md border-2 border-white/50 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-6 border-b border-white/20">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Grid size={24} className="text-primary" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-display font-bold text-primary">Design Gallery</h2>
                    <p className="text-sm text-text-muted">
                      {savedCount} saved • {communityCount} from community
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-xl bg-primary/5 hover:bg-primary/10 flex items-center justify-center transition-all hover:scale-105"
                  aria-label="Close"
                >
                  <X size={22} className="text-text-muted" />
                </button>
              </div>

              {/* Search bar */}
              <div className="relative mb-4">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search your designs..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-primary/20 bg-white/50 focus:outline-none focus:ring-2 focus:ring-primary/30 font-sans text-sm"
                />
              </div>

              {/* Filters and View Controls */}
              <div className="flex flex-wrap items-center gap-4">
                {/* Tab Filters */}
                <div className="flex bg-white/50 rounded-xl p-1.5">
                  {filterOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => gallery.setFilter(option.value)}
                      className={`
                        px-4 py-2 rounded-lg font-sans font-semibold text-sm transition-all flex items-center gap-2
                        ${gallery.activeFilter === option.value
                          ? 'bg-primary text-white shadow-md'
                          : 'text-text-muted hover:text-primary hover:bg-white/50'
                        }
                      `}
                    >
                      {option.icon === 'grid' && <Grid size={16} />}
                      {option.icon === 'user' && <span className="text-lg">👤</span>}
                      {option.icon === 'users' && <span className="text-lg">👥</span>}
                      {option.label}
                    </button>
                  ))}
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2">
                  <Filter size={16} className="text-text-muted/40" />
                  <select
                    value={gallery.activeSort}
                    onChange={(e) => gallery.setSort(e.target.value as SortOption)}
                    className="px-3 py-2.5 rounded-xl border border-primary/20 bg-white/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 appearance-none pr-8 cursor-pointer"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* View Mode Toggle */}
                <div className="flex bg-white/50 rounded-xl p-1.5 ml-auto">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-primary text-white shadow-sm' : 'text-text-muted hover:bg-white/50'}`}
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-primary text-white shadow-sm' : 'text-text-muted hover:bg-white/50'}`}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {designCount === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/5 flex items-center justify-center">
                    <Grid size={40} className="text-primary/20" />
                  </div>
                  <h3 className="text-xl font-display text-primary mb-2">No designs yet</h3>
                  <p className="text-text-muted font-sans max-w-md mx-auto">
                    {gallery.activeFilter === 'my-designs'
                      ? 'Create and save your first tiny house design to see it here!'
                      : 'Community designs will appear here once shared'}
                  </p>
                  {gallery.activeFilter === 'my-designs' && (
                    <button
                      onClick={onClose}
                      className="mt-6 px-6 py-3 bg-primary text-white rounded-xl font-sans font-semibold hover:bg-primary/90 transition-all"
                    >
                      Create Your First Design
                    </button>
                  )}
                </motion.div>
              ) : viewMode === 'grid' ? (
                /* Grid View */
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                  {filteredDesigns.map((design: GalleryDesign, index: number) => (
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
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                /* List View */
                <div className="space-y-3">
                  {filteredDesigns.map((design: GalleryDesign, index: number) => (
                    <motion.div
                      key={design.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => {
                        gallery.selectDesign(design);
                        setPreviewMode(true);
                      }}
                      className={`
                        bg-white/80 rounded-2xl border-2 p-4 transition-all cursor-pointer flex items-center gap-4
                        ${selectedDesign?.id === design.id ? 'border-accent shadow-lg' : 'border-white/40 hover:border-primary/30 hover:shadow-md'}
                      `}
                    >
                      {/* Thumbnail */}
                      <div
                        className="w-24 h-24 rounded-xl flex-shrink-0 shadow-inner"
                        style={{ backgroundColor: generatePlaceholderThumbnail(design.houseType) }}
                      >
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl opacity-30">
                            {design.houseType === 'shipping-container' ? '📦' :
                             design.houseType === 'cabin' ? '🏕️' :
                             design.houseType === 'school-bus' ? '🚌' : '🏠'}
                          </span>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-bold text-primary truncate text-lg">
                          {design.name}
                        </h3>
                        {design.description && (
                          <p className="text-sm text-text-muted font-sans truncate">
                            {design.description}
                          </p>
                        )}
                        <div className="flex items-center gap-4 mt-2 text-xs text-text-muted font-sans">
                          <span>{design.roomCount} rooms</span>
                          <span>{design.furnitureCount} items</span>
                          {design.author && <span>by {design.author}</span>}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-3">
                        {gallery.sharedDesigns.includes(design) && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              design.isLiked ? handleUnlike(design.id) : handleLike(design.id);
                            }}
                            className={`
                              p-2.5 rounded-xl transition-all
                              ${design.isLiked
                                ? 'text-red-500 bg-red-50'
                                : 'text-text-muted hover:text-red-500 hover:bg-red-50'
                              }
                            `}
                          >
                            <Heart size={18} fill={design.isLiked ? 'currentColor' : 'none'} />
                          </button>
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLoadDesign(design);
                          }}
                          className="px-4 py-2.5 bg-primary text-white rounded-xl font-sans font-semibold hover:bg-primary/90 transition-all flex items-center gap-2"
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
                            className="p-2.5 text-text-muted hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer with stats */}
            <div className="p-4 border-t border-white/20 bg-white/30">
              <div className="flex items-center justify-between text-sm font-sans">
                <span className="text-text-muted">
                  Showing <span className="font-bold text-primary">{designCount}</span> design{designCount !== 1 ? 's' : ''}
                </span>
                <span className="text-text-muted/60">
                  {savedCount} saved • {communityCount} community
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Design Preview Modal */}
      <AnimatePresence>
        {previewMode && selectedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setPreviewMode(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface/95 backdrop-blur-md border-2 border-white/50 rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden"
            >
              {/* Preview Header */}
              <div className="p-6 border-b border-white/20 flex items-center justify-between">
                <h3 className="font-display font-bold text-2xl text-primary">{selectedDesign.name}</h3>
                <button
                  onClick={() => setPreviewMode(false)}
                  className="w-10 h-10 rounded-xl bg-primary/5 hover:bg-primary/10 flex items-center justify-center transition-all"
                >
                  <X size={22} className="text-text-muted" />
                </button>
              </div>

              {/* Preview Content */}
              <div className="p-6">
                {selectedDesign.description && (
                  <p className="font-sans text-text-muted mb-6 text-lg">{selectedDesign.description}</p>
                )}

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-white/50 rounded-2xl p-5 text-center border border-primary/10">
                    <div className="text-3xl font-display font-bold text-primary">{selectedDesign.roomCount}</div>
                    <div className="text-sm font-sans text-text-muted">Rooms</div>
                  </div>
                  <div className="bg-white/50 rounded-2xl p-5 text-center border border-primary/10">
                    <div className="text-3xl font-display font-bold text-primary">{selectedDesign.furnitureCount}</div>
                    <div className="text-sm font-sans text-text-muted">Furniture</div>
                  </div>
                  <div className="bg-white/50 rounded-2xl p-5 text-center border border-accent/10">
                    <div className="text-3xl font-display font-bold text-accent">{selectedDesign.likes}</div>
                    <div className="text-sm font-sans text-text-muted">Likes</div>
                  </div>
                </div>

                {/* Tags */}
                {selectedDesign.tags && selectedDesign.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedDesign.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-sans font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* House Type Badge */}
                <div className="flex items-center justify-center py-10">
                  <div
                    className="w-56 h-36 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: generatePlaceholderThumbnail(selectedDesign.houseType) }}
                  >
                    <span className="font-display font-bold text-primary text-xl capitalize">
                      {selectedDesign.houseType.replace('-', ' ')}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      handleLoadDesign(selectedDesign);
                      setPreviewMode(false);
                    }}
                    className="flex-1 px-6 py-4 bg-primary text-white rounded-2xl font-sans font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                  >
                    <Eye size={20} />
                    Load Design
                  </button>

                  {gallery.sharedDesigns.includes(selectedDesign) && (
                    <button
                      onClick={() => {
                        selectedDesign.isLiked ? handleUnlike(selectedDesign.id) : handleLike(selectedDesign.id);
                      }}
                      className={`
                        px-6 py-4 rounded-2xl font-sans font-semibold transition-all flex items-center justify-center gap-2
                        ${selectedDesign.isLiked
                          ? 'bg-red-100 text-red-500 hover:bg-red-200'
                          : 'bg-primary/10 text-text-muted hover:bg-primary/20'
                        }
                      `}
                    >
                      <Heart size={20} fill={selectedDesign.isLiked ? 'currentColor' : 'none'} />
                      {selectedDesign.isLiked ? 'Unlike' : 'Like'}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
