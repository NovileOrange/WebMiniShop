import { Link } from 'react-router';
import type { CartItem } from '@/stores/cartStore';
import { formatPrice } from '@/utils/format';

interface CartItemRowProps {
  item: CartItem;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItemRow({ item, onQuantityChange, onRemove }: CartItemRowProps) {
  return (
    <li className="list-group-item d-flex flex-wrap align-items-center gap-3">
      <img src={item.thumbnail} alt="" width={56} height={56} style={{ objectFit: 'contain' }} />
      <div className="flex-grow-1">
        <Link to={`/products/${item.productId}`} className="text-reset">
          {item.title}
        </Link>
        <div className="text-body-secondary small">{formatPrice(item.price)}</div>
      </div>

      <div className="d-flex align-items-center gap-2" role="group" aria-label={`Кількість: ${item.title}`}>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          aria-label="Зменшити кількість"
          disabled={item.quantity <= 1}
          onClick={() => onQuantityChange(item.quantity - 1)}
        >
          −
        </button>
        <output className="px-1 text-center" style={{ minWidth: 24 }}>
          {item.quantity}
        </output>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          aria-label="Збільшити кількість"
          disabled={item.quantity >= item.stock}
          onClick={() => onQuantityChange(item.quantity + 1)}
        >
          +
        </button>
      </div>
      {item.quantity >= item.stock && (
        <span className="small text-warning-emphasis">Максимум: {item.stock} шт.</span>
      )}

      <div className="fw-semibold text-end" style={{ minWidth: 80 }}>
        {formatPrice(item.price * item.quantity)}
      </div>
      <button type="button" className="btn btn-outline-danger btn-sm" onClick={onRemove}>
        Видалити
      </button>
    </li>
  );
}
