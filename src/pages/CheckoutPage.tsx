import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { Link } from 'react-router';
import { OrderSuccess } from '@/components/checkout/OrderSuccess';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { FormField } from '@/components/common/FormField';
import { useCreateOrder } from '@/hooks/useCreateOrder';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { DELIVERY_LABELS, DELIVERY_METHODS } from '@/models/order';
import { checkoutSchema, type CheckoutFormValues } from '@/schemas/checkoutSchema';
import { useAuthStore } from '@/stores/authStore';
import { selectCartTotal, useCartStore } from '@/stores/cartStore';
import { controlClass } from '@/utils/form';
import { formatPrice } from '@/utils/format';

export function CheckoutPage() {
  useDocumentTitle('Оформлення замовлення');
  const user = useAuthStore((s) => s.user);
  const items = useCartStore((s) => s.items);
  const total = useCartStore(selectCartTotal);
  const createOrder = useCreateOrder();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user ? `${user.firstName} ${user.lastName}` : '',
      phone: '',
      delivery: 'nova-poshta',
      address: '',
      comment: '',
    },
  });
  const delivery = useWatch({ control, name: 'delivery' });

  if (createOrder.isSuccess) {
    return <OrderSuccess order={createOrder.data} fullName={createOrder.variables?.customer.fullName} />;
  }

  if (!user) return null;

  if (items.length === 0) {
    return (
      <EmptyState
        title="Кошик порожній"
        description="Додайте товари, щоб оформити замовлення."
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
      <h1 className="h3 mb-3">Оформлення замовлення</h1>

      {createOrder.isError && (
        <ErrorMessage
          title="Не вдалося оформити замовлення"
          error={createOrder.error}
          onRetry={() => createOrder.variables && createOrder.mutate(createOrder.variables)}
        />
      )}

      <div className="row g-4">
        <div className="col-lg-7">
          <form
            noValidate
            onSubmit={handleSubmit((customer) =>
              createOrder.mutate({
                userId: user.id,
                items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
                customer,
              }),
            )}
          >
            <FormField id="fullName" label="Ім’я та прізвище" error={errors.fullName?.message}>
              <input
                id="fullName"
                className={controlClass(!!errors.fullName)}
                autoComplete="name"
                {...register('fullName')}
              />
            </FormField>

            <FormField id="phone" label="Телефон" error={errors.phone?.message}>
              <input
                id="phone"
                type="tel"
                placeholder="+380 50 123 45 67"
                className={controlClass(!!errors.phone)}
                autoComplete="tel"
                {...register('phone')}
              />
            </FormField>

            <FormField id="delivery" label="Спосіб доставки">
              <select id="delivery" className="form-select" {...register('delivery')}>
                {DELIVERY_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {DELIVERY_LABELS[method]}
                  </option>
                ))}
              </select>
            </FormField>

            {delivery !== 'pickup' && (
              <FormField id="address" label="Адреса доставки" error={errors.address?.message}>
                <input
                  id="address"
                  className={controlClass(!!errors.address)}
                  autoComplete="street-address"
                  {...register('address')}
                />
              </FormField>
            )}

            <FormField
              id="comment"
              label={
                <>
                  Коментар <span className="text-body-secondary">(необов’язково)</span>
                </>
              }
              error={errors.comment?.message}
            >
              <textarea id="comment" rows={3} className={controlClass(!!errors.comment)} {...register('comment')} />
            </FormField>

            <button type="submit" className="btn btn-primary" disabled={createOrder.isPending}>
              {createOrder.isPending && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
              {createOrder.isPending ? 'Оформлюємо…' : `Підтвердити замовлення · ${formatPrice(total)}`}
            </button>
          </form>
        </div>

        <aside className="col-lg-5" aria-label="Ваше замовлення">
          <OrderSummary items={items} total={total} />
        </aside>
      </div>
    </>
  );
}
