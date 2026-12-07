export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: { url: string; publicId: string };
  isActive: boolean;
  sortOrder: number;
}

export interface ProductImage {
  _id: string;
  url: string;
  publicId: string;
  alt?: string;
  sortOrder: number;
}

export interface ProductAttributes {
  material?: string;
  stoneType?: string;
  chakra?: string;
  weight?: string;
  adjustable?: boolean;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  categoryIds: string[] | Category[];
  sku: string;
  price: number; // in paise
  discountPrice?: number; // in paise
  discountPercent?: number;
  currency: string;
  stock: number;
  lowStockThreshold: number;
  images: ProductImage[];
  tags: string[];
  attributes?: ProductAttributes;
  ratingAverage: number;
  ratingCount: number;
  isActive: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserAddress {
  _id?: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault: boolean;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'staff' | 'admin';
  addresses: UserAddress[];
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountAmount: number; // in paise
  discountType: 'percentage' | 'flat';
  message?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  userId?: string;
  items: OrderItem[];
  shippingAddress: UserAddress;
  couponCode?: string;
  discountAmount: number;
  shippingFee: number;
  subtotal: number;
  total: number;
  currency: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  createdAt: string;
}

export interface Review {
  _id: string;
  productId: string;
  userId: { _id: string; name: string } | string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  error?: {
    code: string;
    message: string;
    fields?: Record<string, string[]>;
  };
}
