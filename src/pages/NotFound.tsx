import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { GoldThread } from '../components/common/GoldThread';

export const NotFound: React.FC = () => {
  return (
    <main style={{ minHeight: '65vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1rem', textAlign: 'center' }}>
      <div style={{ maxWidth: '480px' }}>
        <span style={{ fontSize: '3rem', color: 'var(--gold-primary)' }}>✧</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', color: 'var(--gold-deep)', fontWeight: 300, margin: '0.25rem 0' }}>
          404
        </h1>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.75rem' }}>
          Realm Not Found
        </h2>
        <p style={{ color: 'var(--stone-muted)', fontSize: '0.9375rem', marginBottom: '2rem' }}>
          The path you seek has dissolved into the ether. Let us guide you back to our catalog of consecrated stones.
        </p>
        <GoldThread variant="center" />
        <Link to="/shop" className="btn btn-primary btn-lg" style={{ marginTop: '1.5rem' }}>
          <span>Return to Sacred Shop</span>
          <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
