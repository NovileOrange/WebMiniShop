import { Link, NavLink } from 'react-router';
import { selectCartCount, useCartStore } from '@/stores/cartStore';
import { selectFavoritesCount, useFavoritesStore } from '@/stores/favoritesStore';
import { useUiStore } from '@/stores/uiStore';
import { HeaderSearch } from './HeaderSearch';

export function Navbar() {
  const cartCount = useCartStore(selectCartCount);
  const favoritesCount = useFavoritesStore(selectFavoritesCount);
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);

  return (
    <nav className="navbar border-bottom bg-body" aria-label="Головна навігація">
      <div className="container d-flex flex-wrap align-items-center gap-2 gap-lg-3">
        <Link to="/" className="navbar-brand fw-bold">
          Mini Shop
        </Link>

        <div className="order-3 order-lg-0 col-12 col-lg" style={{ maxWidth: 520 }}>
          <HeaderSearch />
        </div>

        <div className="d-flex flex-wrap align-items-center gap-3 ms-auto">
          <NavLink to="/products" className="nav-link p-0">
            Каталог
          </NavLink>
          <NavLink to="/favorites" className="nav-link p-0">
            Обране
            {favoritesCount > 0 && <span className="badge text-bg-danger ms-1">{favoritesCount}</span>}
          </NavLink>
          <NavLink to="/cart" className="nav-link p-0">
            Кошик
            {cartCount > 0 && <span className="badge text-bg-primary ms-1">{cartCount}</span>}
          </NavLink>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Увімкнути темну тему' : 'Увімкнути світлу тему'}
          >
            {theme === 'light' ? 'Темна' : 'Світла'}
          </button>
        </div>
      </div>
    </nav>
  );
}
