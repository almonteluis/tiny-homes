import { Html } from '@react-three/drei';
import { useDesignStore } from '../../stores/designStore';

export function BlueprintLabels() {
    const { rooms } = useDesignStore();

    return (
        <group>
            {rooms.map((room) => {
                if (room.cells.length === 0) return null;

                // Calculate centroid
                let sumX = 0;
                let sumY = 0;
                room.cells.forEach((key) => {
                    const [x, y] = key.split(',').map(Number);
                    sumX += x;
                    sumY += y;
                });
                const centerX = sumX / room.cells.length + 0.5;
                const centerY = sumY / room.cells.length + 0.5;

                // Determine Room Name (e.g. from ID or color if label missing)
                // For now using color index logic or generic name
                const displayName = room.label || "ROOM";

                return (
                    <Html
                        key={room.id}
                        position={[centerX, 0.5, centerY]} // On the floor, slightly raised
                        distanceFactor={10}
                        zIndexRange={[50, 0]}
                        style={{ pointerEvents: 'none' }} // Don't block clicking through to grid
                    >
                        <div className="flex flex-col items-center opacity-80 select-none">

                            {/* Technical Crosshair/Dot */}
                            <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_5px_black] mb-2" />

                            {/* Label Container */}
                            <div className="flex flex-col items-center text-center">
                                <span className="text-xs font-mono font-bold text-white tracking-widest uppercase drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                                    {displayName}
                                </span>
                                <div className="h-px w-full bg-white/50 my-0.5" />
                                <span className="text-[10px] font-mono text-white/80 drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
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
