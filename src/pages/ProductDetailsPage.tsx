import { Link, useParams } from 'react-router';
import { isNotFoundError } from '@/api/httpClient';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { Loader } from '@/components/common/Loader';
import { AddToCartButton } from '@/components/products/AddToCartButton';
import { CategoryChip } from '@/components/products/CategoryChip';
import { FavoriteButton } from '@/components/products/FavoriteButton';
import { PriceTag } from '@/components/products/PriceTag';
import { SimilarProducts } from '@/components/products/SimilarProducts';
import { StockBadge } from '@/components/products/StockBadge';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProduct } from '@/hooks/useProduct';
import { useSimilarProducts } from '@/hooks/useSimilarProducts';

const backToCatalog = (
  <Link to="/products" className="btn btn-primary">
    До каталогу
  </Link>
);

export function ProductDetailsPage() {
  const { id } = useParams();
  const productId = Number(id);
  const query = useProduct(productId);
  const similar = useSimilarProducts(query.data?.category, productId);
  useDocumentTitle(query.data?.title ?? 'Товар');

  if (!Number.isInteger(productId) || productId <= 0) {
    return <EmptyState title="Некоректний ідентифікатор товару" action={backToCatalog} />;
  }
  if (query.isPending) return <Loader />;
  if (query.isError) {
    if (isNotFoundError(query.error)) {
      return (
        <EmptyState
          title="Товар не знайдено"
          description="Можливо, його видалено або адреса введена з помилкою."
          action={backToCatalog}
        />
      );
    }
    return <ErrorMessage error={query.error} onRetry={() => query.refetch()} />;
  }

  const product = query.data;

  return (
    <>
      <div className="row g-4">
        <div className="col-md-5">
          <div className="text-center bg-body-tertiary rounded p-3">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="img-fluid"
              style={{ maxHeight: 360, objectFit: 'contain' }}
            />
          </div>
        </div>
        <div className="col-md-7">
          <div className="mb-2">
            <CategoryChip slug={product.category} />
          </div>
          <h1 className="h3">{product.title}</h1>

          <p className="mb-2">
            <span className="text-warning" aria-hidden="true">
              ★
            </span>{' '}
            <span className="visually-hidden">Рейтинг:</span>
            {product.rating.toFixed(1)}
          </p>

          <p>{product.description}</p>

          <PriceTag product={product} large className="mb-2" />
          <p className="mb-3">
            <StockBadge stock={product.stock} />
          </p>

          <div className="d-flex flex-wrap gap-2">
            <AddToCartButton product={product} />
            <FavoriteButton productId={product.id} title={product.title} withLabel />
          </div>
        </div>
      </div>
      <SimilarProducts query={similar} />
    </>
  );
}
