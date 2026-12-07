import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, Sparkles, ArrowRight, Tag, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder, createRazorpayOrder, verifyRazorpayPayment } from '../api/orders.api';
import { GoldThread } from '../components/common/GoldThread';
import { UserAddress } from '../types';
import { getProductPrimaryImage } from '../utils/productImages';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export const Checkout: React.FC = () => {
  const { items, subtotal, discountAmount, shippingFee, total, appliedCoupon, clearCart, handleApplyCoupon, handleRemoveCoupon } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<UserAddress & { fullName: string; email: string; phone: string }>({
    label: 'Home',
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    line1: user?.addresses?.[0]?.line1 || '',
    line2: user?.addresses?.[0]?.line2 || '',
    city: user?.addresses?.[0]?.city || '',
    state: user?.addresses?.[0]?.state || 'Maharashtra',
    pincode: user?.addresses?.[0]?.pincode || '',
    country: 'India',
    isDefault: true,
  });

  const [couponInput, setCouponInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (items.length === 0) {
    return (
      <main style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '0.75rem' }}>Your Cart is Empty</h2>
          <p style={{ color: 'var(--stone-muted)', marginBottom: '1.5rem' }}>Add consecrated crystals before proceeding to sacred checkout.</p>
          <Link to="/shop" className="btn btn-primary">Browse Shop</Link>
        </div>
      </main>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!form.fullName || !form.email || !form.phone || !form.line1 || !form.city || !form.pincode) {
      toast.error('Please complete all required shipping fields');
      return;
    }

    setSubmitting(true);
    try {
      // 1. Create Internal Order on Backend
      const orderPayload = {
        items: items.map((i) => ({ productId: i.product._id, quantity: i.quantity })),
        shippingAddress: {
          label: form.label,
          line1: form.line1,
          line2: form.line2,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          country: form.country,
          isDefault: form.isDefault,
        },
        couponCode: appliedCoupon?.code,
      };

      const { data: orderRes } = await createOrder(orderPayload);
      const internalOrder = orderRes.data;

      // 2. Request Razorpay Order details
      const { data: rzpRes } = await createRazorpayOrder({ orderId: internalOrder._id });
      const { razorpayOrderId, amount, currency, keyId } = rzpRes.data;

      // 3. Open Razorpay Checkout Modal
      const options = {
        key: keyId,
        amount,
        currency,
        name: 'Crystals For You',
        description: `Order #${internalOrder.orderNumber}`,
        order_id: razorpayOrderId,
        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },
        theme: {
          color: '#B08D42',
        },
        handler: async (response: any) => {
          try {
            // 4. Verify Payment with backend
            await verifyRazorpayPayment({
              orderId: internalOrder._id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature,
            });

            // 5. Clear cart and redirect
            clearCart();
            toast.success('Payment verified and order consecrated!');
            navigate(`/order-success/${internalOrder._id}`);
          } catch (err: any) {
            // Bug #7 fix: reset submitting so the Pay button re-enables.
            // Without this the button stays disabled forever on a network error.
            setSubmitting(false);
            setErrorMessage('Payment verification failed. Please contact support if amount was deducted.');
          }
        },

        modal: {
          ondismiss: () => {
            setSubmitting(false);
            toast('Payment cancelled — your cart remains preserved');
          },
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.on('payment.failed', (resp: any) => {
        setErrorMessage(resp.error.description || 'Payment transaction failed. Please retry with another card or UPI.');
        setSubmitting(false);
      });
      razorpayInstance.open();
    } catch (err: any) {
      const rawMsg = err.response?.data?.error?.message || '';
      const isAuthErr =
        err.response?.status === 401 ||
        rawMsg.toLowerCase().includes('refresh token') ||
        rawMsg.toLowerCase().includes('unauthorized');
      const msg = isAuthErr
        ? 'You need to log in first to complete checkout.'
        : rawMsg || 'Failed to initiate checkout. Please check product availability.';
      setErrorMessage(msg);
      toast.error(msg);
      setSubmitting(false);
      if (isAuthErr) {
        navigate('/login', { state: { from: { pathname: '/checkout' } } });
      }
    }
  };

  return (
    <main style={{ padding: '3rem 0 6rem' }}>
      <div className="container" style={{ maxWidth: '1080px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'var(--gold-deep)', fontSize: '0.8125rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            <Lock size={14} />
            <span>256-Bit SSL Encrypted Checkout</span>
          </div>
          <h1 className="hero-heading" style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)', marginTop: '0.5rem' }}>
            Sacred Order & Delivery
          </h1>
          <GoldThread variant="center" />
        </div>

        {errorMessage && (
          <div
            style={{
              background: 'rgba(181, 86, 58, 0.1)',
              border: '1px solid var(--alert-clay)',
              color: 'var(--alert-clay)',
              padding: '1rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <AlertCircle size={20} />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handlePayment}>
          <div
            className="mobile-grid-1"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '3rem',
              alignItems: 'flex-start',
            }}
          >
            {/* Left: Shipping Address Information */}
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '1.5rem' }}>
                1. Shipping Destination
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="mobile-stack-1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label className="input-label">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Moksh Desai"
                      value={form.fullName}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="input-label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="9876543210"
                      value={form.phone}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="input-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="name@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="input-field"
                  />
                  <span style={{ fontSize: '0.75rem', color: 'var(--stone-muted)' }}>
                    Order confirmation and tracking details will be sent here.
                  </span>
                </div>

                <div>
                  <label className="input-label">Street Address (Line 1) *</label>
                  <input
                    type="text"
                    name="line1"
                    required
                    placeholder="Flat / House No., Building Name, Street"
                    value={form.line1}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="input-label">Landmark / Suite (Line 2)</label>
                  <input
                    type="text"
                    name="line2"
                    placeholder="Near City Mall (optional)"
                    value={form.line2}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>

                <div className="mobile-stack-1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label className="input-label">City *</label>
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="Kolkata"
                      value={form.city}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="input-label">State *</label>
                    <input
                      type="text"
                      name="state"
                      required
                      placeholder="West Bengal"
                      value={form.state}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="input-label">Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      required
                      placeholder="700029"
                      value={form.pincode}
                      onChange={handleChange}
                      className="input-field font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Order Summary & Pay Action */}
            <div className="card" style={{ padding: '2rem', background: 'var(--card-bg)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '1.25rem' }}>
                2. Order Summary ({items.length} items)
              </h3>

              {/* Items Mini List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem', maxHeight: '240px', overflowY: 'auto' }}>
                {items.map(({ product, quantity }) => {
                  const unitPrice = product.discountPrice ?? product.price;
                  const img = getProductPrimaryImage(product);
                  return (
                    <div key={product._id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={img} alt="" style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                      <div style={{ flex: 1, fontSize: '0.875rem' }}>
                        <p style={{ fontWeight: 500, color: 'var(--ink)' }}>{product.name}</p>
                        <span style={{ color: 'var(--stone-muted)', fontSize: '0.75rem' }}>Qty: {quantity}</span>
                      </div>
                      <span className="font-mono" style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                        ₹{((unitPrice * quantity) / 100).toLocaleString('en-IN')}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Coupon Row */}
              <div style={{ padding: '1rem 0', borderTop: '1px solid var(--line-hairline)', borderBottom: '1px solid var(--line-hairline)', marginBottom: '1.25rem' }}>
                {appliedCoupon ? (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--gold-tint)', padding: '8px 12px', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Tag size={14} style={{ color: 'var(--gold-primary)' }} />
                      <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--gold-deep)' }}>{appliedCoupon.code}</span>
                    </div>
                    <button type="button" onClick={handleRemoveCoupon} style={{ background: 'none', color: 'var(--alert-clay)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>
                      Remove
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      placeholder="Coupon Code"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="input-field"
                      style={{ padding: '0.5rem 0.75rem', fontSize: '0.8125rem' }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (couponInput) handleApplyCoupon(couponInput);
                      }}
                      className="btn btn-secondary btn-sm"
                    >
                      Apply
                    </button>
                  </div>
                )}
              </div>

              {/* Calculations */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9375rem', marginBottom: '1.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-secondary)' }}>
                  <span>Items Subtotal</span>
                  <span className="font-mono">₹{(subtotal / 100).toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success-sage)' }}>
                    <span>Coupon Savings</span>
                    <span className="font-mono">-₹{(discountAmount / 100).toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-secondary)' }}>
                  <span>Express Insured Shipping</span>
                  <span className="font-mono">{shippingFee === 0 ? <strong style={{ color: 'var(--success-sage)' }}>FREE</strong> : `₹${(shippingFee / 100).toFixed(0)}`}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 600, color: 'var(--ink)', paddingTop: '0.75rem', borderTop: '1px solid var(--line-hairline)' }}>
                  <span>Total Payable</span>
                  <span className="font-mono" style={{ color: 'var(--gold-deep)' }}>
                    ₹{(total / 100).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Pay Button */}
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', padding: '1rem' }}
              >
                <Lock size={18} />
                <span>{submitting ? 'Opening Razorpay...' : `Pay ₹${(total / 100).toLocaleString('en-IN')}`}</span>
              </button>

              <div style={{ textAlign: 'center', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--stone-muted)' }}>
                <ShieldCheck size={14} style={{ color: 'var(--gold-primary)' }} />
                <span>UPI, Credit/Debit Cards, NetBanking, & Wallets</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Checkout;
