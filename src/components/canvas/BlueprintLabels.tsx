import { Html } from '@react-three/drei';
import { useDesignStore } from '../../stores/designStore';
import { useMemo } from 'react';

// Approximate label size in 3D world units for collision detection
// Increased to account for visual label size including padding
const LABEL_WIDTH = 4;
const LABEL_HEIGHT = 2.5;

interface LabelPosition {
    roomId: string;
    x: number;
    y: number;
    width: number;
    height: number;
}

function checkCollision(a: LabelPosition, b: LabelPosition): boolean {
    const dx = Math.abs(a.x - b.x);
    const dy = Math.abs(a.y - b.y);
    return dx < (a.width + b.width) / 2 + 0.5 && dy < (a.height + b.height) / 2 + 0.5;
}

function resolveCollision(
    positions: LabelPosition[],
    index: number
): void {
    const current = positions[index];
    let maxIterations = 20;
    let iteration = 0;

    while (iteration < maxIterations) {
        let hasCollision = false;

        for (let i = 0; i < positions.length; i++) {
            if (i === index) continue;

            const other = positions[i];
            if (checkCollision(current, other)) {
                hasCollision = true;

                // Calculate direction from other to current
                const dx = current.x - other.x;
                const dy = current.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy) || 1;

                // Push current label away from the colliding label
                const pushStrength = 1.2;
                current.x += (dx / distance) * pushStrength;
                current.y += (dy / distance) * pushStrength;
            }
        }

        if (!hasCollision) break;
        iteration++;
    }
}

export function BlueprintLabels() {
    const { rooms, gridWidth, gridHeight } = useDesignStore();

    // Calculate grid center for offset calculations
    const gridCenter = useMemo(() => ({
        x: gridWidth / 2,
        y: gridHeight / 2
    }), [gridWidth, gridHeight]);

    // Calculate all label positions with collision resolution
    const labelPositions = useMemo(() => {
        const positions: LabelPosition[] = [];

        // First pass: calculate initial positions using bounding boxes
        for (const room of rooms) {
            if (room.cells.length === 0) continue;

            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            room.cells.forEach((key) => {
                const [x, y] = key.split(',').map(Number);
                minX = Math.min(minX, x);
                maxX = Math.max(maxX, x);
                minY = Math.min(minY, y);
                maxY = Math.max(maxY, y);
            });

            // Start with bounding box center
            const centerX = (minX + maxX) / 2 + 0.5;
            const centerY = (minY + maxY) / 2 + 0.5;

            positions.push({
                roomId: room.id,
                x: centerX,
                y: centerY,
                width: LABEL_WIDTH,
                height: LABEL_HEIGHT
            });
        }

        // Second pass: resolve collisions by pushing labels apart
        for (let i = 0; i < positions.length; i++) {
            resolveCollision(positions, i);
        }

        return positions;
    }, [rooms, gridCenter]);

    return (
        <group>
            {rooms.map((room) => {
                if (room.cells.length === 0) return null;

                const labelPos = labelPositions.find(p => p.roomId === room.id);
                if (!labelPos) return null;

                const displayName = room.label || "ROOM";
                const isSmallRoom = room.area < 15;
                const isLargeRoom = room.area > 50;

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
                        position={[labelPos.x, 0.5, labelPos.y]}
                        zIndexRange={[50, 0]}
                        style={{ pointerEvents: 'none' }}
                        center
                    >
                        <div className="flex flex-col items-center opacity-90 select-none">
                            <div className={dotClass} />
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
