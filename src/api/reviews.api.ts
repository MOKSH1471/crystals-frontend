import client from './client';
import { ApiResponse, Review } from '../types';

export const getProductReviews = (productId: string) =>
  client.get<ApiResponse<Review[]>>(`/products/${productId}/reviews`);

export const submitReview = (productId: string, data: { orderId: string; rating: number; comment?: string }) =>
  client.post<ApiResponse<Review>>(`/products/${productId}/reviews`, data);
