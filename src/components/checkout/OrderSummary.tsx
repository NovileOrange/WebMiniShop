import type { CartItem } from '@/stores/cartStore';
import { formatPrice } from '@/utils/format';

interface OrderSummaryProps {
  items: CartItem[];
  total: number;
}

export function OrderSummary({ items, total }: OrderSummaryProps) {
  return (
    <div className="card">
      <ul className="list-group list-group-flush">
        {items.map((item) => (
          <li key={item.productId} className="list-group-item d-flex justify-content-between gap-3">
            <span>
              {item.title} <span className="text-body-secondary">× {item.quantity}</span>
            </span>
            <span className="text-nowrap">{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
        <li className="list-group-item d-flex justify-content-between fw-semibold">
          <span>Разом</span>
          <span>{formatPrice(total)}</span>
        </li>
      </ul>
    </div>
  );
}
