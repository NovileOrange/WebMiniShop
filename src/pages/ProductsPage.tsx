import { Pagination } from '@/components/common/Pagination';
import { ProductFilters } from '@/components/products/ProductFilters';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useCatalogParams } from '@/hooks/useCatalogParams';
import { useCategories } from '@/hooks/useCategories';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProducts } from '@/hooks/useProducts';

export function ProductsPage() {
  useDocumentTitle('Каталог');
  const catalog = useCatalogParams();
  const categories = useCategories();
  const query = useProducts(catalog.params);

  return (
    <>
      <h1 className="h3 mb-3">
        Каталог
        {query.data && (
          <span className="text-body-secondary fs-6 ms-2">{query.data.total} товарів</span>
        )}
      </h1>

      {catalog.search && (
        <p className="mb-3">
          Результати пошуку: <strong>«{catalog.search}»</strong>
        </p>
      )}

      <ProductFilters
        category={catalog.category}
        sortValue={catalog.sortValue}
        categories={categories}
        onCategory={catalog.setCategory}
        onSort={catalog.setSort}
      />

      <div className={query.isPlaceholderData ? 'opacity-50' : undefined} aria-busy={query.isFetching}>
        <ProductGrid
          query={query}
          emptyAction={
            catalog.hasFilters ? (
              <button type="button" className="btn btn-outline-primary" onClick={catalog.reset}>
                Скинути фільтри
              </button>
            ) : undefined
          }
        />
      </div>

      {query.data && (
        <div className="mt-4">
          <Pagination
            page={query.data.page}
            totalPages={query.data.totalPages}
            onChange={(next) => {
              catalog.setPage(next);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>
      )}
    </>
  );
}
