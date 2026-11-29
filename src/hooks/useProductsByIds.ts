import { useQueries } from '@tanstack/react-query';
import type { Product } from '@/models/product';
import { productDetailOptions } from './useProduct';

export function useProductsByIds(ids: number[]) {
  const results = useQueries({ queries: ids.map((id) => productDetailOptions(id)) });

  const products: Product[] = results.flatMap((r) => (r.data ? [r.data] : []));
  const failed = results.filter((r) => r.isError);

  return {
    products,
    isPending: results.some((r) => r.isPending),
    errors: failed.map((r) => r.error),
    retryFailed: () => failed.forEach((r) => void r.refetch()),
  };
}
