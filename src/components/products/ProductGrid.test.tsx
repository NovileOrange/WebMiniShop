import type { UseQueryResult } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import type { Page } from '@/models/page';
import type { Product } from '@/models/product';
import { makeProduct } from '@/test/fixtures';
import { ProductGrid } from './ProductGrid';

const page = (items: Product[]): Page<Product> => ({
  items,
  total: items.length,
  page: 1,
  pageSize: 12,
  totalPages: 1,
});

const fakeQuery = (partial: object) => partial as unknown as UseQueryResult<Page<Product>>;

const renderGrid = (query: UseQueryResult<Page<Product>>) =>
  render(
    <MemoryRouter>
      <ProductGrid query={query} />
    </MemoryRouter>,
  );

describe('ProductGrid', () => {
  it('показує loading', () => {
    renderGrid(fakeQuery({ isPending: true, isError: false }));
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('показує помилку та дозволяє повторити запит', async () => {
    const refetch = vi.fn();
    renderGrid(fakeQuery({ isPending: false, isError: true, error: new Error('Boom'), refetch }));

    expect(screen.getByRole('alert')).toHaveTextContent('Boom');
    await userEvent.click(screen.getByRole('button', { name: 'Спробувати ще раз' }));
    expect(refetch).toHaveBeenCalledOnce();
  });

  it('показує empty state', () => {
    renderGrid(fakeQuery({ isPending: false, isError: false, data: page([]) }));
    expect(screen.getByText('Товарів не знайдено')).toBeInTheDocument();
  });

  it('показує картки товарів', () => {
    const data = page([makeProduct(1), makeProduct(2)]);
    renderGrid(fakeQuery({ isPending: false, isError: false, data }));
    expect(screen.getByText('Товар 1')).toBeInTheDocument();
    expect(screen.getByText('Товар 2')).toBeInTheDocument();
  });
});
