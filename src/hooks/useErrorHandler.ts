import { useState, useCallback } from 'react';
import { logError, logWarning } from '../utils/errorLogger';

/**
 * Hook for handling async errors (like 3D model loading)
 */
export function useErrorHandler() {
  const [error, setError] = useState<Error | null>(null);
  const [hasError, setHasError] = useState(false);

  const handleError = useCallback((err: Error | string, context?: Record<string, any>) => {
    const error = typeof err === 'string' ? new Error(err) : err;
    setError(error);
    setHasError(true);
    logError(error, context);
  }, []);

  const handleWarning = useCallback((message: string, context?: Record<string, any>) => {
    logWarning(message, context);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
    setHasError(false);
  }, []);

  const resetError = useCallback(() => {
    clearError();
  }, [clearError]);

  return {
    error,
    hasError,
    handleError,
    handleWarning,
    clearError,
    resetError,
  };
}

/**
 * Hook for handling 3D model loading with error recovery
 */
export function use3DModelLoader() {
  const { error, hasError, handleError, handleWarning, clearError } = useErrorHandler();
  const [isLoading, setIsLoading] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const loadModel = useCallback(
    async (loadFn: () => Promise<any>, maxRetries = 2) => {
      setIsLoading(true);
      clearError();

      try {
        const result = await loadFn();
        setIsLoading(false);
        setRetryCount(0);
        return result;
      } catch (err) {
        if (retryCount < maxRetries) {
          // Retry loading
          setRetryCount((prev) => prev + 1);
          handleWarning(`Model load failed, retrying (${retryCount + 1}/${maxRetries})...`, {
            error: err instanceof Error ? err.message : String(err),
          });

          // Wait a bit before retrying
          await new Promise((resolve) => setTimeout(resolve, 1000));
          return loadModel(loadFn, maxRetries);
        } else {
          // Max retries reached
          handleError(
            err instanceof Error ? err : new Error('Failed to load 3D model'),
            {
              retryCount,
              maxRetries,
            }
          );
          setIsLoading(false);
          throw err;
        }
      }
    },
    [retryCount, handleError, handleWarning, clearError]
  );

  return {
    loadModel,
    isLoading,
    error,
    hasError,
    retryCount,
    clearError,
  };
}
