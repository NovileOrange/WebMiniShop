import { http } from '@/api/httpClient';
import { toCartPayload, toOrder } from '@/mappers/orderMapper';
import type { Order, OrderInput } from '@/models/order';
import type { CartDto } from '@/types/dto';

export interface OrderRepository {
  create(input: OrderInput): Promise<Order>;
}

class DummyJsonOrderRepository implements OrderRepository {
  async create(input: OrderInput): Promise<Order> {
    const dto = await http<CartDto>('/carts/add', {
      method: 'POST',
      auth: true,
      body: toCartPayload(input),
    });
    return toOrder(dto);
  }
}

export const orderRepository: OrderRepository = new DummyJsonOrderRepository();
