import client from './client';
import { ApiResponse, User } from '../types';

export const loginApi = (data: { email: string; password: string }) =>
  client.post<ApiResponse<{ accessToken: string; user: User }>>('/auth/login', data);

export const registerApi = (data: { name: string; email: string; password: string; phone?: string }) =>
  client.post<ApiResponse<{ accessToken: string; user: User }>>('/auth/register', data);

export const logoutApi = () =>
  client.post<ApiResponse<{ message: string }>>('/auth/logout');

export const forgotPasswordApi = (data: { email: string }) =>
  client.post<ApiResponse<{ message: string }>>('/auth/forgot-password', data);

export const resetPasswordApi = (data: { token: string; password: string }) =>
  client.post<ApiResponse<{ message: string }>>('/auth/reset-password', data);
