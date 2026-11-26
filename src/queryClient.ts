import { QueryClient } from '@tanstack/react-query';
import { HttpError } from '@/api/httpClient';

export const queryClient = new QueryClient({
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
