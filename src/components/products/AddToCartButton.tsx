import type { Product } from '@/models/product';
import { useCartStore } from '@/stores/cartStore';
import { useToastStore } from '@/stores/toastStore';

interface AddToCartButtonProps {
  product: Product;
  compact?: boolean;
  className?: string;
}

export function AddToCartButton({ product, compact = false, className = '' }: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);
  const pushToast = useToastStore((s) => s.push);
  const outOfStock = product.stock === 0;

  function handleClick() {
    if (addItem(product)) {
      pushToast(`«${product.title}» додано в кошик`);
    } else {
      pushToast(`У кошику вже максимальна кількість: ${product.stock} шт.`, 'warning');
    }
  }

  return (
    <button
      type="button"
      className={`btn btn-primary${compact ? ' btn-sm' : ''} ${className}`.trim()}
      onClick={handleClick}
      disabled={outOfStock}
    >
      {outOfStock ? 'Немає в наявності' : compact ? 'У кошик' : 'Додати в кошик'}
    </button>
  );
}
