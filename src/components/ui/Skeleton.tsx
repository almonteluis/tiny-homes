interface BaseSkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Base skeleton element with shimmer animation
 */
export function Skeleton({ className = '', style }: BaseSkeletonProps) {
  return (
    <div
      className={`
        relative overflow-hidden rounded-md
        bg-gray-200
        animate-pulse-soft
        ${className}
      `}
      style={style}
    >
      {/* Shimmer effect overlay */}
      <div
        className="absolute inset-0 animate-shimmer"
        style={{
          background: `linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.4) 50%,
            transparent 100%
          )`,
        }}
      />
    </div>
  );
}

/**
 * Skeleton for furniture item cards in grid layout
 */
export function FurnitureCardSkeleton() {
  return (
    <div className="p-3 rounded-xl border-2 border-gray-100 bg-white">
      {/* Color preview box skeleton */}
      <Skeleton className="w-full aspect-square rounded-lg mb-2" />

      {/* Name skeleton */}
      <Skeleton className="h-4 w-3/4 mb-1" />

      {/* Dimensions skeleton */}
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}

/**
 * Skeleton for budget card cost rows
 */
export function CostRowSkeleton() {
  return (
    <div className="flex items-center gap-3 py-2 px-2">
      {/* Icon skeleton */}
      <Skeleton className="w-8 h-8 rounded-[10px]" />

      {/* Text content skeleton */}
      <div className="flex-1 space-y-1">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-1 w-full max-w-[120px]" />
      </div>

      {/* Cost value skeleton */}
      <Skeleton className="h-4 w-12" />
    </div>
  );
}

/**
 * Skeleton for progress bars
 */
export function ProgressBarSkeleton({ className = '' }: BaseSkeletonProps) {
  return (
    <div className={`h-2 bg-primary/5 rounded-full overflow-hidden ${className}`}>
      <Skeleton className="h-full w-1/3 rounded-full" />
    </div>
  );
}

/**
 * Skeleton for text content
 */
export function TextSkeleton({ width = '100%', lines = 1, className = '' }: { width?: string; lines?: number } & BaseSkeletonProps) {
  return (
    <div className={`space-y-1 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className="h-4" style={{ width: i === lines - 1 ? '70%' : width }} />
      ))}
    </div>
  );
}

/**
 * Grid skeleton for furniture panel
 */
export function FurnitureGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <FurnitureCardSkeleton key={i} />
      ))}
    </div>
  );
}

/**
 * 3D furniture loading placeholder with wireframe appearance
 */
interface Furniture3DSkeletonProps {
  width: number;
  depth: number;
  height: number;
  color?: string;
}

export function Furniture3DSkeleton({ width, depth, height, color = '#888888' }: Furniture3DSkeletonProps) {
  return (
    <group>
      {/* Main box with wireframe appearance */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width * 0.8, height, depth * 0.8]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.3}
          wireframe
        />
      </mesh>

      {/* Animated loading indicator rings */}
      <mesh position={[0, height + 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.2, 0.25, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}
