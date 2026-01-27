/**
 * Specialized error fallback components for different sections of the app.
 * Each follows the CLAUDE.md design system with glassmorphism and organic shapes.
 */

interface ErrorFallbackProps {
  error?: Error;
  resetError?: () => void;
  onRetry?: () => void;
  title?: string;
  message?: string;
}

/**
 * Fallback UI for the 3D Canvas/Scene
 */
export function SceneErrorFallback({ error, resetError }: ErrorFallbackProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-background to-surface/50">
      <div className="bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] p-10 shadow-xl max-w-lg text-center">
        <div className="text-7xl mb-4">🏠</div>
        <h2 className="font-display text-3xl text-primary mb-3">
          3D Scene Failed to Load
        </h2>
        <p className="font-sans text-gray-600 mb-2">
          The 3D rendering engine encountered an error.
        </p>
        {error && (
          <p className="font-sans text-sm text-gray-500 mb-6 font-mono bg-gray-100 p-3 rounded-lg">
            {error.message}
          </p>
        )}
        <div className="flex gap-3 justify-center">
          <button
            onClick={resetError}
            className="px-6 py-3 bg-primary text-white rounded-xl font-sans font-medium hover:bg-primary/90 transition-colors"
          >
            Reload Scene
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-surface border border-primary/30 text-primary rounded-xl font-sans font-medium hover:bg-primary/10 transition-colors"
          >
            Refresh Page
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Fallback UI for furniture loading failures
 */
export function FurnitureErrorFallback() {
  return (
    <group>
      {/* Error marker in 3D space */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#dc2626" wireframe />
      </mesh>
      {/* Text sprite would go here in a real implementation */}
    </group>
  );
}

/**
 * Fallback UI for UI panels (Menu, Toolbar, etc.)
 */
export function PanelErrorFallback({ error, resetError, title }: ErrorFallbackProps) {
  return (
    <div className="bg-surface/95 backdrop-blur-md border border-red-300 rounded-[2rem] p-6 shadow-xl">
      <div className="text-center">
        <div className="text-4xl mb-2">⚠️</div>
        <h3 className="font-display text-lg text-red-600 mb-2">
          {title || 'Panel Error'}
        </h3>
        <p className="font-sans text-sm text-gray-600 mb-4">
          {error?.message || 'This panel failed to load'}
        </p>
        {resetError && (
          <button
            onClick={resetError}
            className="px-4 py-2 bg-primary text-white rounded-lg font-sans text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Fallback for loading 3D models
 */
export function ModelLoadErrorFallback() {
  return (
    <group>
      {/* Wireframe placeholder box */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.8, 1, 0.8]} />
        <meshStandardMaterial color="#94a3b8" wireframe />
      </mesh>
      {/* Simple indicator sphere */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

/**
 * Generic inline error message for small components
 */
export function InlineError({ error, onRetry }: ErrorFallbackProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
      <p className="font-sans text-sm text-red-700 mb-2">
        ⚠️ {error?.message || 'An error occurred'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-xs text-red-600 underline hover:text-red-800"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

/**
 * Toast-style error notification (for non-blocking errors)
 */
export function ErrorToast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
      <div className="bg-red-500 text-white rounded-2xl px-6 py-4 shadow-2xl flex items-center gap-3 min-w-[300px]">
        <span className="text-2xl">⚠️</span>
        <p className="font-sans flex-1">{message}</p>
        <button
          onClick={onDismiss}
          className="text-white/80 hover:text-white text-xl leading-none"
          aria-label="Dismiss"
        >
          ×
        </button>
      </div>
    </div>
  );
}
