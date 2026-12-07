import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Package, MapPin, LogOut, Plus, Trash2, Edit2, CheckCircle, Clock, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { getMyOrders, addAddress, deleteAddress, updateMe } from '../api/user.api';
import { createRazorpayOrder, verifyRazorpayPayment } from '../api/orders.api';
import { Order, UserAddress } from '../types';
import { GoldThread } from '../components/common/GoldThread';
import { GlowBadge } from '../components/common/GlowBadge';
import { getProductPrimaryImage } from '../utils/productImages';
import { CustomDropdown, DropdownOption } from '../components/common/CustomDropdown';

const ADDRESS_LABEL_OPTIONS: DropdownOption[] = [
  { value: 'Home', label: 'Home Sanctum', description: 'Primary residence address' },
  { value: 'Work / Office', label: 'Work / Executive Space', description: 'Office or corporate desk' },
  { value: 'Temple / Altar', label: 'Temple / Sacred Altar', description: 'Dedicated meditation space or puja room' },
];

export const Account: React.FC = () => {
  const { user, logout, refreshProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'profile'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [newAddress, setNewAddress] = useState<Omit<UserAddress, '_id'>>({
    label: 'Home',
    line1: '',
    line2: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    country: 'India',
    isDefault: false,
  });

  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [payingOrderId, setPayingOrderId] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    getMyOrders()
      .then((res) => {
        if (mounted) setOrders(res.data.data || []);
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoadingOrders(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const handlePayPendingOrder = async (order: Order) => {
    setPayingOrderId(order._id);
    try {
      const { data: rzpRes } = await createRazorpayOrder({ orderId: order._id });
      const { razorpayOrderId, amount, currency, keyId } = rzpRes.data;

      const options = {
        key: keyId,
        amount,
        currency,
        name: 'Crystals For You',
        description: `Order #${order.orderNumber}`,
        order_id: razorpayOrderId,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: user?.phone || '',
        },
        theme: {
          color: '#B08D42',
        },
        handler: async (response: any) => {
          try {
            await verifyRazorpayPayment({
              orderId: order._id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature,
            });
            toast.success('Payment completed successfully!');
            const { data } = await getMyOrders();
            setOrders(data.data || []);
          } catch {
            toast.error('Payment verification failed. Please contact support.');
          } finally {
            setPayingOrderId(null);
          }
        },
        modal: {
          ondismiss: () => {
            setPayingOrderId(null);
          },
        },
      };

      const razorpayInstance = new (window as any).Razorpay(options);
      razorpayInstance.open();
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Failed to initiate payment.';
      toast.error(msg);
      setPayingOrderId(null);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Signed out from your sacred account.');
    navigate('/');
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdatingProfile(true);
    try {
      await updateMe({ name: editName, phone: editPhone });
      await refreshProfile();
      toast.success('Profile details updated');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.line1 || !newAddress.city || !newAddress.pincode) {
      toast.error('Please fill required address fields');
      return;
    }
    try {
      await addAddress(newAddress);
      await refreshProfile();
      toast.success('Address added successfully');
      setIsAddressModalOpen(false);
      setNewAddress({
        label: 'Home',
        line1: '',
        line2: '',
        city: '',
        state: 'Maharashtra',
        pincode: '',
        country: 'India',
        isDefault: false,
      });
    } catch {
      toast.error('Failed to add address');
    }
  };

  const handleDeleteAddress = async (id: string) => {
    try {
      await deleteAddress(id);
      await refreshProfile();
      toast.success('Address removed');
    } catch {
      toast.error('Failed to remove address');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'sage';
      case 'shipped':
      case 'processing':
      case 'confirmed':
        return 'gold';
      case 'cancelled':
        return 'clay';
      default:
        return 'gold';
    }
  };

  return (
    <main style={{ padding: '3rem 0 6rem' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.8125rem', color: 'var(--gold-deep)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Sacred Sanctuary
            </span>
            <h1 className="hero-heading" style={{ fontSize: '2.25rem', marginTop: '0.25rem' }}>
              Welcome, {user?.name || 'Collector'}
            </h1>
            <p style={{ color: 'var(--stone-muted)', fontSize: '0.875rem' }}>
              {user?.email} · Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </p>
          </div>

          <button onClick={handleLogout} className="btn btn-outline btn-sm">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>

        <GoldThread />

        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--line-hairline)', margin: '2rem 0', overflowX: 'auto' }}>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              background: 'none',
              padding: '0.75rem 1.25rem',
              fontFamily: 'var(--font-display)',
              fontSize: '1.1rem',
              color: activeTab === 'orders' ? 'var(--gold-deep)' : 'var(--stone-muted)',
              borderBottom: activeTab === 'orders' ? '2px solid var(--gold-primary)' : 'none',
              fontWeight: activeTab === 'orders' ? 600 : 400,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Package size={18} />
            <span>My Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            style={{
              background: 'none',
              padding: '0.75rem 1.25rem',
              fontFamily: 'var(--font-display)',
              fontSize: '1.1rem',
              color: activeTab === 'addresses' ? 'var(--gold-deep)' : 'var(--stone-muted)',
              borderBottom: activeTab === 'addresses' ? '2px solid var(--gold-primary)' : 'none',
              fontWeight: activeTab === 'addresses' ? 600 : 400,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <MapPin size={18} />
            <span>Saved Addresses ({user?.addresses?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            style={{
              background: 'none',
              padding: '0.75rem 1.25rem',
              fontFamily: 'var(--font-display)',
              fontSize: '1.1rem',
              color: activeTab === 'profile' ? 'var(--gold-deep)' : 'var(--stone-muted)',
              borderBottom: activeTab === 'profile' ? '2px solid var(--gold-primary)' : 'none',
              fontWeight: activeTab === 'profile' ? 600 : 400,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <User size={18} />
            <span>Profile Details</span>
          </button>
        </div>

        {/* Tab 1: Orders */}
        {activeTab === 'orders' && (
          <div>
            {loadingOrders ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--stone-muted)' }}>
                <span>Retrieving your order blessings...</span>
              </div>
            ) : orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--card-bg)', borderRadius: 'var(--radius-xl)', border: '1px dashed var(--line-hairline)' }}>
                <Package size={42} style={{ color: 'var(--gold-primary)', margin: '0 auto 1rem' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                  No Orders Yet
                </h3>
                <p style={{ color: 'var(--stone-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Your sacred crystals will appear here once you place your first order.
                </p>
                <Link to="/shop" className="btn btn-primary">
                  Explore Sacred Shop
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {orders.map((order) => (
                  <div key={order._id} className="card" style={{ padding: '1.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--line-hairline)', paddingBottom: '1rem', marginBottom: '1rem', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--stone-muted)', textTransform: 'uppercase' }}>Order Placed: {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                        <h4 className="font-mono" style={{ fontSize: '1.15rem', color: 'var(--gold-deep)', fontWeight: 700 }}>
                          #{order.orderNumber}
                        </h4>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <GlowBadge variant={getStatusColor(order.status) as any}>
                          {order.status}
                        </GlowBadge>
                        <span className="font-mono" style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--ink)' }}>
                          ₹{(order.total / 100).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {order.items.map((it, idx) => {
                        const img = getProductPrimaryImage({ name: it.name, images: it.image ? [{ url: it.image }] as any : [] });
                        return (
                          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img src={img} alt={it.name} style={{ width: '42px', height: '42px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
                            <div style={{ flex: 1 }}>
                              <p style={{ fontSize: '0.9375rem', fontWeight: 500, color: 'var(--ink)' }}>{it.name}</p>
                              <span style={{ fontSize: '0.75rem', color: 'var(--stone-muted)' }}>Qty: {it.quantity}</span>
                            </div>
                            <span className="font-mono" style={{ fontSize: '0.875rem' }}>
                              ₹{(it.subtotal / 100).toLocaleString('en-IN')}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {order.status === 'pending' && (
                      <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--line-subtle)', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--stone-muted)' }}>Payment awaiting completion</span>
                        <button
                          onClick={() => handlePayPendingOrder(order)}
                          disabled={payingOrderId === order._id}
                          className="btn btn-primary btn-sm"
                        >
                          {payingOrderId === order._id ? 'Opening Razorpay...' : `Complete Payment (₹${(order.total / 100).toLocaleString('en-IN')})`}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Addresses */}
        {activeTab === 'addresses' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>Your Delivery Addresses</h3>
              <button onClick={() => setIsAddressModalOpen(true)} className="btn btn-primary btn-sm">
                <Plus size={16} />
                <span>Add New Address</span>
              </button>
            </div>

            {user?.addresses && user.addresses.length > 0 ? (
              <div className="mobile-grid-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {user.addresses.map((addr) => (
                  <div key={addr._id} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <span className="badge badge-gold">{addr.label || 'Home'}</span>
                        {addr.isDefault && <span style={{ fontSize: '0.75rem', color: 'var(--success-sage)', fontWeight: 600 }}>Default</span>}
                      </div>
                      <p style={{ color: 'var(--ink)', fontSize: '0.9375rem', lineHeight: '1.6' }}>
                        {addr.line1}
                        {addr.line2 && <br />}
                        {addr.line2}
                        <br />
                        {addr.city}, {addr.state} — {addr.pincode}
                        <br />
                        {addr.country}
                      </p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem', paddingTop: '0.75rem', borderTop: '1px solid var(--line-subtle)' }}>
                      {addr._id && (
                        <button
                          onClick={() => handleDeleteAddress(addr._id!)}
                          style={{ background: 'none', color: 'var(--alert-clay)', fontSize: '0.8125rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                        >
                          <Trash2 size={14} /> Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--card-bg)', borderRadius: 'var(--radius-xl)', border: '1px dashed var(--line-hairline)' }}>
                <p style={{ color: 'var(--stone-muted)', marginBottom: '1rem' }}>No saved delivery addresses.</p>
                <button onClick={() => setIsAddressModalOpen(true)} className="btn btn-outline">
                  Add Your First Address
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Profile Form */}
        {activeTab === 'profile' && (
          <div className="card" style={{ maxWidth: '540px', padding: '2rem', background: 'var(--card-bg)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '1.5rem' }}>
              Personal Details
            </h3>
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label className="input-label">Full Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label className="input-label">Email Address (Read-only)</label>
                <input
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="input-field"
                  style={{ background: 'var(--ivory-base)', cursor: 'not-allowed' }}
                />
              </div>

              <div>
                <label className="input-label">Phone Number</label>
                <input
                  type="tel"
                  placeholder="9876543210"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="input-field"
                />
              </div>

              <button
                type="submit"
                disabled={updatingProfile}
                className="btn btn-primary"
                style={{ marginTop: '0.5rem' }}
              >
                {updatingProfile ? 'Saving Changes...' : 'Save Profile Changes'}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Add Address Modal */}
      {isAddressModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--modal-overlay)',
            backdropFilter: 'blur(4px)',
            zIndex: 1200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
          onClick={() => setIsAddressModalOpen(false)}
        >
          <div className="card" style={{ width: '100%', maxWidth: '480px', padding: '2rem', background: 'var(--modal-bg)' }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '1.25rem' }}>Add Delivery Address</h3>
            <form onSubmit={handleAddAddress} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <CustomDropdown
                  label="Address Label"
                  value={newAddress.label}
                  onChange={(val) => setNewAddress({ ...newAddress, label: val })}
                  options={ADDRESS_LABEL_OPTIONS}
                  variant="form"
                  fullWidth
                  menuPlacement="full"
                />
              </div>

              <div>
                <label className="input-label">Street Address (Line 1) *</label>
                <input
                  type="text"
                  required
                  placeholder="Flat / Building, Street"
                  value={newAddress.line1}
                  onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="input-label">Landmark / Area (Line 2)</label>
                <input
                  type="text"
                  placeholder="Near Landmark (optional)"
                  value={newAddress.line2}
                  onChange={(e) => setNewAddress({ ...newAddress, line2: e.target.value })}
                  className="input-field"
                />
              </div>

              <div className="mobile-stack-1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label className="input-label">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="Kolkata"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">State *</label>
                  <input
                    type="text"
                    required
                    placeholder="State"
                    value={newAddress.state}
                    onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">Pincode *</label>
                  <input
                    type="text"
                    required
                    placeholder="700029"
                    value={newAddress.pincode}
                    onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                    className="input-field font-mono"
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setIsAddressModalOpen(false)} className="btn btn-outline" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Account;
