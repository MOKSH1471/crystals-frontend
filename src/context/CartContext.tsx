import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Product, CartItem, Coupon } from '../types';
import { applyCoupon } from '../api/coupons.api';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  itemCount: number;
  subtotal: number; // in paise
  discountAmount: number; // in paise
  shippingFee: number; // in paise
  freeShippingThreshold: number; // in paise (e.g. ₹999 -> 99900)
  amountToFreeShipping: number; // in paise
  total: number; // in paise
  appliedCoupon: Coupon | null;
  applyingCoupon: boolean;
  handleApplyCoupon: (code: string) => Promise<boolean>;
  handleRemoveCoupon: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

const CART_STORAGE_KEY = 'c4u_cart_v1';

// Bug #6 fix: fallback constants used only when the backend config endpoint is unreachable.
// These MUST match env vars SHIPPING_FEE and FREE_SHIPPING_ABOVE in the backend .env.
const DEFAULT_FREE_SHIPPING_THRESHOLD = 99900; // ₹999 in paise
const DEFAULT_SHIPPING_FEE = 9900;             // ₹99  in paise

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(DEFAULT_FREE_SHIPPING_THRESHOLD);
  const [standardShippingFee, setStandardShippingFee] = useState(DEFAULT_SHIPPING_FEE);

  // Bug #6 fix: fetch authoritative shipping config from backend on mount.
  // Falls back silently to the default constants if the API is unavailable.
  useEffect(() => {
    const API_BASE =
      import.meta.env.VITE_API_BASE_URL ||
      (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
        ? `http://${window.location.hostname}:5000/api/v1`
        : 'http://localhost:5000/api/v1');
    axios
      .get<{ success: boolean; data: { shippingFee: number; freeShippingAbove: number } }>(
        `${API_BASE}/config/shipping`,
      )
      .then((res) => {
        const { shippingFee, freeShippingAbove } = res.data.data;
        setStandardShippingFee(shippingFee);
        // freeShippingAbove === 0 means disabled; treat as a very high threshold
        setFreeShippingThreshold(freeShippingAbove > 0 ? freeShippingAbove : Infinity);
      })
      .catch(() => {
        // Non-critical: keep using default fallback values
      });
  }, []);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // LocalStorage error fallback
    }
  }, [items]);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const addItem = (product: Product, quantity = 1) => {
    if (product.stock <= 0) {
      toast.error('This product is currently out of stock');
      return;
    }

    setItems((prev) => {
      const existing = prev.find((item) => item.product._id === product._id);
      if (existing) {
        const newQty = Math.min(existing.quantity + quantity, product.stock);
        if (newQty === existing.quantity) {
          toast.error(`Maximum available stock (${product.stock}) already in cart`);
          return prev;
        }
        return prev.map((item) =>
          item.product._id === product._id ? { ...item, quantity: newQty } : item
        );
      }
      return [...prev, { product, quantity: Math.min(quantity, product.stock) }];
    });

    toast.success(`Added ${product.name} to cart`);
    openDrawer();
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.product._id === productId) {
          const clamped = Math.min(quantity, item.product.stock);
          return { ...item, quantity: clamped };
        }
        return item;
      })
    );
  };

  const removeItem = (productId: string) => {
    const itemToRemove = items.find((i) => i.product._id === productId);
    setItems((prev) => prev.filter((item) => item.product._id !== productId));

    if (itemToRemove) {
      toast(
        (t) => (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '12px' }}>
            <span>Removed {itemToRemove.product.name}</span>
            <button
              onClick={() => {
                addItem(itemToRemove.product, itemToRemove.quantity);
                toast.dismiss(t.id);
              }}
              style={{
                background: 'none',
                color: 'var(--gold-primary)',
                fontWeight: 600,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Undo
            </button>
          </div>
        ),
        { duration: 4000 }
      );
    }
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
    localStorage.removeItem(CART_STORAGE_KEY);
  };

  // Calculations
  const itemCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce((acc, item) => {
        const unitPrice = item.product.discountPrice ?? item.product.price;
        return acc + unitPrice * item.quantity;
      }, 0),
    [items]
  );

  const shippingFee = useMemo(() => {
    if (items.length === 0) return 0;
    return subtotal >= freeShippingThreshold ? 0 : standardShippingFee;
  }, [subtotal, items, freeShippingThreshold, standardShippingFee]);

  const amountToFreeShipping = useMemo(() => {
    return Math.max(0, freeShippingThreshold === Infinity ? 0 : freeShippingThreshold - subtotal);
  }, [subtotal, freeShippingThreshold]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    return appliedCoupon.discountAmount;
  }, [appliedCoupon]);

  const total = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + shippingFee);
  }, [subtotal, discountAmount, shippingFee]);

  const handleApplyCoupon = async (code: string): Promise<boolean> => {
    if (!code.trim()) {
      toast.error('Please enter a coupon code');
      return false;
    }

    setApplyingCoupon(true);
    try {
      const payload = {
        code: code.trim().toUpperCase(),
        cartSubtotal: subtotal,
        cartItems: items.map((i) => ({
          productId: i.product._id,
          quantity: i.quantity,
          unitPrice: i.product.discountPrice ?? i.product.price,
        })),
      };
      const { data } = await applyCoupon(payload);
      setAppliedCoupon(data.data);
      toast.success(`Coupon ${data.data.code} applied! Saved ₹${(data.data.discountAmount / 100).toFixed(2)}`);
      return true;
    } catch (err: any) {

      const message = err.response?.data?.error?.message || 'Invalid coupon code';
      toast.error(message);
      return false;
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    toast.success('Coupon removed');
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        itemCount,
        subtotal,
        discountAmount,
        shippingFee,
        freeShippingThreshold: freeShippingThreshold === Infinity ? 0 : freeShippingThreshold,
        amountToFreeShipping,
        total,
        appliedCoupon,
        applyingCoupon,
        handleApplyCoupon,
        handleRemoveCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
