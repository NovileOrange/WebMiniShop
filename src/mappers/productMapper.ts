import type { Product } from '@/models/product';
import type { Category } from '@/models/category';
import type { CategoryDto, ProductDto } from '@/types/dto';

const round2 = (n: number) => Math.round(n * 100) / 100;

export function toProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    category: dto.category,
    price: dto.price,
    discountPercentage: dto.discountPercentage,
    finalPrice: round2(dto.price * (1 - dto.discountPercentage / 100)),
    rating: dto.rating,
    stock: dto.stock,
    thumbnail: dto.thumbnail,
  };
}

export function toCategory(dto: CategoryDto): Category {
  return { slug: dto.slug, name: dto.name };
}
