import { Link } from 'react-router';
import { CartItemRow } from '@/components/cart/CartItemRow';
import { EmptyState } from '@/components/common/EmptyState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useAuthStore } from '@/stores/authStore';
import { selectCartTotal, useCartStore } from '@/stores/cartStore';
import { formatPrice } from '@/utils/format';

export function CartPage() {
  useDocumentTitle('Кошик');
  const items = useCartStore((s) => s.items);
  const total = useCartStore(selectCartTotal);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clear = useCartStore((s) => s.clear);
  const isLoggedIn = useAuthStore((s) => s.user !== null);

  if (items.length === 0) {
    return (
      <EmptyState
        title="Кошик порожній"
        description="Додайте товари з каталогу."
        action={
          <Link to="/products" className="btn btn-primary">
            До каталогу
          </Link>
        }
      />
    );
  }

  return (
    <>
      <h1 className="h3 mb-3">Кошик</h1>
      <ul className="list-group mb-3">
        {items.map((item) => (
          <CartItemRow
            key={item.productId}
            item={item}
            onQuantityChange={(quantity) => setQuantity(item.productId, quantity)}
            onRemove={() => removeItem(item.productId)}
          />
        ))}
      </ul>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
        <button type="button" className="btn btn-link text-danger p-0" onClick={clear}>
          Очистити кошик
        </button>
        <div className="d-flex flex-wrap align-items-center gap-3">
          <span className="fs-5 fw-semibold">Разом: {formatPrice(total)}</span>
          <Link to="/checkout" className="btn btn-primary">
            Оформити замовлення
          </Link>
        </div>
      </div>
      {!isLoggedIn && (
        <p className="small text-body-secondary text-end mt-2 mb-0">
          Для оформлення потрібно увійти - кошик збережеться.
        </p>
      )}
    </>
  );
}
