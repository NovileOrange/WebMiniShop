import type { Product } from '@/models/product';

export function makeProduct(id = 1, overrides: Partial<Product> = {}): Product {
  return {
    id,
    title: `Товар ${id}`,
    description: 'Опис',
    category: 'laptops',
    price: 100,
    discountPercentage: 10,
    finalPrice: 90,
    rating: 4.5,
    stock: 3,
    thumbnail: `thumb-${id}.png`,
    ...overrides,
  };
}
