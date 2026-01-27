import { Html } from '@react-three/drei';
import { useDesignStore } from '../../stores/designStore';
import { useMemo } from 'react';

// Approximate label size in 3D world units for collision detection
const LABEL_WIDTH = 2;
const LABEL_HEIGHT = 1.8;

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
    return dx < (a.width + b.width) / 2 + 0.3 && dy < (a.height + b.height) / 2 + 0.3;
}

function resolveCollision(
    positions: LabelPosition[],
    index: number
): void {
    const current = positions[index];
    let maxIterations = 30;
    let iteration = 0;

    while (iteration < maxIterations) {
        let hasCollision = false;

        for (let i = 0; i < positions.length; i++) {
            if (i === index) continue;

            const other = positions[i];
            if (checkCollision(current, other)) {
                hasCollision = true;

                const dx = current.x - other.x;
                const dy = current.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy) || 1;

                const pushStrength = 0.3;
                current.x += (dx / distance) * pushStrength;
                current.y += (dy / distance) * pushStrength;
            }
        }

        if (!hasCollision) break;
        iteration++;
    }
}

export function BlueprintLabels() {
    const { rooms } = useDesignStore();

    const labelPositions = useMemo(() => {
        const positions: LabelPosition[] = [];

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

        for (let i = 0; i < positions.length; i++) {
            resolveCollision(positions, i);
        }

        return positions;
    }, [rooms]);

    return (
        <group>
            {rooms.map((room) => {
                if (room.cells.length === 0) return null;

                const labelPos = labelPositions.find(p => p.roomId === room.id);
                if (!labelPos) return null;

                const displayName = room.label || "ROOM";
                const isSmallRoom = room.area < 15;
                const isLargeRoom = room.area > 50;

                return (
                    <Html
                        key={room.id}
                        position={[labelPos.x, 0.5, labelPos.y]}
                        zIndexRange={[50, 0]}
                        style={{ pointerEvents: 'none' }}
                        center
                    >
                        <div className="flex flex-col items-center opacity-95 select-none whitespace-nowrap">
                            {/* Compact technical dot */}
                            <div className={"w-1 h-1 bg-white rounded-full shadow-[0_0_3px_black] mb-0.5"} />

                            {/* Ultra compact label */}
                            <div className="flex flex-col items-center">
                                <span className="font-mono font-bold text-white uppercase drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)] leading-none"
                                      style={{
                                          fontSize: isSmallRoom ? '8px' : isLargeRoom ? '11px' : '9px',
                                          letterSpacing: '0.05em'
                                      }}>
                                    {displayName}
                                </span>
                                <span className="font-mono text-white/90 drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] leading-none mt-0.5"
                                      style={{
                                          fontSize: isSmallRoom ? '7px' : '8px'
                                      }}>
                                    {room.area} ft²
                                </span>
                            </div>
                        </div>
                    </Html>
                );
            })}
        </group>
    );
}
