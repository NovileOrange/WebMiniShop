import type { ProductListParams } from '@/models/product';

export const queryKeys = {
  products: {
    list: (params: ProductListParams) => ['products', 'list', params] as const,
    detail: (id: number) => ['products', 'detail', id] as const,
  },
  categories: ['categories'] as const,
};
