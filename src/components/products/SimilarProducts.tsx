import type { UseQueryResult } from '@tanstack/react-query';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { Loader } from '@/components/common/Loader';
import type { Product } from '@/models/product';
import { ProductCards } from './ProductCards';

interface SimilarProductsProps {
  query: UseQueryResult<Product[]>;
}

export function SimilarProducts({ query }: SimilarProductsProps) {
  if (query.isSuccess && query.data.length === 0) return null;

  return (
    <section className="mt-5" aria-labelledby="similar-title">
      <h2 id="similar-title" className="h4 mb-3">
        Схожі товари
      </h2>
      {query.isPending && <Loader label="Підбираємо схожі товари…" />}
      {query.isError && <ErrorMessage error={query.error} onRetry={() => query.refetch()} />}
      {query.isSuccess && <ProductCards products={query.data} />}
    </section>
  );
}
