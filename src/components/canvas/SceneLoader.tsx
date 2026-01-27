import { colors } from '../../constants/colors';

export function SceneLoader() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4 animate-pulse">
        {/* Loading text */}
        <span className="text-lg font-display text-text/80">Loading Scene...</span>

        {/* Animated spinner dots */}
        <div className="flex gap-2">
          <div
            className="w-3 h-3 rounded-full animate-bounce"
            style={{ backgroundColor: colors.primary, animationDelay: '0ms' }}
          />
          <div
            className="w-3 h-3 rounded-full animate-bounce"
            style={{ backgroundColor: colors.primary, animationDelay: '150ms' }}
          />
          <div
            className="w-3 h-3 rounded-full animate-bounce"
            style={{ backgroundColor: colors.primary, animationDelay: '300ms' }}
          />
        </div>
      </div>
    </div>
  );
}
