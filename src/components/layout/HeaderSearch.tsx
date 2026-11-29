import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { SearchBox } from '@/components/products/SearchBox';

export function HeaderSearch() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();

  const onCatalog = pathname === '/products';
  const value = onCatalog ? (searchParams.get('q') ?? '') : '';

  function handleSearch(query: string) {
    const next = new URLSearchParams();
    const sort = onCatalog ? searchParams.get('sort') : null;
    if (sort) next.set('sort', sort);
    if (query) next.set('q', query);
    navigate({ pathname: '/products', search: next.toString() }, { replace: onCatalog });
  }

  return (
    <div role="search">
      <SearchBox
        id="header-search"
        value={value}
        onSearch={handleSearch}
        ariaLabel="Пошук товарів"
        placeholder="Пошук товарів"
      />
    </div>
  );
}
