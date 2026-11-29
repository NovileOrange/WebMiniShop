import { useMutation } from '@tanstack/react-query';
import type { OrderInput } from '@/models/order';
import { orderRepository } from '@/repositories/OrderRepository';
import { useCartStore } from '@/stores/cartStore';

export function useCreateOrder() {
  const clearCart = useCartStore((s) => s.clear);

  return useMutation({
    mutationFn: (input: OrderInput) => orderRepository.create(input),
    onSuccess: () => clearCart(),
  });
}
