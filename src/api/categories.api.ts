import client from './client';
import { ApiResponse, Category } from '../types';

export const getCategories = () =>
  client.get<ApiResponse<Category[]>>('/categories');
