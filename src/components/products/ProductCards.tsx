import type { Product } from '@/models/product';
import { ProductCard } from './ProductCard';

interface ProductCardsProps {
  products: Product[];
}

export function ProductCards({ products }: ProductCardsProps) {
  return (
    <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
      {products.map((product) => (
        <div className="col" key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
