import { useSearchParams } from 'react-router';
import type { ProductListParams } from '@/models/product';
import { getSortParams, parseSortValue } from '@/utils/productSort';

const PAGE_SIZE = 12;

export function useCatalogParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? '';
  const sortValue = parseSortValue(searchParams.get('sort'));
  const page = Math.max(1, Math.floor(Number(searchParams.get('page'))) || 1);

  const params: ProductListParams = {
    search: search || undefined,
    category: category || undefined,
    page,
    pageSize: PAGE_SIZE,
    ...getSortParams(sortValue),
  };

  function update(changes: Record<string, string | null>, resetPage = true) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [key, value] of Object.entries(changes)) {
        if (value) next.set(key, value);
        else next.delete(key);
      }
      if (resetPage) next.delete('page');
      return next;
    });
  }

  return {
    search,
    category,
    sortValue,
    page,
    params,
    hasFilters: Boolean(search || category),
    setSearch: (value: string) => update(value ? { q: value, category: null } : { q: null }),
    setCategory: (value: string) => update({ category: value || null, q: null }),
    setSort: (value: string) => update({ sort: value === 'default' ? null : value }),
    setPage: (next: number) => update({ page: next === 1 ? null : String(next) }, false),
    reset: () => setSearchParams({}),
  };
}
