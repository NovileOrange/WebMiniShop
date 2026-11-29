import { useQuery } from '@tanstack/react-query';
import { categoryRepository } from '@/repositories/CategoryRepository';
import { queryKeys } from './queryKeys';

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: ({ signal }) => categoryRepository.list(signal),
    staleTime: 60 * 60 * 1000,
  });
}
