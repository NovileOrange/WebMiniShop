import { describe, expect, it } from 'vitest';
import type { ProductDto } from '@/types/dto';
import { toProduct } from './productMapper';

const dto: ProductDto = {
  id: 7,
  title: 'Ноутбук',
  description: 'Опис',
  category: 'laptops',
  price: 9.99,
  discountPercentage: 12.5,
  rating: 4.2,
  stock: 4,
  thumbnail: 'thumb.png',
};

describe('toProduct', () => {
  it('рахує ціну зі знижкою з округленням до копійок', () => {
    expect(toProduct(dto).finalPrice).toBe(8.74);
    expect(toProduct({ ...dto, discountPercentage: 0 }).finalPrice).toBe(9.99);
  });
});
