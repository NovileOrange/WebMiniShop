import type { UseQueryResult } from '@tanstack/react-query';
import { Link } from 'react-router';
import { ProductGrid } from '@/components/products/ProductGrid';
import type { Page } from '@/models/page';
import type { Product } from '@/models/product';

interface ProductShelfProps {
  id: string;
  title: string;
  to: string;
  query: UseQueryResult<Page<Product>>;
}

export function ProductShelf({ id, title, to, query }: ProductShelfProps) {
  return (
    <section className="mb-5" aria-labelledby={`${id}-title`}>
      <div className="d-flex align-items-baseline justify-content-between mb-3">
        <h2 id={`${id}-title`} className="h4 mb-0">
          {title}
        </h2>
        <Link to={to}>Дивитись усі</Link>
      </div>
      <ProductGrid query={query} />
    </section>
  );
}
