import { createBrowserRouter } from 'react-router';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { Loader } from '@/components/common/Loader';
import { AppLayout } from '@/components/layout/AppLayout';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { RouteErrorPage } from '@/pages/RouteErrorPage';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      errorElement: (
        <div className="container py-5">
          <RouteErrorPage />
        </div>
      ),
      hydrateFallbackElement: <Loader />,
      children: [
        {
          errorElement: <RouteErrorPage />,
          children: [
            { index: true, element: <HomePage /> },
            {
              path: 'products',
              lazy: async () => ({ Component: (await import('@/pages/ProductsPage')).ProductsPage }),
            },
            {
              path: 'products/:id',
              lazy: async () => ({ Component: (await import('@/pages/ProductDetailsPage')).ProductDetailsPage }),
            },
            {
              path: 'favorites',
              lazy: async () => ({ Component: (await import('@/pages/FavoritesPage')).FavoritesPage }),
            },
            {
              path: 'cart',
              lazy: async () => ({ Component: (await import('@/pages/CartPage')).CartPage }),
            },
            {
              path: 'login',
              lazy: async () => ({ Component: (await import('@/pages/LoginPage')).LoginPage }),
            },
            {
              element: <RequireAuth />,
              children: [
                {
                  path: 'checkout',
                  lazy: async () => ({ Component: (await import('@/pages/CheckoutPage')).CheckoutPage }),
                },
              ],
            },
            { path: '*', element: <NotFoundPage /> },
          ],
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
