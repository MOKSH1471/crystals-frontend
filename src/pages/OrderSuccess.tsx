import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Sparkles, Truck, Package, ArrowRight, ShieldCheck } from 'lucide-react';
import { getOrderById } from '../api/orders.api';
import { Order } from '../types';
import { GoldThread } from '../components/common/GoldThread';
import { getProductPrimaryImage } from '../utils/productImages';

export const OrderSuccess: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (id) {
      getOrderById(id)
        .then((res) => {
          if (mounted) setOrder(res.data.data);
        })
        .catch(() => {})
        .finally(() => {
          if (mounted) setLoading(false);
        });
    }
    return () => {
      mounted = false;
    };
  }, [id]);

  return (
    <main style={{ padding: '4rem 0 6rem' }}>
      <div className="container" style={{ maxWidth: '780px', textAlign: 'center' }}>
        {/* Success Icon */}
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'var(--gold-tint)',
            border: '2px solid var(--gold-primary)',
            color: 'var(--gold-deep)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}
        >
          <CheckCircle2 size={44} />
        </div>

        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--success-sage)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Payment Verified & Order Consecrated
        </span>
        <h1 className="hero-heading" style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', marginTop: '0.5rem', marginBottom: '1rem' }}>
          Blessings on Your Purchase!
        </h1>
        <p style={{ color: 'var(--stone-muted)', fontSize: '1.05rem', maxWidth: '540px', margin: '0 auto 2.5rem' }}>
          Your order has been registered in our sanctum. We will cleanse your crystals with natural salt and sun-energize them prior to express dispatch.
        </p>

        <GoldThread variant="center" />

        {/* Order Details Card */}
        {order && (
          <div className="card" style={{ padding: '2rem', textAlign: 'left', marginTop: '2.5rem', background: 'var(--card-bg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--line-hairline)', paddingBottom: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--stone-muted)', textTransform: 'uppercase' }}>Order Number</span>
                <h3 className="font-mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--gold-deep)' }}>
                  {order.orderNumber}
                </h3>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--stone-muted)', textTransform: 'uppercase' }}>Status</span>
                <p style={{ fontWeight: 600, color: 'var(--success-sage)', textTransform: 'capitalize' }}>
                  {order.status}
                </p>
              </div>
            </div>

            {/* Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {order.items.map((item, idx) => {
                const img = getProductPrimaryImage({ name: item.name, images: item.image ? [{ url: item.image }] as any : [] });
                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={img} alt={item.name} style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.9375rem', fontWeight: 500, color: 'var(--ink)' }}>{item.name}</h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--stone-muted)' }}>Quantity: {item.quantity}</span>
                    </div>
                    <span className="font-mono" style={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                      ₹{(item.subtotal / 100).toLocaleString('en-IN')}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Total */}
            <div style={{ borderTop: '1px solid var(--line-subtle)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1.15rem', fontWeight: 600 }}>
              <span>Total Amount Paid</span>
              <span className="font-mono" style={{ color: 'var(--gold-deep)' }}>
                ₹{(order.total / 100).toLocaleString('en-IN')}
              </span>
            </div>

            {/* Shipping Destination */}
            <div style={{ marginTop: '1.5rem', background: 'var(--ivory-base)', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
              <strong style={{ display: 'block', color: 'var(--ink)', marginBottom: '4px' }}>Shipping To:</strong>
              <p style={{ color: 'var(--ink-secondary)' }}>
                {order.shippingAddress.line1}, {order.shippingAddress.line2 ? `${order.shippingAddress.line2}, ` : ''}
                {order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pincode}
              </p>
            </div>
          </div>
        )}

        {/* Next Actions */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '3rem', flexWrap: 'wrap' }}>
          <Link to="/shop" className="btn btn-primary btn-lg">
            <span>Continue Exploring</span>
            <ArrowRight size={18} />
          </Link>
          <Link to="/account" className="btn btn-outline btn-lg">
            View My Orders
          </Link>
        </div>
      </div>
    </main>
  );
};

export default OrderSuccess;
