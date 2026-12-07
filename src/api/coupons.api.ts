import client from './client';
import { ApiResponse, Coupon } from '../types';

export interface ApplyCouponPayload {
  code: string;
  cartSubtotal: number;
  cartItems: Array<{
    productId: string;
    quantity: number;
    unitPrice: number;
  }>;
}

export const applyCoupon = (data: ApplyCouponPayload) =>
  client.post<ApiResponse<Coupon>>('/coupons/apply', data);
