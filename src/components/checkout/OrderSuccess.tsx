import { Link } from 'react-router';
import type { Order } from '@/models/order';
import { formatPrice } from '@/utils/format';

interface OrderSuccessProps {
  order: Order;
  fullName?: string;
}

export function OrderSuccess({ order, fullName }: OrderSuccessProps) {
  return (
    <div className="text-center py-5">
      <h1 className="h3">Дякуємо{fullName ? `, ${fullName}` : ''}!</h1>
      <p className="lead mb-1">Замовлення №{order.id} прийнято.</p>
      <p className="text-body-secondary">
        Товарів: {order.totalQuantity} · Сума: {formatPrice(order.total)}
      </p>
      <Link to="/products" className="btn btn-primary">
        Повернутися до каталогу
      </Link>
    </div>
  );
}
