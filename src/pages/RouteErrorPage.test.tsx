import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { RouteErrorPage } from './RouteErrorPage';

function Boom(): never {
  throw new Error('render failed');
}

describe('RouteErrorPage', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('показує запасну сторінку, якщо компонент впав під час рендера', () => {
    const router = createMemoryRouter([{ path: '/', element: <Boom />, errorElement: <RouteErrorPage /> }]);
    render(<RouterProvider router={router} />);

    expect(screen.getByText('Щось пішло не так')).toBeInTheDocument();
    expect(screen.getByText('render failed')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Спробувати ще раз' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'На головну' })).toHaveAttribute('href', '/');
  });

  it('показує запасну сторінку, якщо не вдалося завантажити lazy-чанк', async () => {
    const router = createMemoryRouter([
      {
        path: '/',
        lazy: () => Promise.reject(new Error('Failed to fetch dynamically imported module')),
        errorElement: <RouteErrorPage />,
        hydrateFallbackElement: <div>loading</div>,
      },
    ]);
    render(<RouterProvider router={router} />);

    expect(await screen.findByText('Щось пішло не так')).toBeInTheDocument();
    expect(screen.getByText(/dynamically imported module/)).toBeInTheDocument();
  });

  it('для невідомої адреси показує сторінку 404', () => {
    const router = createMemoryRouter(
      [{ path: '/', element: <div>home</div>, errorElement: <RouteErrorPage /> }],
      { initialEntries: ['/nope'] },
    );
    render(<RouterProvider router={router} />);

    expect(screen.getByText('Сторінку не знайдено')).toBeInTheDocument();
  });
});
