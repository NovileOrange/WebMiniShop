import type { ProductSortBy, SortOrder } from '@/models/product';

interface SortOption {
  value: string;
  label: string;
  sortBy?: ProductSortBy;
  order?: SortOrder;
}

export const SORT_OPTIONS = [
  { value: 'default', label: 'За замовчуванням' },
  { value: 'discount-desc', label: 'Знижка: найбільша', sortBy: 'discountPercentage', order: 'desc' },
  { value: 'price-asc', label: 'Ціна: від дешевих', sortBy: 'price', order: 'asc' },
  { value: 'price-desc', label: 'Ціна: від дорогих', sortBy: 'price', order: 'desc' },
  { value: 'rating-desc', label: 'Рейтинг: найвищий', sortBy: 'rating', order: 'desc' },
  { value: 'title-asc', label: 'Назва: А–Я', sortBy: 'title', order: 'asc' },
] as const satisfies readonly SortOption[];

export type SortValue = (typeof SORT_OPTIONS)[number]['value'];

export function parseSortValue(raw: string | null): SortValue {
  return SORT_OPTIONS.find((o) => o.value === raw)?.value ?? 'default';
}

export function getSortParams(value: SortValue): { sortBy?: ProductSortBy; order?: SortOrder } {
  const option: SortOption | undefined = SORT_OPTIONS.find((o) => o.value === value);
  return option?.sortBy && option.order ? { sortBy: option.sortBy, order: option.order } : {};
}
