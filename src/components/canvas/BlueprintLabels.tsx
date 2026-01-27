import { Html } from '@react-three/drei';
import { useDesignStore } from '../../stores/designStore';
import { useMemo } from 'react';

export function BlueprintLabels() {
    const { rooms, gridWidth, gridHeight } = useDesignStore();

    // Calculate grid center for offset calculations
    const gridCenter = useMemo(() => ({
        x: gridWidth / 2,
        y: gridHeight / 2
    }), [gridWidth, gridHeight]);

    return (
        <group>
            {rooms.map((room) => {
                if (room.cells.length === 0) return null;

                // Calculate bounding box for more stable positioning
                let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
                room.cells.forEach((key) => {
                    const [x, y] = key.split(',').map(Number);
                    minX = Math.min(minX, x);
                    maxX = Math.max(maxX, x);
                    minY = Math.min(minY, y);
                    maxY = Math.max(maxY, y);
                });

                // Center of bounding box
                const centerX = (minX + maxX) / 2 + 0.5;
                const centerY = (minY + maxY) / 2 + 0.5;

                // Calculate smart offset based on room position relative to grid center
                // This pushes labels away from each other towards the edges of their rooms
                const offsetStrength = 0.25;
                const offsetX = (centerX - gridCenter.x) * offsetStrength;
                const offsetY = (centerY - gridCenter.y) * offsetStrength;

                // Clamp offset to room bounds (don't push label outside room)
                const roomHalfWidth = (maxX - minX + 1) / 2;
                const roomHalfHeight = (maxY - minY + 1) / 2;
                const clampedOffsetX = Math.max(-roomHalfWidth * 0.4, Math.min(roomHalfWidth * 0.4, offsetX));
                const clampedOffsetY = Math.max(-roomHalfHeight * 0.4, Math.min(roomHalfHeight * 0.4, offsetY));

                const finalX = centerX + clampedOffsetX;
                const finalY = centerY + clampedOffsetY;

                const displayName = room.label || "ROOM";

                // Scale label size based on room area for better proportion
                const roomArea = room.area;
                const isSmallRoom = roomArea < 15;
                const isLargeRoom = roomArea > 50;

                const dotClass = isSmallRoom
                    ? "w-1 h-1 mb-1 bg-white rounded-full shadow-[0_0_4px_black]"
                    : "w-1.5 h-1.5 mb-1.5 bg-white rounded-full shadow-[0_0_4px_black]";

                const nameClass = "font-mono font-bold text-white tracking-widest uppercase drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] " +
                    (isSmallRoom ? "text-[10px]" : isLargeRoom ? "text-sm" : "text-xs");

                const dividerClass = isSmallRoom
                    ? "h-px bg-white/50 my-0.5"
                    : "h-px bg-white/50 my-1";

                const areaClass = "font-mono text-white/80 drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] " +
                    (isSmallRoom ? "text-[8px]" : "text-[10px]");

                return (
                    <Html
                        key={room.id}
                        position={[finalX, 0.5, finalY]}
                        zIndexRange={[50, 0]}
                        style={{ pointerEvents: 'none' }}
                        center
                    >
                        <div className="flex flex-col items-center opacity-90 select-none">
                            {/* Technical Crosshair/Dot */}
                            <div className={dotClass} />

                            {/* Label Container */}
                            <div className="flex flex-col items-center text-center">
                                <span className={nameClass}>
                                    {displayName}
                                </span>
                                <div className={dividerClass} />
                                <span className={areaClass}>
                                    {room.area} FT²
                                </span>
                            </div>
                        </div>
                    </Html>
                );
            })}
        </group>
    );
}
