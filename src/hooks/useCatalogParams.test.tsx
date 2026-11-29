import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { useCatalogParams } from './useCatalogParams';

function setup(url: string) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <MemoryRouter initialEntries={[url]}>{children}</MemoryRouter>
  );
  return renderHook(() => useCatalogParams(), { wrapper });
}

describe('useCatalogParams', () => {
  it('читає параметри запиту з URL', () => {
    const { result } = setup('/products?category=laptops&sort=price-asc&page=3');
    expect(result.current.params).toEqual({
      category: 'laptops',
      page: 3,
      pageSize: 12,
      sortBy: 'price',
      order: 'asc',
    });
    expect(result.current.hasFilters).toBe(true);
  });

  it('виправляє некоректну сторінку та невідоме сортування', () => {
    const { result } = setup('/products?page=-4&sort=hax');
    expect(result.current.page).toBe(1);
    expect(result.current.sortValue).toBe('default');
    expect(result.current.hasFilters).toBe(false);
  });

  it('пошук скидає категорію та сторінку', () => {
    const { result } = setup('/products?category=laptops&page=4');
    act(() => result.current.setSearch('phone'));
    expect(result.current.search).toBe('phone');
    expect(result.current.category).toBe('');
    expect(result.current.page).toBe(1);
  });

  it('вибір категорії очищає пошук', () => {
    const { result } = setup('/products?q=phone');
    act(() => result.current.setCategory('laptops'));
    expect(result.current.category).toBe('laptops');
    expect(result.current.search).toBe('');
  });

  it('зміна сортування повертає на першу сторінку, а зміна сторінки - ні', () => {
    const { result } = setup('/products?page=3');
    act(() => result.current.setPage(5));
    expect(result.current.page).toBe(5);
    act(() => result.current.setSort('rating-desc'));
    expect(result.current.sortValue).toBe('rating-desc');
    expect(result.current.page).toBe(1);
  });

  it('reset очищає всі фільтри', () => {
    const { result } = setup('/products?category=laptops&sort=price-asc&page=2');
    act(() => result.current.reset());
    expect(result.current.hasFilters).toBe(false);
    expect(result.current.sortValue).toBe('default');
    expect(result.current.page).toBe(1);
  });
});
