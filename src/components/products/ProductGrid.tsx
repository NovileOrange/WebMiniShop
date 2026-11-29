import type { ReactNode } from 'react';
import type { UseQueryResult } from '@tanstack/react-query';
import type { Page } from '@/models/page';
import type { Product } from '@/models/product';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { Loader } from '@/components/common/Loader';
import { ProductCards } from './ProductCards';

interface ProductGridProps {
  query: UseQueryResult<Page<Product>>;
  emptyTitle?: string;
  emptyAction?: ReactNode;
}

export function ProductGrid({ query, emptyTitle = 'Товарів не знайдено', emptyAction }: ProductGridProps) {
  if (query.isPending) return <Loader label="Завантажуємо товари…" />;
  if (query.isError) return <ErrorMessage error={query.error} onRetry={() => query.refetch()} />;
  if (query.data.items.length === 0) {
    return <EmptyState title={emptyTitle} description="Спробуйте змінити пошук або категорію." action={emptyAction} />;
  }
  return <ProductCards products={query.data.items} />;
}
