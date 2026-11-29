import { useQuery } from '@tanstack/react-query';
import { productRepository } from '@/repositories/ProductRepository';
import { queryKeys } from './queryKeys';

const FETCH_SIZE = 6;
const SHOWN = 4;

export function useSimilarProducts(category: string | undefined, excludeId: number) {
  return useQuery({
    queryKey: queryKeys.products.list({ category, pageSize: FETCH_SIZE }),
    queryFn: ({ signal }) => productRepository.list({ category, pageSize: FETCH_SIZE }, signal),
    enabled: category !== undefined,
    select: (page) => page.items.filter((p) => p.id !== excludeId).slice(0, SHOWN),
  });
}
