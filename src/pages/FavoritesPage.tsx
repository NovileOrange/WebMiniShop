import { Link } from 'react-router';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { Loader } from '@/components/common/Loader';
import { ProductCards } from '@/components/products/ProductCards';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProductsByIds } from '@/hooks/useProductsByIds';
import { useFavoritesStore } from '@/stores/favoritesStore';

export function FavoritesPage() {
  useDocumentTitle('Обране');
  const ids = useFavoritesStore((s) => s.ids);
  const clear = useFavoritesStore((s) => s.clear);
  const { products, isPending, errors, retryFailed } = useProductsByIds(ids);

  if (ids.length === 0) {
    return (
      <EmptyState
        title="В обраному поки порожньо"
        description="Натисніть ♡ на картці товару, щоб зберегти його тут."
        action={
          <Link to="/products" className="btn btn-primary">
            До каталогу
          </Link>
        }
      />
    );
  }

  return (
    <>
      <div className="d-flex align-items-baseline justify-content-between mb-3">
        <h1 className="h3 mb-0">
          Обране <span className="text-body-secondary fs-6 ms-1">{ids.length}</span>
        </h1>
        <button type="button" className="btn btn-link text-danger p-0" onClick={clear}>
          Очистити обране
        </button>
      </div>

      {errors.length > 0 && (
        <div className="mb-3">
          <ErrorMessage error={errors[0]} onRetry={retryFailed} />
        </div>
      )}
      {isPending && products.length === 0 && <Loader label="Завантажуємо обрані товари…" />}
      {products.length > 0 && <ProductCards products={products} />}
    </>
  );
}
