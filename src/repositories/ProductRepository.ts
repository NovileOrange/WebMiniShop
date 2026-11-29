import { http } from '@/api/httpClient';
import { toProduct } from '@/mappers/productMapper';
import type { Page } from '@/models/page';
import type { Product, ProductListParams } from '@/models/product';
import type { ProductDto, ProductsResponseDto } from '@/types/dto';

export interface ProductRepository {
  list(params?: ProductListParams, signal?: AbortSignal): Promise<Page<Product>>;
  getById(id: number, signal?: AbortSignal): Promise<Product>;
}

class DummyJsonProductRepository implements ProductRepository {
  async list(params: ProductListParams = {}, signal?: AbortSignal): Promise<Page<Product>> {
    const { search, category, page = 1, pageSize = 12, sortBy, order } = params;
    const path = search
      ? '/products/search'
      : category
        ? `/products/category/${encodeURIComponent(category)}`
        : '/products';

    const dto = await http<ProductsResponseDto>(path, {
      signal,
      params: {
        q: search,
        limit: pageSize,
        skip: (page - 1) * pageSize,
        sortBy,
        order,
      },
    });

    return {
      items: dto.products.map(toProduct),
      total: dto.total,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(dto.total / pageSize)),
    };
  }

  async getById(id: number, signal?: AbortSignal): Promise<Product> {
    return toProduct(await http<ProductDto>(`/products/${id}`, { signal }));
  }
}

export const productRepository: ProductRepository = new DummyJsonProductRepository();
