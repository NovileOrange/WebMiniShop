import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { describe, expect, it } from 'vitest';
import { HeaderSearch } from './HeaderSearch';

function CurrentUrl() {
  const { pathname, search } = useLocation();
  return <output data-testid="url">{pathname + search}</output>;
}

function setup(url: string) {
  render(
    <MemoryRouter initialEntries={[url]}>
      <HeaderSearch />
      <CurrentUrl />
    </MemoryRouter>,
  );
  return screen.getByRole('searchbox', { name: 'Пошук товарів' });
}

describe('HeaderSearch', () => {
  it('з іншої сторінки Enter відкриває каталог із запитом', async () => {
    const input = setup('/cart');
    await userEvent.type(input, 'phone{Enter}');
    expect(screen.getByTestId('url')).toHaveTextContent('/products?q=phone');
  });

  it('у каталозі зберігає сортування та скидає категорію', async () => {
    const input = setup('/products?category=laptops&sort=price-asc&page=3');
    await userEvent.type(input, 'mac{Enter}');
    const url = screen.getByTestId('url');
    expect(url).toHaveTextContent('/products?sort=price-asc&q=mac');
    expect(url).not.toHaveTextContent('category');
    expect(url).not.toHaveTextContent('page');
  });

  it('показує поточний запит із URL лише в каталозі', () => {
    expect(setup('/products?q=laptop')).toHaveValue('laptop');
  });

  it('поза каталогом поле порожнє', () => {
    expect(setup('/cart?q=zzz')).toHaveValue('');
  });

  it('очищення поля в каталозі прибирає q', async () => {
    const input = setup('/products?q=laptop&sort=rating-desc');
    await userEvent.clear(input);
    await userEvent.type(input, '{Enter}');
    expect(screen.getByTestId('url')).toHaveTextContent('/products?sort=rating-desc');
    expect(screen.getByTestId('url')).not.toHaveTextContent('q=');
  });

  it('кнопка «×» у полі очищує пошук одразу й зберігає сортування', async () => {
    setup('/products?q=laptop&sort=rating-desc');
    await userEvent.click(screen.getByRole('button', { name: 'Очистити пошук' }));
    expect(screen.getByTestId('url')).toHaveTextContent('/products?sort=rating-desc');
    expect(screen.getByTestId('url')).not.toHaveTextContent('q=');
    expect(screen.getByRole('searchbox', { name: 'Пошук товарів' })).toHaveValue('');
  });

  it('кнопка «×» показується лише коли в полі є текст', async () => {
    const input = setup('/cart');
    expect(screen.queryByRole('button', { name: 'Очистити пошук' })).not.toBeInTheDocument();
    await userEvent.type(input, 'ab');
    expect(screen.getByRole('button', { name: 'Очистити пошук' })).toBeInTheDocument();
  });
});
