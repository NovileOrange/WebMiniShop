import type { UseQueryResult } from '@tanstack/react-query';
import type { Category } from '@/models/category';
import { formatCategory } from '@/utils/format';
import { SORT_OPTIONS, type SortValue } from '@/utils/productSort';

interface ProductFiltersProps {
  category: string;
  sortValue: SortValue;
  categories: UseQueryResult<Category[]>;
  onCategory: (value: string) => void;
  onSort: (value: string) => void;
}

export function ProductFilters({ category, sortValue, categories, onCategory, onSort }: ProductFiltersProps) {
  return (
    <div className="row g-3 mb-4">
      <div className="col-md-6">
        <label htmlFor="category" className="form-label small mb-1">
          Категорія
        </label>
        <select
          id="category"
          className="form-select"
          value={category}
          disabled={categories.isPending}
          onChange={(e) => onCategory(e.target.value)}
        >
          <option value="">Усі категорії</option>
          {categories.data?.map((c) => (
            <option key={c.slug} value={c.slug}>
              {formatCategory(c.slug)}
            </option>
          ))}
        </select>
        {categories.isError && (
          <div className="small text-danger mt-1">
            Не вдалося завантажити категорії.{' '}
            <button
              type="button"
              className="btn btn-link btn-sm p-0 align-baseline"
              onClick={() => categories.refetch()}
            >
              Повторити
            </button>
          </div>
        )}
      </div>
      <div className="col-md-6">
        <label htmlFor="sort" className="form-label small mb-1">
          Сортування
        </label>
        <select id="sort" className="form-select" value={sortValue} onChange={(e) => onSort(e.target.value)}>
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
