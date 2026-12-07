import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, Sparkles, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { GoldThread } from '../common/GoldThread';
import { getProductPrimaryImage } from '../../utils/productImages';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    freeShippingThreshold,
    amountToFreeShipping,
    appliedCoupon,
    applyingCoupon,
    handleApplyCoupon,
    handleRemoveCoupon,
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const navigate = useNavigate();

  const freeShippingPercentage = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  const onCheckout = () => {
    closeDrawer();
    navigate('/checkout');
  };

  return (
    <>
      {/* Progressive Backdrop */}
      <div
        className={`drawer-backdrop ${isDrawerOpen ? 'open' : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className={`drawer-panel ${isDrawerOpen ? 'open' : ''}`} role="dialog" aria-label="Shopping Cart">
        {/* Header */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--line-hairline)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--ivory-card)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} style={{ color: 'var(--gold-primary)' }} />
            <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-display)', margin: 0, color: 'var(--ink)' }}>Your Sacred Cart</h3>
          </div>
          <button
            onClick={closeDrawer}
            style={{ background: 'none', cursor: 'pointer', padding: '6px', color: 'var(--stone-muted)' }}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Signature Gold Thread Trace */}
        <GoldThread variant="subtle" />

        {/* Free Shipping Progress Indicator */}
        {items.length > 0 && (
          <div style={{ background: 'var(--ivory-raised)', padding: '0.85rem 1.5rem', borderBottom: '1px solid var(--line-hairline)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '6px' }}>
              {amountToFreeShipping === 0 ? (
                <span style={{ color: 'var(--success-sage)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Sparkles size={14} /> You have unlocked FREE Express Shipping!
                </span>
              ) : (
                <span style={{ color: 'var(--ink-secondary)' }}>
                  Add <strong style={{ color: 'var(--gold-deep)', fontFamily: 'var(--font-mono)' }}>₹{(amountToFreeShipping / 100).toFixed(0)}</strong> more for FREE shipping
                </span>
              )}
              <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--stone-muted)' }}>{freeShippingPercentage}%</span>
            </div>
            <div style={{ height: '5px', background: 'var(--line-hairline)', borderRadius: '3px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${freeShippingPercentage}%`,
                  background: 'linear-gradient(90deg, var(--gold-primary), var(--gold-bright))',
                  borderRadius: '3px',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>
        )}

        {/* Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--gold-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold-primary)' }}>
                <ShoppingBag size={28} />
              </div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>Your Cart is Empty</h4>
              <p style={{ color: 'var(--stone-muted)', fontSize: '0.875rem', maxWidth: '260px' }}>
                Discover blessed gemstone bracelets, sacred pyrite art, and energized pyramids.
              </p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  closeDrawer();
                  navigate('/shop');
                }}
                style={{ marginTop: '0.5rem' }}
              >
                Explore Sacred Shop
              </button>
            </div>
          ) : (
            items.map(({ product, quantity }) => {
              const unitPrice = product.discountPrice ?? product.price;
              const imgUrl = getProductPrimaryImage(product);

              return (
                <div
                  key={product._id}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    paddingBottom: '1.25rem',
                    borderBottom: '1px solid var(--line-subtle)',
                  }}
                >
                  <img
                    src={imgUrl}
                    alt={product.name}
                    style={{
                      width: '74px',
                      height: '74px',
                      borderRadius: 'var(--radius-md)',
                      objectFit: 'cover',
                      border: '1px solid var(--line-hairline)',
                    }}
                  />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h4
                        style={{
                          fontSize: '0.9375rem',
                          fontWeight: 500,
                          color: 'var(--ink)',
                          lineHeight: '1.35',
                          marginBottom: '4px',
                        }}
                      >
                        {product.name}
                      </h4>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                        <span className="font-mono" style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--gold-deep)' }}>
                          ₹{(unitPrice / 100).toLocaleString('en-IN')}
                        </span>
                        {product.discountPrice && (
                          <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--stone-muted)', textDecoration: 'line-through' }}>
                            ₹{(product.price / 100).toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Stepper + Delete */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          border: '1px solid var(--line-hairline)',
                          borderRadius: 'var(--radius-full)',
                          background: 'var(--ivory-raised)',
                        }}
                      >
                        <button
                          onClick={() => updateQuantity(product._id, quantity - 1)}
                          style={{ background: 'none', padding: '4px 8px', cursor: 'pointer', color: 'var(--ink)' }}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-mono" style={{ fontSize: '0.8125rem', padding: '0 8px', fontWeight: 600 }}>
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product._id, quantity + 1)}
                          style={{ background: 'none', padding: '4px 8px', cursor: 'pointer', color: 'var(--ink)' }}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(product._id)}
                        style={{ background: 'none', color: 'var(--stone-muted)', cursor: 'pointer', padding: '4px' }}
                        title="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer & Checkout Action */}
        {items.length > 0 && (
          <div style={{ borderTop: '1px solid var(--line-hairline)', padding: '1.25rem 1.5rem', background: 'var(--ivory-card)' }}>
            {/* Coupon input */}
            <div style={{ marginBottom: '1.25rem' }}>
              {appliedCoupon ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'var(--gold-tint)',
                    border: '1px dashed var(--gold-primary)',
                    padding: '0.65rem 1rem',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Tag size={16} style={{ color: 'var(--gold-primary)' }} />
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--gold-deep)' }}>
                      {appliedCoupon.code}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--success-sage)' }}>
                      (-₹{(appliedCoupon.discountAmount / 100).toFixed(0)})
                    </span>
                  </div>
                  <button
                    onClick={handleRemoveCoupon}
                    style={{ background: 'none', color: 'var(--alert-clay)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="Coupon code (e.g. WELCOME10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="input-field"
                    style={{ padding: '0.6rem 0.85rem', fontSize: '0.8125rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (couponCode) {
                        handleApplyCoupon(couponCode).then((ok) => {
                          if (ok) setCouponCode('');
                        });
                      }
                    }}
                    disabled={applyingCoupon || !couponCode.trim()}
                    className="btn btn-secondary btn-sm"
                  >
                    {applyingCoupon ? 'Applying...' : 'Apply'}
                  </button>
                </div>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-secondary)' }}>
                <span>Subtotal</span>
                <span className="font-mono">₹{(subtotal / 100).toLocaleString('en-IN')}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success-sage)' }}>
                  <span>Coupon Discount</span>
                  <span className="font-mono">-₹{(discountAmount / 100).toLocaleString('en-IN')}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-secondary)' }}>
                <span>Estimated Shipping</span>
                <span className="font-mono">
                  {shippingFee === 0 ? <strong style={{ color: 'var(--success-sage)' }}>FREE</strong> : `₹${(shippingFee / 100).toFixed(0)}`}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  color: 'var(--ink)',
                  paddingTop: '0.5rem',
                  borderTop: '1px solid var(--line-subtle)',
                }}
              >
                <span>Payable Total</span>
                <span className="font-mono" style={{ color: 'var(--gold-deep)' }}>
                  ₹{(total / 100).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={onCheckout}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.95rem' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
