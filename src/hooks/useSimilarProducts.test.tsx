import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { productRepository } from '@/repositories/ProductRepository';
import { makeProduct } from '@/test/fixtures';
import { useSimilarProducts } from './useSimilarProducts';

vi.mock('@/repositories/ProductRepository', () => ({
  productRepository: { list: vi.fn(), getById: vi.fn() },
}));

const list = vi.mocked(productRepository.list);

function createWrapper() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
}

describe('useSimilarProducts', () => {
  beforeEach(() => {
    const items = [1, 2, 3, 4, 5, 6].map((id) => makeProduct(id));
    list.mockResolvedValue({ items, total: 6, page: 1, pageSize: 6, totalPages: 1 });
  });

  it('не робить запит, поки категорія невідома', () => {
    const { result } = renderHook(() => useSimilarProducts(undefined, 1), { wrapper: createWrapper() });
    expect(result.current.fetchStatus).toBe('idle');
    expect(list).not.toHaveBeenCalled();
  });

  it('стартує, щойно з’являється категорія (dependent query)', async () => {
    const { result, rerender } = renderHook(
      ({ category }: { category: string | undefined }) => useSimilarProducts(category, 1),
      { wrapper: createWrapper(), initialProps: { category: undefined as string | undefined } },
    );
    expect(list).not.toHaveBeenCalled();

    rerender({ category: 'laptops' });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(list).toHaveBeenCalledWith({ category: 'laptops', pageSize: 6 }, expect.any(AbortSignal));
  });

  it('виключає поточний товар і показує не більше чотирьох', async () => {
    const { result } = renderHook(() => useSimilarProducts('laptops', 1), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toHaveLength(4);
    expect(result.current.data?.map((p) => p.id)).toEqual([2, 3, 4, 5]);
  });
});
