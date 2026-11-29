import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { HttpError } from '@/api/httpClient';
import { useAuthStore } from '@/stores/authStore';

function handleAuthError(error: unknown) {
  const { token, expire } = useAuthStore.getState();
  if (token && error instanceof HttpError && error.status === 401) expire();
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleAuthError }),
  mutationCache: new MutationCache({ onError: handleAuthError }),
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: (failureCount, error) =>
        !(error instanceof HttpError && error.status >= 400 && error.status < 500) &&
        failureCount < 1,
      refetchOnWindowFocus: false,
    },
  },
});
