import type { Order, OrderInput } from '@/models/order';
import type { CartDto } from '@/types/dto';

export function toCartPayload(input: OrderInput) {
  return {
    userId: input.userId,
    products: input.items.map((line) => ({ id: line.productId, quantity: line.quantity })),
  };
}

export function toOrder(dto: CartDto): Order {
  return {
    id: dto.id,
    userId: dto.userId,
    totalProducts: dto.totalProducts,
    totalQuantity: dto.totalQuantity,
    total: dto.discountedTotal,
  };
}
