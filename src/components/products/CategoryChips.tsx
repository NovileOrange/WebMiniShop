import type { UseQueryResult } from '@tanstack/react-query';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { Loader } from '@/components/common/Loader';
import type { Category } from '@/models/category';
import { CategoryChip } from './CategoryChip';

interface CategoryChipsProps {
  query: UseQueryResult<Category[]>;
  limit?: number;
}

export function CategoryChips({ query, limit = 14 }: CategoryChipsProps) {
  if (query.isPending) return <Loader label="Завантажуємо категорії…" />;
  if (query.isError) return <ErrorMessage error={query.error} onRetry={() => query.refetch()} />;

  return (
    <div className="d-flex flex-wrap gap-2">
      {query.data.slice(0, limit).map((category) => (
        <CategoryChip key={category.slug} slug={category.slug} />
      ))}
    </div>
  );
}
