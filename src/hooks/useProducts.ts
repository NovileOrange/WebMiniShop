import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { ProductListParams } from '@/models/product';
import { productRepository } from '@/repositories/ProductRepository';
import { queryKeys } from './queryKeys';

export function useProducts(params: ProductListParams) {
  return useQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: ({ signal }) => productRepository.list(params, signal),
    placeholderData: keepPreviousData,
  });
}
