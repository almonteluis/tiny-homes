import { useDesignStore } from '../../stores/designStore';
import { MAX_FLOORS } from '../../types';
import { Plus, Trash2, Building2 } from 'lucide-react';
import { useState } from 'react';

interface FloorSelectorProps {
  className?: string;
}

export function FloorSelector({ className = '' }: FloorSelectorProps) {
  const { floors, currentFloorIndex, setCurrentFloor, addFloor, removeFloor, renameFloor } = useDesignStore();
  const [isEditing, setIsEditing] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  const canAddFloor = floors.length < MAX_FLOORS;
  const canRemoveFloor = floors.length > 1;

  const handleAddFloor = () => {
    addFloor();
    // Switch to the new floor
    setTimeout(() => {
      setCurrentFloor(floors.length);
    }, 0);
  };

  const handleRemoveFloor = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Remove ${floors[index].name}? All items on this floor will be deleted.`)) {
      removeFloor(index);
    }
  };

  const handleStartEdit = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(index);
    setEditValue(floors[index].name);
  };

  const handleSaveEdit = (index: number) => {
    if (editValue.trim()) {
      renameFloor(index, editValue.trim());
    }
    setIsEditing(null);
    setEditValue('');
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit(index);
    } else if (e.key === 'Escape') {
      setIsEditing(null);
      setEditValue('');
    }
  };

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {/* Timeline track */}
      <div className="relative flex items-center gap-0 px-2 py-1">
        {/* Background line */}
        <div className="absolute left-2 right-2 top-1/2 -translate-y-1/2 h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 rounded-full" />

        {/* Floor nodes */}
        {floors.map((floor, index) => (
          <div key={floor.id} className="relative flex flex-col items-center gap-1.5">
            {/* Floor button */}
            <div className="relative group/floor">
              {/* Outer ring - animates when active */}
              <div
                className={`absolute -inset-1 rounded-full transition-all duration-300 ${
                  index === currentFloorIndex
                    ? 'bg-accent/20 scale-125'
                    : 'bg-transparent group-hover/floor:bg-primary/10'
                }`}
              />

              {/* Floor number button */}
              <button
                onClick={() => setCurrentFloor(index)}
                className={`relative w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm font-bold transition-all duration-300 ${
                  index === currentFloorIndex
                    ? 'bg-gradient-to-br from-accent to-accent/80 text-white shadow-lg shadow-accent/30 scale-110'
                    : 'bg-surface/90 text-gray-600 border-2 border-white/50 hover:border-accent/50 hover:scale-105'
                }`}
                aria-label={`Switch to ${floor.name}`}
                aria-current={index === currentFloorIndex ? 'true' : undefined}
              >
                {index + 1}
              </button>

              {/* Remove button */}
              {canRemoveFloor && floors.length > 1 && (
                <button
                  onClick={(e) => handleRemoveFloor(index, e)}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/floor:opacity-100 transition-opacity hover:bg-red-600 shadow-md"
                  aria-label={`Remove ${floor.name}`}
                >
                  <Trash2 size={10} strokeWidth={2.5} />
                </button>
              )}

              {/* Edit button */}
              <button
                onClick={(e) => handleStartEdit(index, e)}
                className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-white/90 text-gray-500 rounded-full flex items-center justify-center opacity-0 group-hover/floor:opacity-100 transition-opacity hover:bg-gray-100 shadow-md text-[8px] font-mono"
                aria-label={`Rename ${floor.name}`}
              >
                ✎
              </button>
            </div>

            {/* Floor name - editable or static */}
            {isEditing === index ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={() => handleSaveEdit(index)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-20 text-[10px] font-mono text-center bg-white border-2 border-accent rounded px-1 py-0.5 focus:outline-none focus:ring-2 focus:ring-accent/30"
                autoFocus
              />
            ) : (
              <div className="text-[10px] font-mono text-gray-600 max-w-20 truncate px-1" title={floor.name}>
                {floor.name}
              </div>
            )}

            {/* Floor indicator dot - shows if floor has content */}
            {(floor.rooms.length > 0 || floor.furniture.length > 0) && (
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            )}
          </div>
        ))}

        {/* Add floor button */}
        {canAddFloor && (
          <button
            onClick={handleAddFloor}
            className="relative ml-1 w-8 h-8 rounded-full flex items-center justify-center bg-white/80 border-2 border-dashed border-primary/40 text-primary/60 hover:border-accent hover:text-accent hover:bg-accent/10 transition-all duration-300 hover:scale-110 group/add"
            aria-label="Add new floor"
            title={`Add floor ${floors.length + 1}`}
          >
            <Plus size={14} strokeWidth={2.5} className="group-hover/add:rotate-90 transition-transform duration-300" />
          </button>
        )}
      </div>

      {/* Floor count badge */}
      <div className="ml-2 flex items-center gap-1 px-2 py-0.5 bg-primary/5 rounded-full">
        <Building2 size={10} className="text-primary/60" />
        <span className="text-[10px] font-mono text-primary/60">
          {floors.length}/{MAX_FLOORS}
        </span>
      </div>
    </div>
  );
}
