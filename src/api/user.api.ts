import client from './client';
import { ApiResponse, User, UserAddress, Order } from '../types';

export const getMe = () =>
  client.get<ApiResponse<User>>('/users/me');

export const updateMe = (data: { name?: string; phone?: string }) =>
  client.patch<ApiResponse<User>>('/users/me', data);

export const addAddress = (data: Omit<UserAddress, '_id'>) =>
  client.post<ApiResponse<UserAddress[]>>('/users/me/addresses', data);

export const updateAddress = (id: string, data: Partial<UserAddress>) =>
  client.patch<ApiResponse<UserAddress[]>>(`/users/me/addresses/${id}`, data);

export const deleteAddress = (id: string) =>
  client.delete<ApiResponse<UserAddress[]>>(`/users/me/addresses/${id}`);

export const getMyOrders = (params?: { page?: number; limit?: number }) =>
  client.get<ApiResponse<Order[]>>('/orders/my', { params });

