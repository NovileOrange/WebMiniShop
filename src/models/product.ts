export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  finalPrice: number;
  rating: number;
  stock: number;
  thumbnail: string;
}

export type ProductSortBy = 'title' | 'price' | 'rating' | 'discountPercentage';
export type SortOrder = 'asc' | 'desc';

export interface ProductListParams {
  search?: string;
  category?: string;
  page?: number;
  pageSize?: number;
  sortBy?: ProductSortBy;
  order?: SortOrder;
}
