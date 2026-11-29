import { describe, expect, it } from 'vitest';
import { getSortParams, parseSortValue } from './productSort';

describe('productSort', () => {
  it('невідоме або порожнє значення -> default', () => {
    expect(parseSortValue('hax')).toBe('default');
    expect(parseSortValue(null)).toBe('default');
  });

  it('default не додає параметрів сортування', () => {
    expect(getSortParams('default')).toEqual({});
  });

  it('значення з URL перетворюється на параметри Repository', () => {
    expect(getSortParams('price-asc')).toEqual({ sortBy: 'price', order: 'asc' });
    expect(getSortParams('discount-desc')).toEqual({ sortBy: 'discountPercentage', order: 'desc' });
  });
});
