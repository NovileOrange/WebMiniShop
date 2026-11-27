import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import type { CartItem } from '@/stores/cartStore';
import { CartItemRow } from './CartItemRow';

const item: CartItem = { productId: 1, title: 'Ноутбук', price: 90, thumbnail: 't.png', quantity: 2, stock: 5 };

function setup(overrides: Partial<CartItem> = {}) {
  const onQuantityChange = vi.fn();
  const onRemove = vi.fn();
  render(
    <MemoryRouter>
      <ul>
        <CartItemRow
          item={{ ...item, ...overrides }}
          onQuantityChange={onQuantityChange}
          onRemove={onRemove}
        />
      </ul>
    </MemoryRouter>,
  );
  return { onQuantityChange, onRemove };
}

describe('CartItemRow', () => {
  it('показує суму позиції та передає зміну кількості нагору', async () => {
    const { onQuantityChange } = setup();
    expect(screen.getByText('$180.00')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Збільшити кількість' }));
    await userEvent.click(screen.getByRole('button', { name: 'Зменшити кількість' }));
    expect(onQuantityChange.mock.calls).toEqual([[3], [1]]);
  });

  it('викликає onRemove', async () => {
    const { onRemove } = setup();
    await userEvent.click(screen.getByRole('button', { name: 'Видалити' }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it('не дає зменшити нижче 1', () => {
    setup({ quantity: 1 });
    expect(screen.getByRole('button', { name: 'Зменшити кількість' })).toBeDisabled();
  });

  it('не дає перевищити залишок і пояснює чому', () => {
    setup({ quantity: 5, stock: 5 });
    expect(screen.getByRole('button', { name: 'Збільшити кількість' })).toBeDisabled();
    expect(screen.getByText('Максимум: 5 шт.')).toBeInTheDocument();
  });
});
