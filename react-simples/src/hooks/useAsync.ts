import { useState, useCallback, useEffect } from "react";

interface UseAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useAsync<T>(
  asyncFunction: () => Promise<T>,
  immediate: boolean = true,
) {
  const [state, setState] = useState<UseAsyncState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const execute = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await asyncFunction();
      setState({ data: response, loading: false, error: null });
      return response;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro desconhecido";
      setState({ data: null, loading: false, error: message });
      throw error;
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (!immediate) {
      return;
    }

    execute().catch(() => undefined);
  }, [execute, immediate]);

  return {
    ...state,
    execute,
  };
}
