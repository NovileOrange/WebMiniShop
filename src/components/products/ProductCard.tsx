import { Link } from 'react-router';
import type { Product } from '@/models/product';
import { formatCategory } from '@/utils/format';
import { AddToCartButton } from './AddToCartButton';
import { FavoriteButton } from './FavoriteButton';
import { PriceTag } from './PriceTag';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="card h-100">
      <Link to={`/products/${product.id}`} className="text-center bg-body-tertiary">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="card-img-top"
          style={{ height: 200, objectFit: 'contain' }}
        />
      </Link>
      <div className="card-body d-flex flex-column">
        <small className="text-body-secondary">{formatCategory(product.category)}</small>
        <h3 className="h6 card-title mt-1">
          <Link to={`/products/${product.id}`} className="text-reset text-decoration-none">
            {product.title}
          </Link>
        </h3>
        <div className="mt-auto">
          <PriceTag product={product} className="mb-2" />
          <div className="d-flex gap-2">
            <AddToCartButton product={product} compact className="flex-grow-1" />
            <FavoriteButton productId={product.id} title={product.title} />
          </div>
        </div>
      </div>
    </article>
  );
}
