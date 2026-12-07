import client from './client';
import { ApiResponse, Order, UserAddress } from '../types';

export interface CreateOrderPayload {
  items: Array<{ productId: string; quantity: number }>;
  shippingAddress: UserAddress;
  couponCode?: string;
}

export interface RazorpayOrderResponse {
  orderId: string;
  razorpayOrderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

export const createOrder = (data: CreateOrderPayload) =>
  client.post<ApiResponse<Order>>('/orders', data);

export const createRazorpayOrder = (data: { orderId: string }) =>
  client.post<ApiResponse<RazorpayOrderResponse>>('/payments/razorpay/order', data);

export const verifyRazorpayPayment = (data: {
  orderId: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature: string;
}) => client.post<ApiResponse<{ message: string; order: Order }>>('/payments/razorpay/verify', data);

export const getOrderById = (id: string) =>
  client.get<ApiResponse<Order>>(`/orders/${id}`);
