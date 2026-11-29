export const DELIVERY_METHODS = ['nova-poshta', 'ukrposhta', 'pickup'] as const;
type DeliveryMethod = (typeof DELIVERY_METHODS)[number];

export const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  'nova-poshta': 'Нова пошта',
  ukrposhta: 'Укрпошта',
  pickup: 'Самовивіз',
};

interface OrderCustomer {
  fullName: string;
  phone: string;
  delivery: DeliveryMethod;
  address: string;
  comment: string;
}

interface OrderLine {
  productId: number;
  quantity: number;
}

export interface OrderInput {
  userId: number;
  items: OrderLine[];
  customer: OrderCustomer;
}

export interface Order {
  id: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
  total: number;
}
