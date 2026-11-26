import type { Product } from '@/models/product';
import { formatPrice } from '@/utils/format';

interface PriceTagProps {
  product: Pick<Product, 'price' | 'finalPrice' | 'discountPercentage'>;
  large?: boolean;
  className?: string;
}

export function PriceTag({ product, large = false, className = '' }: PriceTagProps) {
  const hasDiscount = product.discountPercentage >= 1;

  return (
    <div className={`d-flex align-items-baseline gap-2 ${className}`.trim()}>
      <span className={large ? 'fs-4 fw-semibold' : 'fw-semibold'}>{formatPrice(product.finalPrice)}</span>
      {hasDiscount && (
        <>
          <s className={`text-body-secondary${large ? '' : ' small'}`}>{formatPrice(product.price)}</s>
          <span className="badge text-bg-success">-{Math.round(product.discountPercentage)}%</span>
        </>
      )}
    </div>
  );
}
