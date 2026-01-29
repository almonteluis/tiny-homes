import { memo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bed, Bath, ChefHat, XCircle } from 'lucide-react';
import type { RoomType } from '../../types';
import { useDesignStore } from '../../stores/designStore';
import { useRoomTypeSelectorStore } from '../../stores/roomTypeSelectorStore';

const ROOM_TYPES: Array<{
  type: RoomType;
  label: string;
  icon: typeof Bed;
  description: string;
  color: string;
  gradient: string;
}> = [
  {
    type: 'bedroom',
    label: 'Bedroom',
    icon: Bed,
    description: 'A cozy place to sleep',
    color: 'bg-blue-500',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    type: 'bathroom',
    label: 'Bathroom',
    icon: Bath,
    description: 'Essential facilities',
    color: 'bg-cyan-500',
    gradient: 'from-cyan-500 to-teal-600',
  },
  {
    type: 'kitchen',
    label: 'Kitchen',
    icon: ChefHat,
    description: 'Cook and prepare meals',
    color: 'bg-orange-500',
    gradient: 'from-orange-500 to-amber-600',
  },
];

const triggerHaptic = (type: 'light' | 'medium' = 'light') => {
  if ('vibrate' in navigator) {
    const duration = type === 'light' ? 5 : 15;
    navigator.vibrate(duration);
  }
};

export const RoomTypeSelector = memo(function RoomTypeSelector() {
  const { isOpen, roomId, roomCenter, closeSelector } = useRoomTypeSelectorStore();
  const { setRoomType, canAddRoomType, hasCreatedFirstRoom, markFirstRoomCreated } = useDesignStore();
  const [showFirstRoomToast, setShowFirstRoomToast] = useState(false);

  const handleSelectRoomType = useCallback(
    (roomType: RoomType) => {
      if (!canAddRoomType(roomType) || !roomId) {
        triggerHaptic('medium');
        return;
      }

      triggerHaptic('light');
      setRoomType(roomId, roomType);

      // Show first room toast if applicable
      if (!hasCreatedFirstRoom) {
        setShowFirstRoomToast(true);
        markFirstRoomCreated();
        setTimeout(() => setShowFirstRoomToast(false), 4000);
      }

      setTimeout(() => closeSelector(), 300);
    },
    [roomId, canAddRoomType, setRoomType, hasCreatedFirstRoom, markFirstRoomCreated, closeSelector]
  );

  const handleClose = useCallback(() => {
    triggerHaptic('light');
    closeSelector();
  }, [closeSelector]);

  // Get room type counts
  const kitchenCount = useDesignStore((s) => s.getRoomTypeCount('kitchen'));
  const bathroomCount = useDesignStore((s) => s.getRoomTypeCount('bathroom'));

  if (!isOpen || !roomId || !roomCenter) return null;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
        onClick={handleClose}
      />

      {/* First Room Toast Notification */}
      <AnimatePresence>
        {showFirstRoomToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[60]"
          >
            <div className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full shadow-xl flex items-center gap-3">
              <Bed size={20} className="animate-bounce" />
              <div>
                <span className="font-bold">First Room Created!</span>
                <span className="ml-2 text-white/80">Now choose the room type</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal positioned on the side near the room */}
      <div className="fixed inset-0 flex items-center justify-start z-50 p-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -50, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="pointer-events-auto w-full max-w-xs"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative overflow-hidden bg-[#F8F6F1]/95 backdrop-blur-md border border-white/50 rounded-[2rem] shadow-2xl">
            {/* Decorative gradient header */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-purple-400/20 to-pink-500/10" />

            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors z-10"
              aria-label="Close"
            >
              <X size={16} className="text-primary/50" />
            </button>

            {/* Header */}
            <div className="relative p-6 pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                  <ChefHat size={24} className="text-white" />
                </div>
                <div>
                  <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-primary/40">
                    Room Created
                  </span>
                  <h2 className="text-lg font-display font-semibold text-primary">
                    What type of room?
                  </h2>
                </div>
              </div>
              <p className="text-xs text-primary/60 mt-2">
                Select the type of room you created. Only one kitchen and bathroom allowed.
              </p>
            </div>

            {/* Room Type Options */}
            <div className="relative px-4 pb-6 space-y-3">
              {ROOM_TYPES.map((roomType) => {
                const Icon = roomType.icon;
                const isDisabled =
                  (roomType.type === 'kitchen' && kitchenCount >= 1) ||
                  (roomType.type === 'bathroom' && bathroomCount >= 1);
                const existingCount =
                  roomType.type === 'kitchen'
                    ? kitchenCount
                    : roomType.type === 'bathroom'
                      ? bathroomCount
                      : 0;

                return (
                  <motion.button
                    key={roomType.type}
                    onClick={() => handleSelectRoomType(roomType.type)}
                    disabled={isDisabled}
                    whileHover={!isDisabled ? { scale: 1.02 } : {}}
                    whileTap={!isDisabled ? { scale: 0.98 } : {}}
                    className={`
                      relative w-full p-4 rounded-2xl border-2 transition-all duration-200
                      ${isDisabled
                        ? 'bg-gray-100/50 border-gray-200 opacity-60 cursor-not-allowed'
                        : 'bg-white/80 border-primary/10 hover:border-primary/30 hover:shadow-lg'
                      }
                    `}
                  >
                    {/* Limit warning overlay */}
                    {isDisabled && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/10 rounded-2xl">
                        <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
                          <XCircle size={16} />
                          <span>Limit reached</span>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${roomType.gradient} flex items-center justify-center shadow-md ${isDisabled ? 'opacity-50' : ''}`}
                      >
                        <Icon size={22} className="text-white" />
                      </div>

                      {/* Info */}
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-primary">{roomType.label}</h3>
                          {(roomType.type === 'kitchen' || roomType.type === 'bathroom') && (
                            <span className="text-[9px] font-mono bg-primary/10 text-primary/60 px-2 py-0.5 rounded-full">
                              {existingCount}/1
                            </span>
                          )}
                        </div>
                        <p className={`text-xs ${isDisabled ? 'text-primary/30' : 'text-primary/50'}`}>
                          {roomType.description}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Footer note */}
            <div className="px-6 pb-4 pt-2 border-t border-primary/10">
              <p className="text-[10px] text-primary/40 text-center">
                Multiple bedrooms allowed • Kitchen & Bathroom limited to 1 each
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
});
