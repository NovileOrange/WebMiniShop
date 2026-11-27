import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from '@/stores/cartStore';
import { useToastStore } from '@/stores/toastStore';
import { makeProduct } from '@/test/fixtures';
import { AddToCartButton } from './AddToCartButton';

describe('AddToCartButton', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
    useToastStore.setState({ toasts: [] });
  });

  it('додає товар у кошик і показує успішний toast', async () => {
    render(<AddToCartButton product={makeProduct(1)} />);
    await userEvent.click(screen.getByRole('button', { name: 'Додати в кошик' }));

    expect(useCartStore.getState().items).toHaveLength(1);
    const [toast] = useToastStore.getState().toasts;
    expect(toast.variant).toBe('success');
    expect(toast.message).toContain('додано в кошик');
  });

  it('попереджає, коли досягнуто залишку на складі', async () => {
    render(<AddToCartButton product={makeProduct(1, { stock: 1 })} />);
    const button = screen.getByRole('button');
    await userEvent.click(button);
    await userEvent.click(button);

    expect(useCartStore.getState().items[0].quantity).toBe(1);
    const toasts = useToastStore.getState().toasts;
    expect(toasts.at(-1)?.variant).toBe('warning');
  });

  it('заблокована, якщо товару немає в наявності', () => {
    render(<AddToCartButton product={makeProduct(1, { stock: 0 })} />);
    expect(screen.getByRole('button', { name: 'Немає в наявності' })).toBeDisabled();
  });
});
