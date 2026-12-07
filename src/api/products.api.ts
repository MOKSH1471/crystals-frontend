import client from './client';
import { ApiResponse, Product, Category } from '../types';

export interface ProductQueryParams {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'rating';
  page?: number;
  limit?: number;
  featured?: boolean;
}

export const getProducts = (params?: ProductQueryParams) =>
  client.get<ApiResponse<Product[]>>('/products', { params });

export const getProductBySlug = (slug: string) =>
  client.get<ApiResponse<Product>>(`/products/${slug}`);

export const getCategories = () =>
  client.get<ApiResponse<Category[]>>('/categories');
