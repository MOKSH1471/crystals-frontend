import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { GoldThread } from '../components/common/GoldThread';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('Please complete all required fields');
      return;
    }

    setLoading(true);
    try {
      await register({ name, email, password, phone: phone || undefined });
      toast.success('Account created successfully! Welcome to Crystals For You.');
      navigate('/account', { replace: true });
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || 'Registration failed. Please verify your details.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: '4rem 1rem 6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ width: '100%', maxWidth: '460px', padding: '2.5rem', background: 'var(--card-bg)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span style={{ fontSize: '1.5rem', color: 'var(--gold-primary)' }}>✧</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', marginTop: '0.25rem' }}>
            Create Sacred Account
          </h1>
          <p style={{ color: 'var(--stone-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Join our circle for personalized astrological crystal advice.
          </p>
          <GoldThread variant="center" />
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div>
            <label className="input-label">Full Name *</label>
            <input
              type="text"
              required
              placeholder="Moksh Desai"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <label className="input-label">Email Address *</label>
            <input
              type="email"
              required
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <label className="input-label">Phone Number (Optional)</label>
            <input
              type="tel"
              placeholder="9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field"
            />
          </div>

          <div>
            <label className="input-label">Password * (Min 8 characters)</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.85rem', marginTop: '0.5rem' }}
          >
            <span>{loading ? 'Creating Account...' : 'Register'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--line-hairline)', fontSize: '0.875rem', color: 'var(--stone-muted)' }}>
          <span>Already have an account? </span>
          <Link to="/login" style={{ color: 'var(--gold-deep)', fontWeight: 600 }}>
            Sign In
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Register;
