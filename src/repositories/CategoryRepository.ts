import { http } from '@/api/httpClient';
import { toCategory } from '@/mappers/productMapper';
import type { Category } from '@/models/category';
import type { CategoryDto } from '@/types/dto';

export interface CategoryRepository {
  list(signal?: AbortSignal): Promise<Category[]>;
}

class DummyJsonCategoryRepository implements CategoryRepository {
  async list(signal?: AbortSignal): Promise<Category[]> {
    const dto = await http<CategoryDto[]>('/products/categories', { signal });
    return dto.map(toCategory);
  }
}

export const categoryRepository: CategoryRepository = new DummyJsonCategoryRepository();
