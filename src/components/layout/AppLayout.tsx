import { useEffect } from 'react';
import { Outlet } from 'react-router';
import { Toasts } from '@/components/common/Toasts';
import { useUiStore } from '@/stores/uiStore';
import { Navbar } from './Navbar';

export function AppLayout() {
  const theme = useUiStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
  }, [theme]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <a href="#main" className="visually-hidden-focusable btn btn-primary m-2 position-absolute z-3">
        Перейти до вмісту
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="container py-4 flex-grow-1">
        <Outlet />
      </main>
      <footer className="border-top py-3 text-center text-body-secondary small">
        Mini-Shop
      </footer>
      <Toasts />
    </div>
  );
}
