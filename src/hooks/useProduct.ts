import { queryOptions, useQuery } from '@tanstack/react-query';
import { productRepository } from '@/repositories/ProductRepository';
import { queryKeys } from './queryKeys';

export const productDetailOptions = (id: number) =>
  queryOptions({
    queryKey: queryKeys.products.detail(id),
    queryFn: ({ signal }) => productRepository.getById(id, signal),
  });

export function useProduct(id: number) {
  return useQuery({
    ...productDetailOptions(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}
