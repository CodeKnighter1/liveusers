import { useState, useCallback } from 'react';

export interface OptimisticUpdateOptions<T> {
  onUpdate: (data: T) => Promise<void>;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export interface OptimisticUpdateState {
  isSaving: boolean;
  error: string | null;
}

export function useOptimisticUpdate<T>({
  onUpdate,
  onSuccess,
  onError,
}: OptimisticUpdateOptions<T>) {
  const [state, setState] = useState<OptimisticUpdateState>({
    isSaving: false,
    error: null,
  });

  const executeUpdate = useCallback(
    async (data: T) => {
      setState({ isSaving: true, error: null });

      try {
        await onUpdate(data);
        setState({ isSaving: false, error: null });
        onSuccess?.();
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Update failed';
        setState({ isSaving: false, error: errorMessage });
        onError?.(error instanceof Error ? error : new Error(errorMessage));
      }
    },
    [onUpdate, onSuccess, onError]
  );

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    executeUpdate,
    clearError,
  };
}