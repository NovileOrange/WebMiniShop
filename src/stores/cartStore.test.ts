import { beforeEach, describe, expect, it } from 'vitest';
import { makeProduct } from '@/test/fixtures';
import { selectCartCount, selectCartTotal, useCartStore } from './cartStore';

const state = () => useCartStore.getState();

describe('cartStore', () => {
  beforeEach(() => useCartStore.setState({ items: [] }));

  it('додає новий товар зі знімком ціни зі знижкою', () => {
    expect(state().addItem(makeProduct(1))).toBe(true);
    expect(state().items).toEqual([
      expect.objectContaining({ productId: 1, price: 90, quantity: 1, stock: 3 }),
    ]);
  });

  it('збільшує кількість існуючого товару', () => {
    state().addItem(makeProduct(1));
    state().addItem(makeProduct(1));
    expect(state().items).toHaveLength(1);
    expect(state().items[0].quantity).toBe(2);
  });

  it('не перевищує залишок на складі і повідомляє про це через false', () => {
    const product = makeProduct(1, { stock: 2 });
    expect(state().addItem(product)).toBe(true);
    expect(state().addItem(product)).toBe(true);
    expect(state().addItem(product)).toBe(false);
    expect(state().items[0].quantity).toBe(2);
  });

  it('не додає товар, якого немає в наявності', () => {
    expect(state().addItem(makeProduct(1, { stock: 0 }))).toBe(false);
    expect(state().items).toHaveLength(0);
  });

  it('setQuantity обмежує кількість залишком, а 0 видаляє позицію', () => {
    state().addItem(makeProduct(1, { stock: 5 }));
    state().setQuantity(1, 99);
    expect(state().items[0].quantity).toBe(5);
    state().setQuantity(1, 0);
    expect(state().items).toHaveLength(0);
  });

  it('removeItem та clear', () => {
    state().addItem(makeProduct(1));
    state().addItem(makeProduct(2));
    state().removeItem(1);
    expect(state().items.map((i) => i.productId)).toEqual([2]);
    state().clear();
    expect(state().items).toEqual([]);
  });

  it('селектори рахують кількість і суму, а не зберігають їх', () => {
    state().addItem(makeProduct(1, { finalPrice: 10 }), 2);
    state().addItem(makeProduct(2, { finalPrice: 5.5 }));
    expect(selectCartCount(state())).toBe(3);
    expect(selectCartTotal(state())).toBeCloseTo(25.5);
  });
});
