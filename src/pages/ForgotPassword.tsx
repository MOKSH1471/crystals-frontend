import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { forgotPasswordApi } from '../api/auth.api';
import { GoldThread } from '../components/common/GoldThread';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      await forgotPasswordApi({ email });
      setSubmitted(true);
      toast.success('Password reset instructions dispatched if account exists.');
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: '4rem 1rem 6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem', background: 'var(--card-bg)', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
          Reset Password
        </h1>
        <p style={{ color: 'var(--stone-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
          Enter your registered email and we will dispatch a sacred recovery link.
        </p>

        <GoldThread variant="center" />

        {submitted ? (
          <div style={{ padding: '1.5rem 0' }}>
            <div style={{ width: '54px', height: '54px', borderRadius: '50%', background: 'var(--gold-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'var(--gold-primary)' }}>
              <CheckCircle2 size={28} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: '0.5rem' }}>Recovery Email Dispatched</h3>
            <p style={{ color: 'var(--stone-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              Please check your inbox (and spam folder) for instructions to restore access.
            </p>
            <Link to="/login" className="btn btn-outline" style={{ width: '100%' }}>
              Back to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left' }}>
            <div>
              <label className="input-label">Registered Email Address</label>
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem' }}
            >
              {loading ? 'Sending link...' : 'Send Recovery Link'}
            </button>

            <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
              <Link to="/login" style={{ fontSize: '0.8125rem', color: 'var(--stone-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <ArrowLeft size={14} /> Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </main>
  );
};

export default ForgotPassword;
